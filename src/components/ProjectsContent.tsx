"use client";

import { Badge } from "@/components/shadcnui/badge";
import { Button } from "@/components/shadcnui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/shadcnui/card";
import { useInView } from "@/hooks/useInView";
import { projects, type Project, type ProjectStats } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { Code2, ExternalLink, Star } from "lucide-react";
import { useState } from "react";

const allTags = [
  "All",
  ...Array.from(new Set(projects.flatMap((project) => project.tags))),
];

type ProjectsContentProps = {
  stars: ProjectStats;
};

const ProjectsContent = ({ stars }: ProjectsContentProps) => {
  const { ref: headingRef, isVisible: headingVisible } = useInView();
  const [activeTag, setActiveTag] = useState("All");

  const filteredProjects =
    activeTag === "All" ? projects : (
      projects.filter((project) => project.tags.includes(activeTag))
    );

  return (
    <section className="space-y-12 py-12">
      <div
        ref={headingRef}
        className={cn(
          "max-w-3xl space-y-6",
          headingVisible ?
            "animate-in fade-in slide-in-from-bottom-6 duration-700"
          : "opacity-0",
        )}>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">
            Things I&apos;ve built while learning and exploring.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <Button
              key={tag}
              size="sm"
              variant={activeTag === tag ? "default" : "outline"}
              onClick={() => setActiveTag(tag)}>
              {tag}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            stars={stars}
          />
        ))}
      </div>
    </section>
  );
};

type ProjectCardProps = {
  project: Project;
  index: number;
  stars: ProjectStats;
};

const ProjectCard = ({ project, index, stars }: ProjectCardProps) => {
  const { ref, isVisible } = useInView();
  const starCount = stars[project.repo];

  return (
    <Card
      ref={ref}
      style={{
        animationDelay: `${(index + 1) * 100}ms`,
        animationFillMode: "backwards",
      }}
      className={cn(
        "group hover:ring-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
        isVisible ?
          "animate-in fade-in slide-in-from-bottom-6 duration-700"
        : "opacity-0",
      )}>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>{project.title}</CardTitle>
          {project.featured && <Badge>Featured</Badge>}
        </div>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline">
            {tag}
          </Badge>
        ))}
      </CardContent>

      <CardFooter className="gap-4">
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm transition-colors">
          <Code2 size={16} />
          Code
        </a>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary inline-flex items-center gap-1 text-sm transition-colors">
            <ExternalLink size={16} />
            Live Demo
          </a>
        )}
        {starCount != null && (
          <span className="text-muted-foreground ml-auto inline-flex items-center gap-1 text-xs">
            <Star
              size={13}
              className="fill-current"
            />
            {starCount}
          </span>
        )}
      </CardFooter>
    </Card>
  );
};

export default ProjectsContent;
