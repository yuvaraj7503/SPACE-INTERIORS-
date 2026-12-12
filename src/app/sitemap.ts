import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const lastModified = new Date();

  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    {
      path: "/residential-interiors",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/commercial-interiors",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/modular-kitchens",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/3d-visualization",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/exterior-design",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    { path: "/projects", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/gallery", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
