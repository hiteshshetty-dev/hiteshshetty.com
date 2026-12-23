const WIDTHS = [480, 720, 960, 1200];

/**
 * Offer a few widths of one screenshot. The image host resizes on request
 * (width=1200); a file in public/ needs one copy per width (name-1200.webp).
 */
function srcSetFor(src: string) {
  return WIDTHS.map((width) => {
    const url = src
      .replace(/width=\d+/, `width=${width}`)
      .replace(/-\d+\.webp$/, `-${width}.webp`);
    return `${url} ${width}w`;
  }).join(", ");
}

interface ProjectPreviewProps {
  previews?: string[];
  title: string;
  className?: string;
  /** The card spans two of the three columns on wide screens. */
  wide?: boolean;
  /** Load at once: for a screenshot visible before scrolling. */
  priority?: boolean;
}

export default function ProjectPreview({
  previews,
  title,
  className = "",
  wide = false,
  priority = false,
}: ProjectPreviewProps) {
  if (!previews || previews.length === 0) return null;

  return (
    <div className={`relative h-48 bg-brand-navy/5 ${className}`}>
      {/* biome-ignore lint/performance/noImgElement: next/image makes no srcset in a static export. */}
      <img
        // Before src, or some browsers fetch the full size first.
        sizes={`${
          wide
            ? "(min-width: 1280px) 810px, (min-width: 1024px) 66vw"
            : "(min-width: 1280px) 390px, (min-width: 1024px) 33vw"
        }, (min-width: 768px) 50vw, calc(100vw - 2rem)`}
        srcSet={srcSetFor(previews[0])}
        src={previews[0]}
        alt={`Screenshot of ${title}`}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-top"
        data-project-title={title}
      />
    </div>
  );
}
