import { createOgImage, ogContentType, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "About | Rachana Biswas";

const AboutOgImage = async () =>
  createOgImage({
    title: "About Me",
    subtitle:
      "Fullstack software engineering learner building modern web applications.",
  });

export default AboutOgImage;
