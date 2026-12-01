import { SITE } from "@/shared/lib/site";
import { isUnitSystem, type UnitSystem } from "@/shared/lib/units";

export const THEMES = ["system", "light", "dark"] as const;

export type Theme = (typeof THEMES)[number];

// Whether a value is a valid theme
export const isTheme = (value: unknown): value is Theme =>
  typeof value === "string" && (THEMES as readonly string[]).includes(value);

// The browser colour for a theme and a theme-color media query
export const themeColorFor = (theme: Theme, media: string) => {
  if (theme !== "system") return SITE.themeColor[theme];
  return media.includes("dark") ? SITE.themeColor.dark : SITE.themeColor.light;
};

export interface Preferences {
  theme: Theme;
  units: UnitSystem;
}

export type PreferenceName = keyof Preferences;

export const PREFERENCE_COOKIES: Record<PreferenceName, string> = {
  theme: "weather-theme",
  units: "weather-units",
};

export const DEFAULT_PREFERENCES: Preferences = { theme: "system", units: "metric" };

// Whether a value is valid for the named setting
export const isPreferenceValue = <Name extends PreferenceName>(
  name: Name,
  value: unknown,
): value is Preferences[Name] => {
  if (name === "theme") return isTheme(value);
  return isUnitSystem(value);
};
