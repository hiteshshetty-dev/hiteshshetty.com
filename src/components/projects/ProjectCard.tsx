import type { Project } from "@/types/project";
import ProjectLinks from "./ProjectLinks";
import ProjectPreview from "./ProjectPreview";
import ProjectTechStack from "./ProjectTechStack";
import WorkflowDiagram from "./WorkflowDiagram";

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
  /** Load the screenshot at once: for a card visible before scrolling. */
  priority?: boolean;
}

export default function ProjectCard({
  project,
  onViewDetails,
  priority = false,
}: ProjectCardProps) {
  return (
    <div
      className="relative bg-white rounded-2xl border border-brand-navy/10 overflow-hidden flex flex-col h-full"
      data-testid={`project-card-${project.uuid}`}
    >
      {project.diagram === "workflow" && (
        <div className="flex flex-col justify-center border-b border-brand-navy/10 p-4 md:min-h-64 md:p-6">
          <WorkflowDiagram compact />
        </div>
      )}
      <ProjectPreview
        previews={project.previews}
        title={project.title}
        priority={priority}
        className="md:h-64"
      />

      <div className="p-6 flex flex-col flex-1">
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="text-xl font-bold text-brand-navy font-sora">
            {project.title}
          </h3>
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="shrink-0 rounded-lg border border-brand-navy/20 px-3 py-1 text-sm font-medium text-brand-navy transition-colors hover:border-brand-navy"
            aria-label={`View project details: ${project.title}`}
            data-umami-event="View Project Details"
            data-umami-event-project-title={project.title}
          >
            Details
          </button>
        </div>

        <p className="text-brand-navy text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        <ProjectTechStack tech={project.tech} />
        <ProjectLinks
          links={project.links}
          projectUuid={project.uuid}
          projectTitle={project.title}
        />
      </div>
    </div>
  );
}
