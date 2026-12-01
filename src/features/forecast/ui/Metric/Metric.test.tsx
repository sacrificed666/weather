import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ZONES, zoneAt } from "../../model/insights";
import Metric from "./Metric";

describe("Metric", () => {
  it("shows the value with its unit, the note and its scale with the value's stretch lit", () => {
    const { container } = render(
      <Metric value="78%" unit="" at={0.78} zones={ZONES.humidity}>
        High
      </Metric>,
    );
    expect(container).toHaveTextContent("78%");
    expect(container).toHaveTextContent("High");
    const zones = [...container.querySelectorAll<HTMLElement>("[data-tone]")].slice(0, -1);
    expect(zones.map((zone) => zone.dataset.tone)).toEqual(["amber", "green", "blue"]);
    expect(zones.map((zone) => zone.className.includes("here"))).toEqual([false, false, true]);
    const marker = container.querySelectorAll<HTMLElement>("[data-tone]")[3];
    expect(marker?.style.insetInlineStart).toMatch(/^78(\.0)?%$/u);
    expect(marker?.dataset.tone).toBe("blue");
  });

  it("puts the ends of a scale in its first and last stretches", () => {
    expect(zoneAt(ZONES.clouds, 0)).toBe(0);
    expect(zoneAt(ZONES.clouds, 0.5)).toBe(1);
    expect(zoneAt(ZONES.clouds, 1)).toBe(3);
    expect(zoneAt(ZONES.visibility, 1)).toBe(2);
  });
});
