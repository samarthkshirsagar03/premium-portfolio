// ============================================================
// useAnimationInView Hook
// Wraps IntersectionObserver to trigger a boolean flag when
// an element enters the viewport. Use this for scroll-triggered
// CSS animations and Motion entrance effects.
// ============================================================

import { type RefObject, useEffect, useRef, useState } from "react";

interface UseAnimationInViewOptions {
  /** Fraction of element that must be visible (0–1). Default: 0.15 */
  threshold?: number;
  /** Root margin offset. Default: "0px 0px -60px 0px" */
  rootMargin?: string;
  /** Only trigger once (default true — animate in, stay visible) */
  once?: boolean;
}

interface UseAnimationInViewReturn<T extends HTMLElement> {
  ref: RefObject<T | null>;
  inView: boolean;
}

/**
 * Returns a ref to attach to an element and a boolean `inView`
 * that becomes true when the element enters the viewport.
 *
 * @example
 * const { ref, inView } = useAnimationInView<HTMLDivElement>();
 * return <div ref={ref} className={inView ? "animate-slide-up" : "opacity-0"} />;
 */
export function useAnimationInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = "0px 0px -60px 0px",
  once = true,
}: UseAnimationInViewOptions = {}): UseAnimationInViewReturn<T> {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          // Stop observing if "once" mode (element stays visible permanently)
          if (once) observer.unobserve(el);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}
