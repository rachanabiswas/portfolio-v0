import { createOgImage, ogContentType, ogSize } from "@/lib/og";
import { siteConfig } from "@/lib/site";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = `${siteConfig.name} - ${siteConfig.description}`;

const OpenGraphImage = async () =>
  createOgImage({ title: siteConfig.name, subtitle: siteConfig.description });

export default OpenGraphImage;
