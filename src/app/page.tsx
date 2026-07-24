import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Rachana Biswas | Fullstack Developer",
  description:
    "Fullstack software engineering learner building modern web applications.",
};

const HomePage = () => {
  return (
    <section className="grid min-h-[75dvh] place-items-center">
      <div className="max-w-2xl space-y-6 text-center">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Rachana Biswas
        </h1>
        <p className="text-muted-foreground text-xl">
          Fullstack software engineering learner passionate about building
          modern web applications.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/projects"
            className="bg-foreground text-background hover:bg-foreground/90 inline-flex h-10 items-center rounded-md px-6 text-sm font-medium transition-colors">
            View Projects
          </Link>
          <Link
            href="/about"
            className="border-input hover:bg-accent hover:text-accent-foreground inline-flex h-10 items-center rounded-md border px-6 text-sm font-medium transition-colors">
            About Me
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
