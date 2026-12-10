import type { MetadataRoute } from "next";
import { siteContent } from "@/content/siteContent";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Endpoint tecnici: non sono pagine, non devono finire nell'indice.
      disallow: ["/api/", "/health"],
    },
    sitemap: `${siteContent.brand.siteUrl}/sitemap.xml`,
  };
}
