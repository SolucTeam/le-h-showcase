// Public base URL of the site, used for canonical links, Open Graph, sitemap and robots.txt.
// Set SITE_URL (e.g. https://www.leh-mc.com) in the hosting environment once a domain exists.
// On Vercel, the production URL is used automatically until then (see vite.config.ts).
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "http://localhost:8080").replace(
  /\/+$/,
  "",
);

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}
