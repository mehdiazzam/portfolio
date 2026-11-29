import { createContext, useContext } from "react";

export type ThemeMode = "light" | "dark";
export type ColorPalette = "amber" | "emerald" | "cobalt";

export type PaletteOption = {
  id: ColorPalette;
  label: string;
  swatchDark: string;
  swatchLight: string;
};

export const COLOR_PALETTES: readonly PaletteOption[] = [
  {
    id: "amber",
    label: "Amber",
    swatchDark: "hsl(32 100% 50%)",
    swatchLight: "hsl(28 90% 42%)",
  },
  {
    id: "emerald",
    label: "Emerald",
    swatchDark: "hsl(158 72% 48%)",
    swatchLight: "hsl(160 80% 28%)",
  },
  {
    id: "cobalt",
    label: "Cobalt",
    swatchDark: "hsl(213 94% 66%)",
    swatchLight: "hsl(221 83% 46%)",
  },
] as const;

export type ThemeContextValue = {
  theme: ThemeMode;
  toggleTheme: () => void;
  palette: ColorPalette;
  setPalette: (palette: ColorPalette) => void;
};

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
