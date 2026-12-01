"use client";

import { useEffect } from "react";

// Tells the page where the pointer is, so the glass lights up under it
const PointerGlow = () => {
  // Follows a mouse only, not for less motion or reduced effects
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;
    // One write a frame, while the effects are on
    const paint = () => {
      frame = 0;
      if (root.dataset.effects === "reduced") return;
      root.style.setProperty("--pointer-x", `${String(x)}px`);
      root.style.setProperty("--pointer-y", `${String(y)}px`);
    };
    // Remembers where the pointer is and asks for one paint
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (frame === 0) frame = requestAnimationFrame(paint);
    };
    // The light goes out when the pointer leaves the window
    const onLeave = () => {
      root.style.removeProperty("--pointer-x");
      root.style.removeProperty("--pointer-y");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
};

export default PointerGlow;
