"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const ScrollToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  if (!show) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="bg-foreground text-background hover:bg-foreground/90 animate-in fade-in slide-in-from-bottom-4 fixed right-6 bottom-6 z-50 flex size-10 items-center justify-center rounded-full shadow-lg transition-colors duration-300">
      <ArrowUp size={20} />
    </button>
  );
};

export default ScrollToTop;
