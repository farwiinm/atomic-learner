import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/portal", "/portal/", "/diagnostic", "/diagnostic/", "/plan", "/api"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
