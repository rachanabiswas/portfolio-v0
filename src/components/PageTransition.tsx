"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type PageTransitionProps = {
  children: ReactNode;
};

const PageTransition = ({ children }: PageTransitionProps) => {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      className="animate-in fade-in duration-500">
      {children}
    </div>
  );
};

export default PageTransition;
