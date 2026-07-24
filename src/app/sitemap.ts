import { MetadataRoute } from "next";

const sitemap = (): MetadataRoute.Sitemap => [
  {
    url: "https://rachanabiswas.dev",
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
  },
  {
    url: "https://rachanabiswas.dev/about",
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: "https://rachanabiswas.dev/projects",
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: "https://rachanabiswas.dev/contact",
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  },
];

export default sitemap;
