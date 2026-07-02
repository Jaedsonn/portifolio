import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// robots.txt allowing all crawlers, pointing at the sitemap (spec §8).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
