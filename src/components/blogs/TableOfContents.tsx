"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/blog-toc";

interface TableOfContentsProps {
  items: TocItem[];
}

/**
 * Sticky "On this page" list for wide screens. Highlights the section the
 * reader is in: the last heading that has scrolled above the top third of
 * the viewport.
 */
export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const update = () => {
      const threshold = window.innerHeight / 3;
      let current: string | null = null;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= threshold) {
          current = heading.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-labelledby="toc-heading" className="text-sm">
      <h2
        id="toc-heading"
        className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-steel"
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
