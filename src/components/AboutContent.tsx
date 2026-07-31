"use client";

import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import { useState } from "react";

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

const borderColor: Record<Skill["category"], string> = {
  language: "border-blue-500/30 hover:border-blue-500/60",
  frontend: "border-fuchsia-500/30 hover:border-fuchsia-500/60",
  backend: "border-emerald-500/30 hover:border-emerald-500/60",
  tool: "border-amber-500/30 hover:border-amber-500/60",
};

const AboutContent = () => {
  const { ref: headingRef, isVisible: headingVisible } = useInView();
  const { ref: skillsRef, isVisible: skillsVisible } = useInView();
  const [skillsDone, setSkillsDone] = useState(false);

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
        onAnimationEnd={() => setSkillsDone(true)}
        style={{ animationFillMode: "backwards" }}
        className={cn(
          "space-y-4",
          !skillsDone && !skillsVisible && "opacity-0",
          !skillsDone &&
            skillsVisible &&
            "animate-in fade-in slide-in-from-bottom-6 delay-300 duration-700",
        )}>
        <h2 className="text-2xl font-semibold tracking-tight">
          Skills & Technologies
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill.name}
              className={cn(
                "inline-flex items-center rounded-md border px-3 py-1.5 text-sm transition-colors",
                borderColor[skill.category],
              )}>
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutContent;
