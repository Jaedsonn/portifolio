/**
 * Canonical site origin, used for `metadataBase`, canonical URLs, the sitemap,
 * robots, and Open Graph tags (spec §8). Set `NEXT_PUBLIC_SITE_URL` in the
 * deployment env (Vercel) once the domain is known; the fallback keeps local
 * builds and previews working.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaedson.dev"
).replace(/\/$/, "");

export const SITE_NAME = "Jaedson Barbosa Macedo";
