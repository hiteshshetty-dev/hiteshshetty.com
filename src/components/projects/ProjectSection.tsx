import type { Project } from "@/types/project";
import ProjectCard from "./ProjectCard";

interface ProjectSectionProps {
  projects: Project[];
  title: string;
  variant: "personal" | "professional";
  onViewDetails: (project: Project) => void;
  /** The first section on the page: its first screenshot loads at once. */
  first?: boolean;
}

export default function ProjectSection({
  projects,
  title,
  variant,
  onViewDetails,
  first = false,
}: ProjectSectionProps) {
  return (
    <section className={variant === "professional" ? "mb-16" : ""}>
      <h2 className="mb-8 text-3xl font-bold tracking-tight text-brand-navy md:text-4xl">
        {title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.uuid}
            project={project}
            onViewDetails={onViewDetails}
            priority={first && index === projects.findIndex((p) => p.previews)}
          />
        ))}
      </div>
    </section>
  );
}
