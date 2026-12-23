import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import SectionHeader from "@/components/ui/SectionHeader";
import impactData from "@/data/impact.json";

interface Measure {
  label: string;
  display: string;
  value: number;
}

interface ImpactItem {
  uuid: string;
  delta: string;
  title: string;
  before: Measure;
  after: Measure;
  how: string;
  href?: string;
}

function Bar({
  measure,
  max,
  className,
}: {
  measure: Measure;
  max: number;
  className: string;
}) {
  return (
    // A group inside <dl> may hold only <dt> and <dd>, so the bar sits in <dd>.
    <div className="relative text-sm text-brand-beige">
      <dt className="absolute left-0 top-0">{measure.label}</dt>
      <dd>
        <span className="mb-1.5 block text-right font-medium tabular-nums">
          {measure.display}
        </span>
        <span
          aria-hidden
          className={`impact-bar block h-3 rounded-sm ${className}`}
          style={
            {
              "--bar": `${(measure.value / max) * 100}%`,
            } as React.CSSProperties
          }
        />
      </dd>
    </div>
  );
}

/** Measured results as before/after bars, drawn to scale within each pair. */
export default function Impact() {
  return (
    <section
      id="impact"
      data-testid="impact-section"
      className="on-dark bg-brand-navy py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          onDark
          title="Before and after"
          description="Four things I made faster, safer or shorter. Bars are drawn to scale, using the slower end of a range."
        />

        <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
          {(impactData as ImpactItem[]).map((item) => {
            const max = Math.max(item.before.value, item.after.value);
            return (
              <article
                key={item.uuid}
                data-testid={`impact-${item.uuid}`}
                className="flex flex-col"
              >
                <h3 className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-brand-beige">
                  <span className="text-5xl font-bold tracking-tight text-brand-amber md:text-6xl">
                    {item.delta}
                  </span>{" "}
                  <span className="text-lg font-semibold md:text-xl">
                    {item.title}
                  </span>
                </h3>
                <dl className="mb-5 space-y-4">
                  <Bar
                    measure={item.before}
                    max={max}
                    className="bg-brand-steel"
                  />
                  <Bar
                    measure={item.after}
                    max={max}
                    className="bg-brand-amber"
                  />
                </dl>
                <p className="leading-relaxed text-brand-beige/85">
                  {item.how}
                </p>
                {item.href && (
                  <Link
                    href={item.href}
                    data-hover-sound="rise"
                    className="group mt-3 inline-flex items-center gap-2 self-start font-medium text-brand-amber underline-offset-4 hover:underline"
                  >
                    Read how I did it
                    <HiArrowRight
                      size={18}
                      aria-hidden
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
