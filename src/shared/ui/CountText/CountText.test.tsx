import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import CountText from "./CountText";

// The person's wish for less motion
const motion = (still: boolean) => {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: still, media: query }));
};

describe("CountText", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"] });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    delete document.documentElement.dataset.entered;
  });

  it("shows the first page's figure at once", () => {
    motion(false);
    render(<CountText value="13°" />);
    expect(screen.getByText("13°")).toBeInTheDocument();
  });

  it("counts a new figure up from the old one, keeping its decimals and mark", () => {
    motion(false);
    document.documentElement.dataset.entered = "";
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 10, 50, 20));
    const { rerender, container } = render(<CountText value="1,00" />);
    vi.advanceTimersByTime(800);
    expect(container.textContent).toBe("1,00");
    rerender(<CountText value="2,50" />);
    vi.advanceTimersByTime(16);
    expect(container.textContent).toMatch(/^\d,\d\d$/u);
    vi.advanceTimersByTime(800);
    expect(container.textContent).toBe("2,50");
  });

  it("leaves clocks, words and less motion as they are", () => {
    motion(true);
    document.documentElement.dataset.entered = "";
    const { rerender, container } = render(<CountText value="14:30" />);
    rerender(<CountText value="Calm" />);
    rerender(<CountText value="5 m/s" />);
    expect(container.textContent).toBe("5 m/s");
  });

  it("waits for a hidden figure to show before it counts, and leaves one out of view as it is", () => {
    motion(false);
    document.documentElement.dataset.entered = "";
    let shown = false;
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(() =>
      shown ? new DOMRect(0, 10, 50, 20) : new DOMRect(0, 0, 0, 0),
    );
    const { rerender, container } = render(<CountText value="10 km" />);
    rerender(<CountText value="20 km" />);
    vi.advanceTimersByTime(48);
    expect(container.textContent).toBe("20 km");
    shown = true;
    vi.advanceTimersByTime(900);
    expect(container.textContent).toBe("20 km");
    vi.restoreAllMocks();
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 5000, 50, 20));
    const far = render(<CountText value="7°" />);
    vi.advanceTimersByTime(32);
    expect(far.container.textContent).toBe("7°");
  });
});
