import { COLOR_PALETTES, useTheme } from "../lib/themeContext";

type PalettePickerProps = {
  compact?: boolean;
  className?: string;
};

export function PalettePicker({ compact = false, className = "" }: PalettePickerProps) {
  const { theme, palette, setPalette } = useTheme();

  if (compact) {
    return (
      <div
        role="group"
        aria-label="Color palette"
        className={`inline-flex h-11 items-center gap-1 rounded-sm border border-line px-1.5 ${className}`}
      >
        {COLOR_PALETTES.map((option) => {
          const active = palette === option.id;
          const swatch = theme === "dark" ? option.swatchDark : option.swatchLight;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setPalette(option.id)}
              aria-label={`Use ${option.label} palette`}
              aria-pressed={active}
              title={option.label}
              className="inline-flex h-8 w-7 items-center justify-center rounded-sm transition hover:bg-panel/80"
            >
              <span
                className={`h-3.5 w-3.5 rounded-full transition-transform ${
                  active
                    ? "scale-110 ring-2 ring-ink ring-offset-2 ring-offset-canvas"
                    : "opacity-75 hover:opacity-100"
                }`}
                style={{ backgroundColor: swatch }}
              />
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Color palette"
      className={`flex items-center justify-between gap-2 rounded-sm border border-line px-3 py-2 ${className}`}
    >
      <span className="text-xs uppercase tracking-[0.22em] text-ink-muted">Palette</span>
      <div className="flex items-center gap-2">
        {COLOR_PALETTES.map((option) => {
          const active = palette === option.id;
          const swatch = theme === "dark" ? option.swatchDark : option.swatchLight;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setPalette(option.id)}
              aria-label={`Use ${option.label} palette`}
              aria-pressed={active}
              title={option.label}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full transition"
            >
              <span
                className={`h-3.5 w-3.5 rounded-full transition-transform ${
                  active
                    ? "scale-110 ring-2 ring-ink ring-offset-2 ring-offset-canvas"
                    : "opacity-70 hover:scale-105 hover:opacity-100"
                }`}
                style={{ backgroundColor: swatch }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
