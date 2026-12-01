import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import PointerGlow from "./PointerGlow";

// A mouse or a finger, and the person's wish for less motion
const pointer = (fine: boolean, still = false) => {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("reduced-motion") ? still : fine,
    media: query,
  }));
};

describe("PointerGlow", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute("style");
    delete document.documentElement.dataset.effects;
  });

  it("tells the page where a mouse is, once a frame, and forgets when it leaves", () => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] });
    pointer(true);
    const { unmount } = render(<PointerGlow />);
    document.dispatchEvent(new PointerEvent("pointermove", { clientX: 40, clientY: 30 }));
    vi.advanceTimersByTime(20);
    const root = document.documentElement;
    expect(root.style.getPropertyValue("--pointer-x")).toBe("40px");
    expect(root.style.getPropertyValue("--pointer-y")).toBe("30px");
    root.dispatchEvent(new PointerEvent("pointerleave"));
    expect(root.style.getPropertyValue("--pointer-x")).toBe("");
    root.dataset.effects = "reduced";
    document.dispatchEvent(new PointerEvent("pointermove", { clientX: 5, clientY: 5 }));
    vi.advanceTimersByTime(20);
    expect(root.style.getPropertyValue("--pointer-x")).toBe("");
    document.dispatchEvent(new PointerEvent("pointermove", { clientX: 6, clientY: 6 }));
    document.dispatchEvent(new PointerEvent("pointermove", { clientX: 7, clientY: 7 }));
    unmount();
  });

  it("stays dark for touch and for reduced motion", () => {
    pointer(false);
    render(<PointerGlow />).unmount();
    pointer(true, true);
    render(<PointerGlow />);
    document.dispatchEvent(new PointerEvent("pointermove", { clientX: 5, clientY: 5 }));
    expect(document.documentElement.style.getPropertyValue("--pointer-x")).toBe("");
  });
});
