import { MetadataRoute } from "next";

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: "*", allow: "/" },
  sitemap: "https://rachanabiswas.dev/sitemap.xml",
});

export default robots;
