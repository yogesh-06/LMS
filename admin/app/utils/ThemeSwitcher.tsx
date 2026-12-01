"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { BiMoon, BiSun } from "react-icons/bi";

export const ThemeSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  // Render a stable placeholder until mounted to avoid a hydration flash.
  if (!mounted) {
    return (
      <span
        aria-hidden
        className="inline-flex h-10 w-10 rounded-full border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-teal-500/50 hover:text-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:border-teal-400/50 dark:hover:text-teal-300"
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <BiSun size={20} /> : <BiMoon size={20} />}
    </button>
  );
};
