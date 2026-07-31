"use client";

import ThemeToggleButton from "@/components/ThemeToggleButton";
import { Button } from "@/components/shadcnui/button";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="bg-background/70 fixed inset-x-0 z-50 border-b shadow backdrop-blur-xl"
      aria-label="app-header">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href={"/"}>
          <h1 className="text-2xl font-semibold">RB.</h1>
        </Link>

        <nav className="hidden items-center gap-6 sm:flex">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={
                isActive(href) ?
                  "text-primary font-medium underline underline-offset-4"
                : "text-muted-foreground hover:text-foreground transition-colors"
              }>
              {label}
            </Link>
          ))}
          <ThemeToggleButton />
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="sm:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}>
          {mobileOpen ?
            <X />
          : <Menu />}
        </Button>
      </div>

      {mobileOpen && (
        <nav className="bg-background/70 flex flex-col items-center gap-4 border-t px-6 py-4 backdrop-blur-xl sm:hidden">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={
                isActive(href) ?
                  "text-primary font-medium underline underline-offset-4"
                : "text-muted-foreground"
              }
              onClick={() => setMobileOpen(false)}>
              {label}
            </Link>
          ))}
          <ThemeToggleButton />
        </nav>
      )}
    </header>
  );
};

export default Header;
