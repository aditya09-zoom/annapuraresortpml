import type { MetadataRoute } from "next";
import { RESORT_INFO } from "@/data/resort";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    host: RESORT_INFO.domain,
    sitemap: `${RESORT_INFO.domain}/sitemap.xml`,
  };
}
