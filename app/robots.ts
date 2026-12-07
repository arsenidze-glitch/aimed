import type { MetadataRoute } from "next";
import { SITE, absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/koshyk", "/zamovlennya-oformleno", "/vkhid", "/poshuk", "/*?*sort=", "/*?*price", "/*?*form=", "/*?*brand="],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE.url,
  };
}
