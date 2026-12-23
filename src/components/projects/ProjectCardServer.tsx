import Link from "next/link";
import type { Project } from "@/types/project";
import ProjectLinks from "./ProjectLinks";
import ProjectPreview from "./ProjectPreview";
import ProjectTag from "./ProjectTag";
import ProjectTechStack from "./ProjectTechStack";

interface ProjectCardServerProps {
  project: Project;
  /** Span two of the three columns on wide screens. */
  wide?: boolean;
}

export default function ProjectCardServer({
  project,
  wide = false,
}: ProjectCardServerProps) {
  return (
    <div
      data-testid={`project-card-${project.uuid}`}
      className={`relative bg-white rounded-2xl border border-brand-navy/10 hover:shadow-lg transition-shadow duration-300 overflow-hidden group flex flex-col h-full ${
        wide ? "lg:col-span-2" : ""
      }`}
    >
      <ProjectPreview
        previews={project.previews}
        title={project.title}
        wide={wide}
        className={wide ? "lg:h-auto lg:min-h-64 lg:flex-1" : ""}
      />

      <div
        className={`p-6 flex flex-col ${wide ? "flex-1 lg:flex-none" : "flex-1"}`}
      >
        <div className="mb-4">
          <ProjectTag
            type={project.type}
            company={project.company}
            projectUuid={project.uuid}
          />
        </div>

        <h3 className="text-xl font-bold text-brand-navy mb-2">
          {/* Stretched over the whole card; opens the details popup on /projects. */}
          <Link
            href={`/projects#${project.uuid}`}
            data-umami-event="View Project Details"
            data-umami-event-project-title={project.title}
            className="underline-offset-4 after:absolute after:inset-0 after:rounded-2xl group-hover:underline"
          >
            {project.title}
          </Link>
        </h3>

        <p
          data-testid={`project-subtitle-${project.uuid}`}
          className="text-sm text-brand-steel-dark font-medium mb-3"
        >
          {project.subtitle}
        </p>

        <p className="text-brand-navy text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* On phones the list is in the details popup only, to keep the page short. */}
        <div className="hidden md:block">
          <ProjectTechStack tech={project.tech} />
        </div>
        <ProjectLinks
          links={project.links}
          projectUuid={project.uuid}
          projectTitle={project.title}
        />
      </div>
    </div>
  );
}
