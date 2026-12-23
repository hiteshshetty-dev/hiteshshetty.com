"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/blog-toc";

interface TableOfContentsProps {
  items: TocItem[];
}

/**
 * Sticky "On this page" list for wide screens. Highlights the section the
 * reader is in: the last heading that has scrolled into the top third of the
 * viewport or above it.
 *
 * Uses IntersectionObserver instead of a scroll listener, so nothing runs
 * while scrolling between headings (Modern Web Guidance: scrollspy; its
 * CSS-only scroll-target-group is Chrome-only for now).
 */
export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    // true while a heading is above the line one third down the viewport
    const passed = new Map<string, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          passed.set(entry.target.id, entry.isIntersecting);
        }
        const current = headings.findLast((h) => passed.get(h.id));
        setActiveId(current?.id ?? null);
      },
      // The observed area is the top third of the viewport and everything above
      // it, so a jump (End, Home, a link) can't skip past a heading unnoticed.
      { rootMargin: "1000000px 0px -66% 0px" },
    );

    for (const heading of headings) observer.observe(heading);
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-labelledby="toc-heading" className="text-sm">
      <h2
        id="toc-heading"
        className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-steel-dark"
      >
        On this page
      </h2>
      <TocList items={items} activeId={activeId} />
    </nav>
  );
}

export function TocList({
  items,
  activeId = null,
}: {
  items: TocItem[];
  activeId?: string | null;
}) {
  return (
    <ul className="space-y-2 border-l-2 border-brand-navy/10">
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <li key={item.id} className={item.level === 3 ? "pl-4" : undefined}>
            <a
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`-ml-0.5 block border-l-2 py-0.5 pl-3 leading-snug transition-colors ${
                isActive
                  ? "border-brand-amber font-medium text-brand-navy"
                  : "border-transparent text-brand-navy/70 hover:text-brand-navy"
              }`}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
