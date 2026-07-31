import { siteConfig } from "@/lib/site";
import type { MetadataRoute } from "next";

const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/projects", priority: 0.8 },
  { path: "/contact", priority: 0.6 },
];

const sitemap = (): MetadataRoute.Sitemap =>
  routes.map(({ path, priority }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));

export default sitemap;
