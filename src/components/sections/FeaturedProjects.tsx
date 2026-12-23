import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import ProjectCardServer from "@/components/projects/ProjectCardServer";
import SectionHeader from "@/components/ui/SectionHeader";
import projectsData from "@/data/projects.json";
import type { Project } from "@/types/project";

export default function FeaturedProjects() {
  const featuredProjects = (projectsData as Project[]).filter(
    (project) => project.featured,
  );

  return (
    <section
      id="projects"
      data-testid="featured-projects-section"
      className="py-12 md:py-20 bg-brand-beige"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Featured projects"
          description="Two editors I built at Contentstack, and two projects of my own."
          descriptionTestId="featured-projects-description"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredProjects.map((project, index) => (
            <ProjectCardServer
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
            className="inline-flex items-center gap-2 px-8 py-3 bg-brand-navy text-brand-beige font-medium rounded-lg hover:bg-brand-navy/90 transition-colors shadow-lg group"
            data-testid="featured-projects-view-all-link"
            data-hover-sound="thup"
          >
            All projects
            <HiArrowRight
              className="group-hover:translate-x-1 transition-transform [will-change:transform]"
              size={20}
              aria-hidden
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
