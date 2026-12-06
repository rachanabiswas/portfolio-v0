"use client";

import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import {
  Accessibility,
  Sparkles,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import {
  siCss,
  siGit,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
} from "simple-icons";

type SkillLevel = "Advanced" | "Solid" | "Learning";

type Skill = {
  name: string;
  level: SkillLevel;
  icon: SimpleIcon | LucideIcon;
  accent: string;
  featured?: boolean;
};

type MarqueeRowProps = {
  id: string;
  skills: Skill[];
  direction: "left" | "right";
  duration: number;
  secondary?: boolean;
};

const allSkills: Skill[] = [
  {
    name: "JavaScript",
    level: "Advanced",
    icon: siJavascript,
    accent: "#F7DF1E",
    featured: true,
  },
  {
    name: "TypeScript",
    level: "Advanced",
    icon: siTypescript,
    accent: "#3178C6",
  },
  {
    name: "Tailwind CSS",
    level: "Advanced",
    icon: siTailwindcss,
    accent: "#F472B6",
    featured: true,
  },
  {
    name: "Python",
    level: "Solid",
    icon: siPython,
    accent: "#3776AB",
  },
  {
    name: "React",
    level: "Advanced",
    icon: siReact,
    accent: "#61DAFB",
    featured: true,
  },
  {
    name: "Next.js",
    level: "Advanced",
    icon: siNextdotjs,
    accent: "#8B8B8B",
  },
  {
    name: "Node.js",
    level: "Solid",
    icon: siNodedotjs,
    accent: "#5FA04E",
  },
  {
    name: "PostgreSQL",
    level: "Solid",
    icon: siPostgresql,
    accent: "#4169E1",
  },
  {
    name: "Prisma",
    level: "Solid",
    icon: siPrisma,
    accent: "#7C6AE8",
  },
  {
    name: "HTML",
    level: "Solid",
    icon: siHtml5,
    accent: "#E34F26",
  },
  {
    name: "CSS",
    level: "Advanced",
    icon: siCss,
    accent: "#8B5CF6",
  },
  {
    name: "REST APIs",
    level: "Advanced",
    icon: Webhook,
    accent: "#38BDF8",
  },
  {
    name: "Git",
    level: "Solid",
    icon: siGit,
    accent: "#F03C2E",
  },
  {
    name: "Accessibility",
    level: "Learning",
    icon: Accessibility,
    accent: "#A78BFA",
  },
];

const rotateSkills = (skills: Skill[], offset: number) => [
  ...skills.slice(offset),
  ...skills.slice(0, offset),
];

const rows: MarqueeRowProps[] = [
  {
    id: "languages",
    direction: "left",
    duration: 135,
    skills: rotateSkills(allSkills, 0),
  },
  {
    id: "frameworks",
    direction: "right",
    duration: 150,
    skills: rotateSkills(allSkills, 4),
    secondary: true,
  },
  {
    id: "tooling",
    direction: "left",
    duration: 160,
    skills: rotateSkills(allSkills, 9),
    secondary: true,
  },
];

const isBrandIcon = (icon: Skill["icon"]): icon is SimpleIcon => "path" in icon;

const SkillIcon = ({ skill, filled }: { skill: Skill; filled?: boolean }) => {
  const { icon, accent } = skill;
  const color = filled ? "#171717" : accent;

  if (isBrandIcon(icon)) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-3.5 shrink-0 sm:size-4"
        style={{ fill: color }}>
        <path d={icon.path} />
      </svg>
    );
  }

  const Icon = icon;

  return (
    <Icon
      aria-hidden="true"
      size={16}
      strokeWidth={2}
      className="size-3.5 shrink-0 sm:size-4"
      style={{ color }}
    />
  );
};

const SkillPill = ({ skill }: { skill: Skill }) => {
  const featured = skill.featured;

  return (
    <div
      className={cn(
        "flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 sm:h-10 sm:gap-2 sm:px-3.5",
        featured ?
          "border-transparent text-neutral-950"
        : "bg-card text-foreground dark:bg-white/[0.035]",
      )}
      style={
        featured ?
          {
            backgroundColor: skill.accent,
            boxShadow: `0 0 24px -12px ${skill.accent}`,
          }
        : {
            borderColor: `${skill.accent}66`,
            boxShadow: `0 0 20px -14px ${skill.accent}`,
          }
      }>
      <SkillIcon
        skill={skill}
        filled={featured}
      />
      <span className="text-xs font-semibold whitespace-nowrap sm:text-[13px]">
        {skill.name}
      </span>
      <span
        className={cn(
          "text-[10px] font-medium whitespace-nowrap sm:text-[11px]",
          featured ? "text-neutral-950/60" : "text-muted-foreground",
        )}>
        {skill.level}
      </span>
    </div>
  );
};

const MarqueeRow = ({
  skills,
  direction,
  duration,
  secondary,
}: MarqueeRowProps) => {
  return (
    <div
      aria-hidden={secondary}
      className={cn(
        "group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]",
        secondary && "motion-reduce:hidden",
      )}>
      <div
        className={cn(
          "flex w-max will-change-transform",
          direction === "left" ?
            "animate-marquee-left"
          : "animate-marquee-right",
          "group-hover:[animation-play-state:paused]",
          "motion-reduce:w-full motion-reduce:animate-none",
        )}
        style={{ animationDuration: `${duration}s` }}>
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className={cn(
              "flex shrink-0 items-center gap-2.5 pr-2.5 sm:gap-3.5 sm:pr-3.5",
              "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:pr-0",
              copy === 1 && "motion-reduce:hidden",
            )}>
            {skills.map((skill) => (
              <li key={skill.name}>
                <SkillPill skill={skill} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};

const SkillsMarquee = () => {
  const { ref, isVisible } = useInView();

  return (
    <div
      ref={ref}
      className={cn(
        isVisible ?
          "animate-in fade-in slide-in-from-bottom-6 duration-700 motion-reduce:animate-none"
        : "opacity-0",
      )}>
      <section
        aria-labelledby="skills-heading"
        className="space-y-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="font-mono text-[11px] font-semibold tracking-[0.22em] text-amber-600 uppercase sm:text-xs dark:text-amber-400">
            {"// SKILLS & TECHNOLOGIES"}
          </p>
          <h2
            id="skills-heading"
            className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Skills That Never Stand Still
          </h2>
          <p className="text-muted-foreground text-sm text-balance sm:text-base">
            Three ticker rows, gently drifting in opposite directions{" "}
            <Sparkles
              aria-hidden="true"
              size={14}
              className="inline-block align-[-2px] text-amber-600 dark:text-amber-400"
            />{" "}
            hover to pause
          </p>
        </div>

        <div className="-mx-6 space-y-2.5 sm:space-y-3">
          {rows.map((row) => (
            <MarqueeRow
              key={row.id}
              {...row}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default SkillsMarquee;
