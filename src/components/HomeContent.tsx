"use client";

import { Badge } from "@/components/shadcnui/badge";
import { buttonVariants } from "@/components/shadcnui/button";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";

const HomeContent = () => {
  const { ref, isVisible } = useInView();

  return (
    <section className="relative grid min-h-[75dvh] place-items-center">
      <div
        ref={ref}
        className={cn(
          "max-w-3xl space-y-8 text-center",
          isVisible ?
            "animate-in fade-in slide-in-from-bottom-8 duration-700"
          : "opacity-0",
        )}>
        <Badge
          variant="outline"
          className="gap-2 rounded-full px-3.5 py-1">
          <span className="bg-primary size-1.5 rounded-full" />
          Fullstack Developer
        </Badge>

        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Rachana{" "}
          <span className="bg-linear-to-r from-rose-400 via-rose-500 to-fuchsia-500 bg-clip-text text-transparent dark:from-rose-300 dark:via-rose-400 dark:to-fuchsia-400">
            Biswas
          </span>
        </h1>

        <p className="text-muted-foreground mx-auto max-w-xl text-xl">
          Fullstack software engineering learner passionate about building
          modern web applications.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/projects"
            className={cn(buttonVariants({ size: "lg" }), "px-6")}>
            View Projects
            <ArrowRight
              data-icon="inline-end"
              size={16}
            />
          </Link>
          <Link
            href="/about"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "px-6",
            )}>
            About Me
          </Link>
        </div>
      </div>

      <ChevronDown
        size={24}
        className="text-muted-foreground absolute bottom-8 animate-bounce"
      />
    </section>
  );
};

export default HomeContent;
