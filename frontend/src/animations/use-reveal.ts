"use client";

import { useEffect } from "react";
import gsap from "gsap";

export function useReveal(selector: string) {
  useEffect(() => {
    const items = gsap.utils.toArray<HTMLElement>(selector);
    gsap.fromTo(items, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 });
  }, [selector]);
}
