import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Private, per-user or checkout pages have nothing for search results
      disallow: [
        "/admin",
        "/dashboard",
        "/api/",
        "/cart",
        "/checkout",
        "/order-confirmation",
        "/payment-failed",
        "/track-order",
        "/login",
        "/register",
        "/forgot-password",
        "/verify-email",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
