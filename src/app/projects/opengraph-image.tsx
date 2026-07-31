import { createOgImage, ogContentType, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Projects | Rachana Biswas";

const ProjectsOgImage = async () =>
  createOgImage({
    title: "Projects",
    subtitle: "Things I've built while learning and exploring.",
  });

export default ProjectsOgImage;
