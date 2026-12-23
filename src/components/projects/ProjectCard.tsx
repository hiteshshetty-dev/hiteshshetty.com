import { HiEye } from "react-icons/hi";
import type { Project } from "@/types/project";
import ProjectLinks from "./ProjectLinks";
import ProjectPreview from "./ProjectPreview";
import ProjectTag from "./ProjectTag";
import ProjectTechStack from "./ProjectTechStack";

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
  variant: "personal" | "professional";
  /** Load the screenshot at once: for a card visible before scrolling. */
  priority?: boolean;
}

export default function ProjectCard({
  project,
  onViewDetails,
  variant,
  priority = false,
}: ProjectCardProps) {
  const isPersonal = variant === "personal";
  const buttonColor = isPersonal
    ? "bg-brand-amber/10 hover:bg-brand-amber/20 text-brand-navy"
    : "bg-brand-rust/10 hover:bg-brand-rust/20 text-brand-navy";

  return (
    <div
      className="relative bg-white rounded-2xl border border-brand-navy/10 hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col h-full"
      data-testid={`project-card-${project.uuid}`}
    >
      <ProjectPreview
        previews={project.previews}
        title={project.title}
        priority={priority}
      />

      <div className="p-6 flex flex-col flex-1">
        <div className="mb-4 flex items-start justify-between gap-2">
          <ProjectTag type={project.type} company={project.company} />
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${buttonColor}`}
            aria-label={`View project details: ${project.title}`}
            data-umami-event="View Project Details"
            data-umami-event-project-title={project.title}
          >
            <HiEye size={16} aria-hidden />
            Details
          </button>
        </div>

        <h3 className="text-xl font-bold text-brand-navy font-sora mb-2">
          {project.title}
        </h3>

        <p className="text-sm text-brand-steel-dark font-medium mb-3">
          {project.subtitle}
        </p>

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
