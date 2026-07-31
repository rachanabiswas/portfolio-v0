"use client";

import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";
import { Code2, Mail } from "lucide-react";
import Link from "next/link";

const ContactContent = () => {
  const { ref, isVisible } = useInView();

  return (
    <section className="grid min-h-[60dvh] place-items-center py-12">
      <div
        ref={ref}
        className={cn(
          "max-w-md space-y-6 text-center",
          isVisible ?
            "animate-in fade-in slide-in-from-bottom-8 duration-700"
          : "opacity-0",
        )}>
        <h1 className="text-4xl font-bold tracking-tight">Get in Touch</h1>
        <p className="text-muted-foreground">
          Find me on these platforms. I&apos;m always open to connecting with
          fellow developers and learners.
        </p>
        <div className="flex justify-center gap-6">
          <Link
            href="https://github.com/rachanabiswas"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground inline-flex flex-col items-center gap-2 transition-colors"
            aria-label="GitHub">
            <span className="rounded-full border p-3">
              <Code2 size={20} />
            </span>
            <span className="text-sm">GitHub</span>
          </Link>

          <Link
            href="https://linkedin.com/in/rachanabiswas"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground inline-flex flex-col items-center gap-2 transition-colors"
            aria-label="LinkedIn">
            <span className="rounded-full border p-3">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-5">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </span>
            <span className="text-sm">LinkedIn</span>
          </Link>

          <Link
            href="mailto:ms.rachanabiswas@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground inline-flex flex-col items-center gap-2 transition-colors"
            aria-label="Email">
            <span className="rounded-full border p-3">
              <Mail size={20} />
            </span>
            <span className="text-sm">Email</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContactContent;
