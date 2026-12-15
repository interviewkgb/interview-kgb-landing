/**
 * Vimeo walkthrough embed URL builder.
 *
 * Reads the public embed URL from `NEXT_PUBLIC_VIMEO_WALKTHROUGH_EMBED_URL`,
 * preserves the unlisted privacy hash (`h=...`) and Vimeo parameters, and
 * ensures the player opens paused with normal playback controls and audio
 * intact (never forcing `autoplay` or `muted`).
 */

const ALLOWED_VIMEO_HOST = "player.vimeo.com";

export function buildVimeoPlaybackUrl(
  rawEmbedUrl: string | undefined
): string | null {
  if (typeof rawEmbedUrl !== "string") return null;
  const trimmed = rawEmbedUrl.trim();
  if (!trimmed) return null;

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }

  if (url.protocol !== "https:") return null;
  if (url.hostname !== ALLOWED_VIMEO_HOST) return null;
  if (!/^\/video\/\d+\/?$/.test(url.pathname)) return null;

  // Never force autoplay or mute; open paused with normal controls so the
  // visitor explicitly presses Play with audio preserved.
  url.searchParams.delete("autoplay");
  url.searchParams.delete("muted");

  return url.toString();
}

export function getWalkthroughVimeoUrl(
  envValue: string | undefined = process.env
    .NEXT_PUBLIC_VIMEO_WALKTHROUGH_EMBED_URL
): string | null {
  return buildVimeoPlaybackUrl(envValue);
}
