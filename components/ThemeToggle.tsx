"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-14 h-8"></div>;
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-14 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800 relative transition-colors duration-200 hover:bg-neutral-300 dark:hover:bg-neutral-700"
      aria-label="Toggle theme"
    >
      <div
        className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white dark:bg-neutral-900 transition-transform duration-200 flex items-center justify-center ${
          theme === "dark" ? "translate-x-6" : "translate-x-0"
        }`}
      >
        {theme === "dark" ? (
          <Moon className="w-3.5 h-3.5 text-accent" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-accent" />
        )}
      </div>
    </button>
  );
}
