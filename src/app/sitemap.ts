import type { MetadataRoute } from "next";

import { siteUrl } from "@/content/site";

const routes = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/contact", priority: 0.9 },
  { path: "/projects", priority: 0.8 },
  { path: "/products", priority: 0.8 },
  { path: "/about", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl().toString().replace(/\/$/, "");
  return routes.map((r) => ({
    url: `${base}${r.path}`,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
