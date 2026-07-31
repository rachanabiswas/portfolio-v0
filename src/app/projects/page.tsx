import ProjectsContent from "@/components/ProjectsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A collection of projects built by Rachana Biswas, including task management apps and CRUD applications with Next.js, Prisma, and Better Auth.",
};

const ProjectsPage = () => <ProjectsContent />;

export default ProjectsPage;
