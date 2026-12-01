import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ZONES } from "../../model/insights";
import ZoneScale from "./ZoneScale";

describe("ZoneScale", () => {
  it("sizes each stretch by its share and lights the value's", () => {
    const { container } = render(<ZoneScale at={0.5} zones={ZONES.wind} className="extra" />);
    const scale = container.firstElementChild;
    expect(scale).toHaveClass("extra");
    expect(scale).toHaveAttribute("aria-hidden", "true");
    const [calm, fresh, strong, marker] = container.querySelectorAll<HTMLElement>("[data-tone]");
    expect(calm?.style.flexGrow).toBe(String(ZONES.wind[0].until));
    expect(strong?.className).not.toMatch(/here/u);
    expect(fresh?.className).toMatch(/here/u);
    expect(marker?.dataset.tone).toBe("amber");
  });

  it("keeps the marker on the scale past either end", () => {
    const { container, rerender } = render(<ZoneScale at={1.4} zones={ZONES.wind} />);
    // The dot, the last toned piece of the scale
    const marker = () => [...container.querySelectorAll<HTMLElement>("[data-tone]")].at(-1);
    expect(marker()?.style.insetInlineStart).toMatch(/^100(\.0)?%$/u);
    rerender(<ZoneScale at={-0.2} zones={ZONES.wind} />);
    expect(marker()?.style.insetInlineStart).toMatch(/^0(\.0)?%$/u);
  });
});
