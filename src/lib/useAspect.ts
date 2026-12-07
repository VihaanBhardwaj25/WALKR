"use client";

import { useEffect, useState, type RefObject } from "react";

/** Width / height of an element, kept current with a ResizeObserver. */
export function useAspect(ref: RefObject<HTMLElement | null>, initial = 1.5) {
  const [aspect, setAspect] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setAspect(Math.round((width / height) * 20) / 20);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return aspect;
}
