"use client";

import { Button } from "@/components/shadcnui/button";
import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="grid min-h-[60dvh] place-items-center">
      <div className="space-y-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          Something went wrong
        </h1>
        <p className="text-muted-foreground mx-auto max-w-md">
          An unexpected error occurred. Try again, or head back to the home
          page.
        </p>
        <Button
          size="lg"
          onClick={reset}>
          Try Again
        </Button>
      </div>
    </section>
  );
};

export default ErrorPage;
