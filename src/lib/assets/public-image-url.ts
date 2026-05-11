/**
 * Cache-bust URLs for files under `public/` (e.g. `/images/...`).
 * When you replace images, bump `NEXT_PUBLIC_ASSET_VERSION` in `.env.local`
 * or the fallback constant below so clients refetch.
 */
const FALLBACK_ASSET_VERSION = "20260511";

function assetVersion(): string {
  return process.env.NEXT_PUBLIC_ASSET_VERSION ?? FALLBACK_ASSET_VERSION;
}

/** Adds `?v=` for same-origin static paths; leaves http(s) URLs unchanged. */
export function publicImageUrl(path: string): string {
  if (!path.startsWith("/")) return path;
  const v = assetVersion();
  return path.includes("?") ? `${path}&v=${encodeURIComponent(v)}` : `${path}?v=${encodeURIComponent(v)}`;
}
