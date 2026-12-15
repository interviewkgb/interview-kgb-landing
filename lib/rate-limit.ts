/**
 * Durable serverless rate limiter backed by Upstash Redis REST API.
 *
 * Why no in-memory fallback:
 *   Serverless runtimes (such as Vercel Functions) do not share process memory
 *   across concurrent or cold-started instances. An in-memory Map/LRU limiter
 *   is ineffective in production and is intentionally omitted.
 *
 * Production options:
 *   1. Configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for
 *      application-level durable fixed-window rate limiting across all regions.
 *   2. And/or configure a Vercel Firewall WAF rate-limit rule on
 *      `POST /api/early-access` at the edge (free/zero function invocations on
 *      blocked requests).
 */
import { createHash } from "node:crypto";

export const DEFAULT_RATE_LIMIT_MAX_REQUESTS = 10;
export const DEFAULT_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const DEFAULT_RATE_LIMIT_TIMEOUT_MS = 3_000;

const FIXED_WINDOW_LUA = [
  "local current = redis.call('INCR', KEYS[1])",
  "if current == 1 then",
  "  redis.call('PEXPIRE', KEYS[1], ARGV[1])",
  "end",
  "local ttl = redis.call('PTTL', KEYS[1])",
  "if ttl < 0 then",
  "  redis.call('PEXPIRE', KEYS[1], ARGV[1])",
  "  ttl = tonumber(ARGV[1])",
  "end",
  "return {current, ttl}",
].join("\n");

export interface UpstashRateLimitConfig {
  restUrl: string;
  restToken: string;
}

export interface RateLimitResult {
  enforced: boolean;
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
}

export interface CheckRateLimitOptions {
  request: Request;
  env?: Record<string, string | undefined>;
  fetchImpl?: typeof fetch;
  maxRequests?: number;
  windowMs?: number;
  timeoutMs?: number;
  keyPrefix?: string;
  logError?: (message: string, meta?: Record<string, unknown>) => void;
}

export function parseUpstashConfig(
  env: Record<string, string | undefined>
): UpstashRateLimitConfig | null {
  const rawUrl =
    typeof env.UPSTASH_REDIS_REST_URL === "string"
      ? env.UPSTASH_REDIS_REST_URL.trim()
      : "";
  const restToken =
    typeof env.UPSTASH_REDIS_REST_TOKEN === "string"
      ? env.UPSTASH_REDIS_REST_TOKEN.trim()
      : "";

  if (!rawUrl || !restToken) return null;

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return {
      restUrl: rawUrl.replace(/\/+$/, ""),
      restToken,
    };
  } catch {
    return null;
  }
}

export function extractClientIdentifier(request: Request): string {
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    const first = vercelForwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

export function hashClientIdentifier(identifier: string): string {
  return createHash("sha256").update(identifier).digest("hex").slice(0, 32);
}

export async function checkEarlyAccessRateLimit({
  request,
  env = process.env,
  fetchImpl = fetch,
  maxRequests = DEFAULT_RATE_LIMIT_MAX_REQUESTS,
  windowMs = DEFAULT_RATE_LIMIT_WINDOW_MS,
  timeoutMs = DEFAULT_RATE_LIMIT_TIMEOUT_MS,
  keyPrefix = "rl:early-access",
  logError = (message, meta) => console.error(message, meta ?? ""),
}: CheckRateLimitOptions): Promise<RateLimitResult> {
  const config = parseUpstashConfig(env);
  if (!config) {
    return {
      enforced: false,
      allowed: true,
      limit: maxRequests,
      remaining: maxRequests,
      retryAfterSeconds: 0,
    };
  }

  const clientHash = hashClientIdentifier(extractClientIdentifier(request));
  const redisKey = `${keyPrefix}:${clientHash}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(config.restUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.restToken}`,
      },
      body: JSON.stringify([
        "EVAL",
        FIXED_WINDOW_LUA,
        "1",
        redisKey,
        String(windowMs),
      ]),
      signal: controller.signal,
    });

    if (!response.ok) {
      logError("[early-access] Upstash rate-limit check failed", {
        status: response.status,
      });
      // Fail open on transient store errors so legitimate visitors are not blocked.
      return {
        enforced: false,
        allowed: true,
        limit: maxRequests,
        remaining: maxRequests,
        retryAfterSeconds: 0,
      };
    }

    const payload = (await response.json()) as unknown;
    const rawResult =
      typeof payload === "object" &&
      payload !== null &&
      "result" in payload &&
      Array.isArray((payload as { result: unknown }).result)
        ? (payload as { result: unknown[] }).result
        : null;

    const count = rawResult ? Number(rawResult[0]) : Number.NaN;
    const ttlMs = rawResult ? Number(rawResult[1]) : Number.NaN;

    if (!Number.isFinite(count) || count < 1) {
      logError("[early-access] Unexpected Upstash rate-limit payload");
      return {
        enforced: false,
        allowed: true,
        limit: maxRequests,
        remaining: maxRequests,
        retryAfterSeconds: 0,
      };
    }

    const allowed = count <= maxRequests;
    const remaining = Math.max(0, maxRequests - count);
    const retryAfterSeconds = allowed
      ? 0
      : Math.max(1, Math.ceil((Number.isFinite(ttlMs) && ttlMs > 0 ? ttlMs : windowMs) / 1000));

    return {
      enforced: true,
      allowed,
      limit: maxRequests,
      remaining,
      retryAfterSeconds,
    };
  } catch (error) {
    const isTimeout =
      error instanceof Error &&
      (error.name === "AbortError" || error.name === "TimeoutError");
    logError("[early-access] Upstash rate-limit request error", {
      reason: isTimeout ? "timeout" : "network_error",
    });
    return {
      enforced: false,
      allowed: true,
      limit: maxRequests,
      remaining: maxRequests,
      retryAfterSeconds: 0,
    };
  } finally {
    clearTimeout(timer);
  }
}
