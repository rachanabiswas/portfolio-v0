import { buttonVariants } from "@/components/shadcnui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const NotFound = () => {
  return (
    <section className="grid min-h-[60dvh] place-items-center">
      <div className="space-y-6 text-center">
        <p className="text-primary font-mono text-sm">404</p>
        <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
        <p className="text-muted-foreground mx-auto max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className={cn(buttonVariants({ size: "lg" }), "px-6")}>
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
