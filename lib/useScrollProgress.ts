"use client";

import { useEffect, useRef, type RefObject } from "react";

type Mode =
  /** 0 when the page is at the top, 1 after scrolling `distance` viewport heights. */
  | { type: "page"; distance: number }
  /** 0 when the element's top hits the viewport top, 1 when its bottom hits the viewport bottom. Used for sticky chapters. */
  | { type: "sticky" };

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Writes scroll progress (0 to 1) into a CSS custom property on the element,
 * so transforms are computed by CSS and React never re-renders on scroll.
 * Updates are batched to one per animation frame.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  mode: Mode,
  onChange?: (progress: number) => void,
  property = "--p",
) {
  const modeKey = mode.type === "page" ? `page:${mode.distance}` : "sticky";
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let last = -1;

    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      let p: number;
      if (mode.type === "page") {
        p = clamp(window.scrollY / (vh * mode.distance));
      } else {
        const rect = el.getBoundingClientRect();
        const travel = rect.height - vh;
        p = travel > 0 ? clamp(-rect.top / travel) : 0;
      }
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      el.style.setProperty(property, p.toFixed(4));
      onChangeRef.current?.(p);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, modeKey, property]);
}
