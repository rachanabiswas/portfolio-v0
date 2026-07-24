import { Metadata } from "next";
import { ExternalLink, Code2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects | Rachana Biswas",
  description: "Projects by Rachana Biswas.",
};

const projects = [
  {
    title: "Task Manager",
    description:
      "A fullstack task management app with user authentication, CRUD operations, and a clean dashboard interface built with React and Node.js.",
    tags: ["React", "Node.js", "PostgreSQL", "TypeScript"],
    repo: "https://github.com/rachanabiswas/task-manager",
    demo: "https://task-manager.example.com",
  },
  {
    title: "Weather Dashboard",
    description:
      "Real-time weather dashboard that fetches data from a public API and displays forecasts with interactive charts and location-based search.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    repo: "https://github.com/rachanabiswas/weather-dashboard",
  },
  {
    title: "E-Commerce Storefront",
    description:
      "A minimal e-commerce frontend with product listing, cart functionality, and a responsive layout — focused on performance and accessibility.",
    tags: ["React", "TypeScript", "CSS Modules", "Context API"],
    repo: "https://github.com/rachanabiswas/ecom-storefront",
    demo: "https://ecom-storefront.example.com",
  },
];

const ProjectsPage = () => {
  return (
    <section className="space-y-12 py-12">
      <div className="max-w-3xl space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Projects</h1>
        <p className="text-muted-foreground">
          Things I&apos;ve built while learning and exploring.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group hover:bg-accent/50 flex flex-col rounded-lg border p-5 transition-colors">
            <h2 className="font-semibold tracking-tight">{project.title}</h2>
            <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-muted-foreground inline-flex rounded-md border px-2 py-0.5 text-xs">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm transition-colors">
                <Code2 size={16} />
                Code
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm transition-colors">
                  <ExternalLink size={16} />
                  Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsPage;
