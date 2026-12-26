"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { HiArrowLeft } from "react-icons/hi";
import OpenSourceCards from "@/components/opensource/OpenSourceCards";
import ProjectModal from "@/components/projects/ProjectModal";
import ProjectSection from "@/components/projects/ProjectSection";
import projectsData from "@/data/projects.json";
import type { Project } from "@/types/project";

const projects = projectsData as Project[];

/** Shown first, in their own group. */
const AI_PROJECTS = ["ai-workflow", "ai-assistant"];

/** /projects#<uuid> opens that project's details, so each one can be linked to. */
function projectFromHash(): Project | null {
  const uuid = window.location.hash.slice(1);
  return projects.find((project) => project.uuid === uuid) ?? null;
}

function setHash(uuid: string | null) {
  const { pathname, search } = window.location;
  window.history.replaceState(
    window.history.state,
    "",
    `${pathname}${search}${uuid ? `#${uuid}` : ""}`,
  );
}

export default function ProjectsClient() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const openFromHash = () => setSelectedProject(projectFromHash());
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const openProject = useCallback((project: Project) => {
    setSelectedProject(project);
    setHash(project.uuid);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    setHash(null);
  }, []);

  const aiProjects = projects.filter((p) => AI_PROJECTS.includes(p.uuid));
  const professionalProjects = projects.filter(
    (p) => p.type === "professional" && !AI_PROJECTS.includes(p.uuid),
  );
  const personalProjects = projects.filter((p) => p.type === "personal");

  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen bg-brand-beige"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-brand-navy hover:text-brand-steel-dark mb-8 transition-colors"
          >
            <HiArrowLeft size={20} aria-hidden />
            <span>Back to Home</span>
          </Link>

          <div className="mb-10 md:mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-brand-navy font-sora mb-4">
              Projects
            </h1>
            <p className="max-w-2xl text-lg text-brand-navy">
              Products I build at Contentstack, things I made on my own, and the
              open-source code I contribute to. Open Details for screenshots and
              recordings.
            </p>
          </div>

          <ProjectSection
            projects={aiProjects}
            title="AI engineering"
            variant="professional"
            first
            onViewDetails={openProject}
          />

          <ProjectSection
            projects={professionalProjects}
            title="Editors at Contentstack"
            variant="professional"
            onViewDetails={openProject}
          />

          <ProjectSection
            projects={personalProjects}
            title="My own projects"
            variant="personal"
            onViewDetails={openProject}
          />

          <section className="mt-16">
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-brand-navy md:text-4xl">
              Open source
            </h2>
            <OpenSourceCards />
          </section>
        </div>
      </main>

      <ProjectModal project={selectedProject} onClose={closeProject} />
    </>
  );
}
