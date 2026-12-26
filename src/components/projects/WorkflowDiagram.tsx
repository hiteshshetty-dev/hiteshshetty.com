import { HiCheck } from "react-icons/hi";
import workflow from "@/data/workflow.json";

/**
 * The AI workflow drawn from its data: agent stages, each followed by a human
 * approval. Used on the homepage and, as `compact`, on the Projects page.
 */
export default function WorkflowDiagram({
  compact = false,
}: {
  /** At most three stages in a row, for a card or popup. */
  compact?: boolean;
}) {
  return (
    <>
      <div className="mb-3 flex justify-between text-sm font-medium text-brand-steel-dark">
        <span>{workflow.start}</span>
        <span>{workflow.end}</span>
      </div>
      <ol
        className={`grid gap-px overflow-hidden rounded-xl bg-brand-navy/15 sm:grid-cols-3 ${
          compact
            ? "min-[360px]:grid-cols-2 md:grid-cols-2 xl:grid-cols-3"
            : "grid-cols-2 lg:grid-cols-6"
        }`}
      >
        {workflow.stages.map((stage, index) => (
          <li
            key={stage}
            className={`flex items-center justify-between bg-brand-beige py-4 text-sm ${
              compact
                ? "gap-1 px-2.5 sm:px-3"
                : "gap-2 px-3 sm:px-4 sm:text-base md:py-6"
            }`}
          >
            <span className="font-semibold text-brand-navy">
              <span
                className={`mr-1.5 text-xs font-medium tabular-nums text-brand-steel-dark ${
                  compact ? "" : "sm:mr-2 sm:text-sm"
                }`}
              >
                {index + 1}
              </span>
              {stage}
            </span>
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-amber text-brand-charcoal">
              <HiCheck size={16} aria-hidden />
              <span className="sr-only">, then human approval</span>
            </span>
          </li>
        ))}
      </ol>
      <p
        aria-hidden
        className="mt-3 flex items-center gap-2 text-sm text-brand-navy"
      >
        <span className="grid size-5 place-items-center rounded-full bg-brand-amber text-brand-charcoal">
          <HiCheck size={14} aria-hidden />
        </span>
        A person approves every stage
      </p>
    </>
  );
}
