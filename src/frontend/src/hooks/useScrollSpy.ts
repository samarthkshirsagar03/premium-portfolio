// ============================================================
// useScrollSpy Hook
// Detects which section ID is currently visible in the viewport.
// Used by the Navbar to highlight the active navigation link.
// ============================================================

import { useEffect, useState } from "react";

/**
 * @param sectionIds - Array of section element IDs to observe (without #)
 * @param offset     - Top offset in px (e.g. navbar height) for intersection root margin
 * @returns          - The ID of the currently visible section, or null
 */
export function useScrollSpy(sectionIds: string[], offset = 80): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const rootMarginTop = `-${offset}px`;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find all entries that are currently intersecting
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        // Shrink the top of the viewport by navbar height so the
        // active section updates as it scrolls under the navbar
        rootMargin: `${rootMarginTop} 0px -40% 0px`,
        threshold: [0, 0.25, 0.5, 0.75, 1.0],
      },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds, offset]);

  return activeId;
}
