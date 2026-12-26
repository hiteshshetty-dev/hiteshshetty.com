import Link from "next/link";
import type { Project } from "@/types/project";
import ProjectLinks from "./ProjectLinks";
import ProjectPreview from "./ProjectPreview";
import ProjectTag from "./ProjectTag";
import ProjectTechStack from "./ProjectTechStack";

/** Homepage card: what the project does, my part in it, and the tech. */
export default function ProjectFeature({
  project,
  wide,
}: {
  project: Project;
  /** Spans two of the three columns on wide screens. */
  wide: boolean;
}) {
  return (
    <article
      data-testid={`project-card-${project.uuid}`}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-navy/10 bg-white text-brand-navy transition-colors hover:border-brand-navy/40 ${wide ? "lg:col-span-2" : ""}`}
    >
      <ProjectPreview
        previews={project.previews}
        title={project.title}
        wide={wide}
        className={wide ? "lg:h-auto lg:min-h-64 lg:flex-1" : ""}
      />
      <div
        className={`flex flex-1 flex-col p-5 md:p-6 ${wide ? "lg:flex-none" : ""}`}
      >
        <h3 className="text-2xl font-bold">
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
        <ProjectTag
          type={project.type}
          company={project.company}
          projectUuid={project.uuid}
        />
        <p className="mt-3 text-lg">{project.does}</p>
        <p className="mb-4 mt-2 flex-1">
          <strong className="font-semibold">
            {project.type === "personal" ? "What I built:" : "My part:"}
          </strong>{" "}
          {project.myPart}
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
    </article>
  );
}
