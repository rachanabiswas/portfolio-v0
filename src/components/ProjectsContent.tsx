"use client";

import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import { Code2 } from "lucide-react";

const projects = [
  {
    title: "listly",
    description:
      "A task management app with user authentication, task CRUD, priority levels, due dates, and reminders. Built with Better Auth for auth and Prisma with SQLite.",
    tags: [
      "Next.js",
      "Prisma",
      "SQLite",
      "Better Auth",
      "Tailwind CSS",
      "TypeScript",
    ],
    repo: "https://github.com/rachanabiswas/listly",
  },
  {
    title: "file-crud-relation",
    description:
      "A student-teacher management system showcasing one-to-many database relations. Teachers can have multiple students with full CRUD for both entities.",
    tags: ["Next.js", "Prisma", "SQLite", "Tailwind CSS", "TypeScript"],
    repo: "https://github.com/rachanabiswas/file-crud-relation",
  },
  {
    title: "user-crud-app",
    description:
      "A user management app with full CRUD operations. Create, read, update, and delete user records with fields for name, email, gender, and phone.",
    tags: ["Next.js", "Prisma", "SQLite", "Tailwind CSS", "TypeScript"],
    repo: "https://github.com/rachanabiswas/user-crud-app",
  },
];

const ProjectsContent = () => {
  const { ref: headingRef, isVisible: headingVisible } = useInView();

  return (
    <section className="space-y-12 py-12">
      <div
        ref={headingRef}
        className={cn(
          "max-w-3xl space-y-2",
          headingVisible ?
            "animate-in fade-in slide-in-from-bottom-6 duration-700"
          : "opacity-0",
        )}>
        <h1 className="text-4xl font-bold tracking-tight">Projects</h1>
        <p className="text-muted-foreground">
          Things I&apos;ve built while learning and exploring.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={i}
          />
        ))}
      </div>
    </section>
  );
};

type ProjectCardProps = {
  project: (typeof projects)[number];
  index: number;
};

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const { ref, isVisible } = useInView();

  return (
    <article
      ref={ref}
      style={{
        animationDelay: `${(index + 1) * 100}ms`,
        animationFillMode: "backwards",
      }}
      className={cn(
        "group hover:bg-accent/50 flex flex-col rounded-lg border p-5 transition-colors",
        isVisible ?
          "animate-in fade-in slide-in-from-bottom-6 duration-700"
        : "opacity-0",
      )}>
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
      </div>
    </article>
  );
};

export default ProjectsContent;
