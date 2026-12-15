import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildVimeoPlaybackUrl, getWalkthroughVimeoUrl } from "./vimeo.ts";

describe("buildVimeoPlaybackUrl", () => {
  it("preserves the unlisted privacy hash and opens paused without autoplay or muted params", () => {
    const raw =
      "https://player.vimeo.com/video/1255378839?h=35c4ddcd02&autopause=0&player_id=0&app_id=58479";
    const result = buildVimeoPlaybackUrl(raw);
    assert.ok(result);

    const parsed = new URL(result);
    assert.equal(parsed.origin, "https://player.vimeo.com");
    assert.equal(parsed.pathname, "/video/1255378839");
    assert.equal(parsed.searchParams.get("h"), "35c4ddcd02");
    assert.equal(parsed.searchParams.get("autopause"), "0");
    assert.equal(parsed.searchParams.get("player_id"), "0");
    assert.equal(parsed.searchParams.get("app_id"), "58479");
    assert.equal(parsed.searchParams.has("autoplay"), false);
    assert.equal(parsed.searchParams.has("muted"), false);
  });

  it("supports public/embeddable Vimeo URLs without an h privacy hash", () => {
    const raw =
      "https://player.vimeo.com/video/1255607095?autopause=0&player_id=0&app_id=58479";
    const result = buildVimeoPlaybackUrl(raw);
    assert.equal(result, raw);
  });

  it("strips autoplay and muted params so playback is never forced or muted", () => {
    const rawWithMuted =
      "https://player.vimeo.com/video/1255378839?h=35c4ddcd02&autoplay=1&muted=1";
    const result1 = buildVimeoPlaybackUrl(rawWithMuted);
    assert.ok(result1);
    const parsed1 = new URL(result1);
    assert.equal(parsed1.searchParams.get("h"), "35c4ddcd02");
    assert.equal(parsed1.searchParams.has("autoplay"), false);
    assert.equal(parsed1.searchParams.has("muted"), false);

    const rawWithSoundAutoplay =
      "https://player.vimeo.com/video/1255378839?h=35c4ddcd02&autoplay=1&muted=0";
    const result2 = buildVimeoPlaybackUrl(rawWithSoundAutoplay);
    assert.ok(result2);
    const parsed2 = new URL(result2);
    assert.equal(parsed2.searchParams.get("h"), "35c4ddcd02");
    assert.equal(parsed2.searchParams.has("autoplay"), false);
    assert.equal(parsed2.searchParams.has("muted"), false);
  });

  it("rejects missing, non-HTTPS, non-Vimeo, or malformed video URLs", () => {
    assert.equal(buildVimeoPlaybackUrl(undefined), null);
    assert.equal(buildVimeoPlaybackUrl(""), null);
    assert.equal(buildVimeoPlaybackUrl("   "), null);
    assert.equal(
      buildVimeoPlaybackUrl("http://player.vimeo.com/video/1255378839?h=35c4ddcd02"),
      null
    );
    assert.equal(
      buildVimeoPlaybackUrl("https://evil.example/video/1255378839"),
      null
    );
    assert.equal(
      buildVimeoPlaybackUrl("https://player.vimeo.com/api/player.js"),
      null
    );
    assert.equal(buildVimeoPlaybackUrl("javascript:alert(1)"), null);
    assert.equal(getWalkthroughVimeoUrl(""), null);
  });
});
