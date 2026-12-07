'use client';

import { useEffect } from 'react';

/**
 * Starts the Three.js background and the GSAP animations once the page has hydrated.
 * Libraries are loaded on demand so they never block first paint.
 */
export default function Effects() {
  useEffect(() => {
    let alive = true;
    (async () => {
      const mod: any = await import('three');
      const THREE = mod.Scene ? mod : mod.default;
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (!alive) return;
      const w = window as unknown as Record<string, unknown>;
      w.THREE = THREE;
      w.gsap = gsap;
      w.ScrollTrigger = ScrollTrigger;
      // These modules start themselves on first import and are cached afterwards.
      await import('@/lib/scene');
      await import('@/lib/script');
    })();
    return () => {
      alive = false;
    };
  }, []);
  return null;
}
