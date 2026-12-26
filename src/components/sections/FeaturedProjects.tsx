import Link from "next/link";
import ProjectFeature from "@/components/projects/ProjectFeature";
import SectionHeader from "@/components/ui/SectionHeader";
import projectsData from "@/data/projects.json";
import type { Project } from "@/types/project";

/** The AI workflow has the section above to itself. */
const featuredProjects = (projectsData as Project[]).filter(
  (project) => project.featured,
);

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      data-testid="featured-projects-section"
      className="py-12 md:py-20 bg-brand-beige"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Featured projects" />

        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectFeature
              key={project.uuid}
              project={project}
              // First and last card span two columns, so four cards fill two rows.
              wide={index === 0 || index === featuredProjects.length - 1}
            />
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/projects"
            className="inline-block px-8 py-3 bg-brand-navy text-brand-beige font-medium rounded-lg hover:bg-brand-navy/90 transition-colors"
            data-testid="featured-projects-view-all-link"
            data-hover-sound="thup"
          >
            All projects
          </Link>
        </div>
      </div>
    </section>
  );
}
