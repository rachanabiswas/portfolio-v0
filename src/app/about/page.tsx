import { Metadata } from "next";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About | Rachana Biswas",
  description: "About Rachana Biswas — fullstack software engineering learner.",
};

const skills = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Git",
  "Python",
  "REST APIs",
];

const AboutPage = () => {
  return (
    <section className="space-y-12 py-12">
      <div className="max-w-3xl space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">About Me</h1>
        <div className="text-muted-foreground space-y-3 leading-relaxed">
          <p>
            Hey, I&apos;m Rachana Biswas — a fullstack software engineering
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

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          Skills & Technologies
        </h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className={cn(
                "border-input inline-flex items-center rounded-md border px-3 py-1.5 text-sm",
                "hover:bg-accent hover:text-accent-foreground transition-colors",
              )}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
