import { describe, expect, it } from "vitest";

import { isPreferenceValue, isTheme, themeColorFor } from "./preferences";

describe("preferences", () => {
  it("recognises themes", () => {
    expect(isTheme("dark")).toBe(true);
    expect(isTheme("sepia")).toBe(false);
  });

  it("validates values per preference", () => {
    expect(isPreferenceValue("theme", "light")).toBe(true);
    expect(isPreferenceValue("theme", "metric")).toBe(false);
    expect(isPreferenceValue("units", "imperial")).toBe(true);
    expect(isPreferenceValue("units", "dark")).toBe(false);
  });

  it("colours the browser bar with the picked theme or the system one", () => {
    expect(themeColorFor("dark", "(prefers-color-scheme: light)")).toBe("#0a1020");
    expect(themeColorFor("light", "(prefers-color-scheme: dark)")).toBe("#dbe5f1");
    expect(themeColorFor("system", "(prefers-color-scheme: light)")).toBe("#dbe5f1");
    expect(themeColorFor("system", "(prefers-color-scheme: dark)")).toBe("#0a1020");
  });
});
