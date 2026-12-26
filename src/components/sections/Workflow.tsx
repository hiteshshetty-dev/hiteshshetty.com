import WorkflowDiagram from "@/components/projects/WorkflowDiagram";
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
          <WorkflowDiagram />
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
