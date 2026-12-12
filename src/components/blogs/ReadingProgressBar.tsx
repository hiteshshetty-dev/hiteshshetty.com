"use client";

import { useEffect, useRef } from "react";

const ARTICLE_SELECTOR = "[data-reading-content]";

function getProgress(): number {
  const article = document.querySelector(ARTICLE_SELECTOR);
  if (!article) return 0;

  const rect = article.getBoundingClientRect();
  const articleTop = rect.top + window.scrollY;
  const articleBottom = articleTop + rect.height;
  const viewportHeight = window.innerHeight;

  if (rect.height <= viewportHeight) return 1;

  const scrolledIntoView = window.scrollY + viewportHeight - articleTop;
  const totalScrollable = articleBottom - articleTop;
  const progress = scrolledIntoView / totalScrollable;
  return Math.max(0, Math.min(1, progress));
}

/**
 * Thin bar at the top of a blog post that fills as you read.
 *
 * Driven by CSS scroll-driven animations where supported (see
 * .reading-progress-bar in globals.css; Modern Web Guidance:
 * scroll-progress-indicator), so it costs no JavaScript per scroll. The scroll
 * listener below is only the fallback for browsers without them. Hidden for
 * visitors who prefer reduced motion.
 */
export default function ReadingProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      CSS.supports("animation-timeline", "view()") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const updateProgress = () => {
      const node = barRef.current;
      if (node) {
        node.style.transform = `scaleX(${getProgress()})`;
      }
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      className="reading-progress fixed left-0 right-0 top-0 z-[60] h-[3px] bg-brand-navy/10"
      aria-hidden
    >
      <div
        ref={barRef}
        className="reading-progress-bar h-full bg-brand-amber"
        style={{
          transform: "scaleX(0)",
          transformOrigin: "left",
        }}
      />
    </div>
  );
}
