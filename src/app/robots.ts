import { MetadataRoute } from "next";

const BASE_URL = "https://autobail.fr";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/dashboard",
          "/leases",
          "/properties",
          "/tenants",
          "/payments",
          "/documents",
          "/receipts",
          "/inventories",
          "/maintenances",
          "/reports",
          "/settings",
          "/api/",
          "/bienvenue",
          "/portal/",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
