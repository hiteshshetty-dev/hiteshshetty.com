import { HiCheck } from "react-icons/hi";
import workflow from "@/data/workflow.json";

/** The AI workflow drawn from its data: agent stages, each closed by a human approval. */
export default function WorkflowDiagram() {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm font-medium">
        <span>{workflow.start}</span>
        <span>{workflow.end}</span>
      </div>
      <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {workflow.stages.map((stage) => (
          <li
            key={stage}
            className="flex min-h-16 flex-col justify-between bg-brand-navy p-2.5 text-sm font-semibold text-white"
          >
            {stage}
            <span className="grid size-5 place-items-center self-end rounded-full bg-brand-amber text-brand-charcoal">
              <HiCheck size={14} aria-hidden />
              <span className="sr-only">, then human approval</span>
            </span>
          </li>
        ))}
      </ol>
      <p aria-hidden className="mt-3 flex items-center gap-2 text-sm">
        <span className="grid size-5 place-items-center rounded-full bg-brand-amber text-brand-charcoal">
          <HiCheck size={14} aria-hidden />
        </span>
        A person approves every stage
      </p>
    </div>
  );
}
