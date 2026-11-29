import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/dashboard", "/login", "/projects/create", "/projects/delete-test", "/projects/*/edit"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
