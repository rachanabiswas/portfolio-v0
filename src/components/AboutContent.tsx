"use client";

import { Badge } from "@/components/shadcnui/badge";
import { Card, CardContent } from "@/components/shadcnui/card";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import { BrainCircuit, Monitor, Server } from "lucide-react";

type Skill = {
  name: string;
  category: "language" | "frontend" | "backend" | "tool";
};

const skills: Skill[] = [
  { name: "TypeScript", category: "language" },
  { name: "JavaScript", category: "language" },
  { name: "Python", category: "language" },
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "Git", category: "tool" },
];

const badgeColor: Record<Skill["category"], string> = {
  language:
    "border-blue-500/40 text-blue-600 hover:bg-blue-500/10 dark:text-blue-400",
  frontend:
    "border-fuchsia-500/40 text-fuchsia-600 hover:bg-fuchsia-500/10 dark:text-fuchsia-400",
  backend:
    "border-emerald-500/40 text-emerald-600 hover:bg-emerald-500/10 dark:text-emerald-400",
  tool: "border-amber-500/40 text-amber-600 hover:bg-amber-500/10 dark:text-amber-400",
};

const focusAreas = [
  {
    icon: Monitor,
    title: "Frontend",
    description:
      "Crafting clean, accessible interfaces with React, Next.js, and Tailwind CSS.",
  },
  {
    icon: Server,
    title: "Backend",
    description:
      "Designing APIs and data models with Node.js, Prisma, and PostgreSQL.",
  },
  {
    icon: BrainCircuit,
    title: "Always Learning",
    description:
      "Deepening my skills one project at a time, and loving every step.",
  },
];

const AboutContent = () => {
  const { ref: headingRef, isVisible: headingVisible } = useInView();
  const { ref: skillsRef, isVisible: skillsVisible } = useInView();
  const { ref: focusRef, isVisible: focusVisible } = useInView();

  return (
    <section className="space-y-12 py-12">
      <div
        ref={headingRef}
        className={cn(
          "max-w-3xl space-y-4",
          headingVisible ?
            "animate-in fade-in slide-in-from-bottom-6 duration-700"
          : "opacity-0",
        )}>
        <h1 className="text-4xl font-bold tracking-tight">About Me</h1>
        <div className="text-muted-foreground space-y-3 leading-relaxed">
          <p>
            Hey, I&apos;m Rachana Biswas - a fullstack software engineering
            learner passionate about building modern, accessible web
            applications. I&apos;m currently deepening my skills across the
            stack, from crafting clean UIs with React and Next.js to designing
            APIs and working with databases.
          </p>
          <p>
            I believe the best way to learn is by building. Every project I work
            on teaches me something new about architecture, performance, or
            developer experience. I&apos;m excited to turn ideas into real,
            working software.
          </p>
          <p>
            When I&apos;m not coding, I&apos;m exploring new technologies,
            reading about software design, or finding ways to write cleaner,
            more maintainable code.
          </p>
        </div>
      </div>

      <div
        ref={skillsRef}
        className={cn(
          "space-y-4",
          skillsVisible ?
            "animate-in fade-in slide-in-from-bottom-6 delay-300 duration-700"
          : "opacity-0",
        )}>
        <h2 className="text-2xl font-semibold tracking-tight">
          Skills & Technologies
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge
              key={skill.name}
              variant="outline"
              className={badgeColor[skill.category]}>
              {skill.name}
            </Badge>
          ))}
        </div>
      </div>

      <div
        ref={focusRef}
        className={cn(
          "space-y-4",
          focusVisible ?
            "animate-in fade-in slide-in-from-bottom-6 delay-300 duration-700"
          : "opacity-0",
        )}>
        <h2 className="text-2xl font-semibold tracking-tight">
          What I&apos;m Focused On
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {focusAreas.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              size="sm"
              className="hover:ring-primary/40 transition-all duration-300">
              <CardContent className="space-y-3">
                <div className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-md">
                  <Icon size={18} />
                </div>
                <h3 className="font-medium tracking-tight">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutContent;
