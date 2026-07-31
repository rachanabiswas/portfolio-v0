"use client";

import { Button } from "@/components/shadcnui/button";
import { MoonStar, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const ThemeToggleButton = () => {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      <Sun
        size={16}
        className="dark:hidden"
      />
      <MoonStar
        size={16}
        className="hidden dark:block"
      />
    </Button>
  );
};

export default ThemeToggleButton;
