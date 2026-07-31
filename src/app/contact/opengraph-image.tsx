import { createOgImage, ogContentType, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Contact | Rachana Biswas";

const ContactOgImage = async () =>
  createOgImage({
    title: "Get in Touch",
    subtitle: "Find me on GitHub, LinkedIn, or via email.",
  });

export default ContactOgImage;
