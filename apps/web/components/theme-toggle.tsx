"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = window.localStorage.getItem("cu-theme") ?? "light";
    setTheme(stored);
    document.documentElement.setAttribute("data-theme", stored);
  }, []);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("cu-theme", next);
  };

  if (!mounted) return null;

  return (
    <button className="button-secondary theme-button" type="button" onClick={toggle}>
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>
  );
}
