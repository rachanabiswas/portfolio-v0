import ProjectsContent from "@/components/ProjectsContent";
import { projects, type ProjectStats } from "@/lib/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A collection of projects built by Rachana Biswas, including task management apps and CRUD applications with Next.js, Prisma, and Better Auth.",
};

const fetchRepoStats = async (): Promise<ProjectStats> => {
  try {
    const results = await Promise.all(
      projects.map(async (project) => {
        const repoPath = project.repo.replace("https://github.com/", "");
        const response = await fetch(
          `https://api.github.com/repos/${repoPath}`,
          { next: { revalidate: 3600 } },
        );
        if (!response.ok) return { repo: project.repo, stars: null };

        const data = (await response.json()) as {
          stargazers_count?: number;
        };
        return { repo: project.repo, stars: data.stargazers_count ?? null };
      }),
    );

    return Object.fromEntries(
      results.map((result) => [result.repo, result.stars]),
    );
  } catch {
    return {};
  }
};

const ProjectsPage = async () => {
  const stars = await fetchRepoStats();

  return <ProjectsContent stars={stars} />;
};

export default ProjectsPage;
