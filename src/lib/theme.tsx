import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ThemeContext, type ColorPalette, type ThemeMode } from "./themeContext";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem("theme") as ThemeMode | null;
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function getInitialPalette(): ColorPalette {
  if (typeof window === "undefined") return "amber";
  const stored = window.localStorage.getItem("palette") as ColorPalette | null;
  if (stored === "amber" || stored === "emerald" || stored === "cobalt") {
    return stored;
  }
  return "amber";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [palette, setPalette] = useState<ColorPalette>(getInitialPalette);

  useEffect(() => {
    if (typeof window === "undefined") return;
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);

    const themeColor = theme === "dark" ? "#121212" : "#f3f5f6";
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", themeColor);
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    document.documentElement.setAttribute("data-palette", palette);
    window.localStorage.setItem("palette", palette);
  }, [palette]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
      palette,
      setPalette,
    }),
    [theme, palette],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
