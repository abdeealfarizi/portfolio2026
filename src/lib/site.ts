// The public address of the site, used for canonical links, share previews, the sitemap and structured data.
export const PRODUCTION_URL = "https://www.abdee-alfarizi.my.id";

export function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  // Production builds always point at the custom domain, never at the *.vercel.app alias.
  if (process.env.VERCEL_ENV === "production") return PRODUCTION_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`; // preview deployments
  return "http://localhost:3000";
}
