import { CgNpm } from "react-icons/cg";
import { HiExternalLink } from "react-icons/hi";
import { SiGithub } from "react-icons/si";
import { SlControlPlay } from "react-icons/sl";

interface ProjectLinksProps {
  links?: {
    github?: string;
    demo?: string;
    npm?: string;
    docs?: string;
  };
  projectUuid?: string;
  projectTitle: string;
}

export default function ProjectLinks({
  links,
  projectUuid,
  projectTitle,
}: ProjectLinksProps) {
  if (!links || Object.keys(links).length === 0) return null;

  // Read out after each label, so "Code" on two cards is not the same name.
  const forProject = <span className="sr-only">: {projectTitle}</span>;

  return (
    // relative z-10: stays clickable above the homepage card's stretched link
    <div className="relative z-10 flex items-center gap-3 pt-3 border-t border-brand-navy/10">
      {links.docs && (
        <a
          href={links.docs}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-brand-navy/20 hover:border-brand-amber/50 bg-white hover:bg-brand-amber/10 text-brand-navy text-xs font-medium transition-all duration-200"
          data-umami-event="Product Page"
          data-umami-event-project-title={links.docs}
          data-testid={`project-docs-link-${projectUuid}`}
        >
          <HiExternalLink size={14} aria-hidden className="shrink-0" />
          <span>
            Product page
            {forProject}
          </span>
        </a>
      )}
      {links.github && (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-brand-navy/20 hover:border-brand-amber/50 bg-white hover:bg-brand-amber/10 text-brand-navy text-xs font-medium transition-all duration-200 [will-change:background-color,border-color]"
          data-umami-event="GitHub"
          data-umami-event-project-title={links.github}
          data-testid={`project-github-link-${projectUuid}`}
        >
          <SiGithub size={12} aria-hidden className="shrink-0" />
          <span>
            Code
            {forProject}
          </span>
        </a>
      )}
      {links.demo && (
        <a
          href={links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-brand-navy/20 hover:border-brand-amber/50 bg-white hover:bg-brand-amber/10 text-brand-navy text-xs font-medium transition-all duration-200 [will-change:background-color,border-color]"
          data-umami-event="Demo"
          data-umami-event-project-title={links.demo}
          data-testid={`project-demo-link-${projectUuid}`}
        >
          <SlControlPlay size={12} aria-hidden className="shrink-0" />
          <span>
            Demo
            {forProject}
          </span>
        </a>
      )}
      {links.npm && (
        <a
          href={links.npm}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-brand-navy/20 hover:border-brand-amber/50 bg-white hover:bg-brand-amber/10 text-brand-navy text-xs font-medium transition-all duration-200 [will-change:background-color,border-color]"
          data-testid={`project-npm-link-${projectUuid}`}
        >
          <CgNpm size={14} aria-hidden className="shrink-0" />
          <span>
            npm
            {forProject}
          </span>
        </a>
      )}
    </div>
  );
}
