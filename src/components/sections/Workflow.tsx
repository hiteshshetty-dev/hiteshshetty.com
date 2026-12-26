import { HiCheck } from "react-icons/hi";
import SectionHeader from "@/components/ui/SectionHeader";
import workflow from "@/data/workflow.json";

/** The AI delivery workflow: agent stages, each followed by a human approval. */
export default function Workflow() {
  return (
    <section
      id="ai-workflow"
      data-testid="workflow-section"
      className="bg-white py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={workflow.title}
          description={workflow.description}
          descriptionTestId="workflow-description"
        />

        <div className="mb-10 md:mb-14">
          <div className="mb-3 flex justify-between text-sm font-medium text-brand-steel-dark">
            <span>{workflow.start}</span>
            <span>{workflow.end}</span>
          </div>
          <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-brand-navy/15 sm:grid-cols-3 lg:grid-cols-6">
            {workflow.stages.map((stage, index) => (
              <li
                key={stage}
                className="flex items-center justify-between gap-2 bg-brand-beige px-3 py-4 text-sm sm:px-4 sm:text-base md:py-6"
              >
                <span className="font-semibold text-brand-navy">
                  <span className="mr-1.5 text-xs sm:mr-2 sm:text-sm font-medium tabular-nums text-brand-steel-dark">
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
        </div>

        <dl className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-10">
          {workflow.results.map((result) => (
            <div
              key={result.value}
              className="flex flex-col-reverse justify-end"
            >
              <dt className="max-w-xs text-brand-navy">{result.label}</dt>
              <dd className="mb-1 text-3xl font-bold tracking-tight text-brand-navy font-(family-name:--font-sora) md:text-4xl">
                {result.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
