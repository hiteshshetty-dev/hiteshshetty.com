import Image from "next/image";
import { HiDownload, HiExternalLink, HiStar } from "react-icons/hi";
import { SiGithub } from "react-icons/si";
import openSourceData from "@/data/opensource.json";
import profileData from "@/data/profile.json";

interface OpenSourceProject {
  uuid: string;
  name: string;
  role: string;
  description: string;
  url: string;
  /** Logo in public/. Projects without one show the GitHub mark. */
  icon?: string;
  stars?: string;
  weeklyDownloads?: string;
}

const pill =
  "inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium text-brand-navy";

function OpenSourceCard({ project }: { project: OpenSourceProject }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={`open-source-${project.uuid}`}
      className="group flex h-full flex-col rounded-2xl border border-brand-navy/10 bg-white p-6 text-brand-navy transition-[box-shadow,border-color] duration-300 hover:border-brand-amber hover:shadow-xl"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        {project.icon ? (
          <span className="flex size-14 items-center justify-center rounded-xl border border-brand-navy/10 bg-white p-2">
            <Image
              src={project.icon}
              alt=""
              width={48}
              height={48}
              className="size-full object-contain"
            />
          </span>
        ) : (
          <span className="flex size-14 items-center justify-center rounded-xl bg-brand-navy text-brand-beige">
            <SiGithub size={28} aria-hidden />
          </span>
        )}
        {project.stars && (
          <span className={`${pill} bg-brand-amber/20`}>
            <HiStar className="text-brand-amber" size={16} aria-hidden />
            {project.stars}
            <span className="sr-only">GitHub stars</span>
          </span>
        )}
        {project.weeklyDownloads && (
          <span className={`${pill} bg-brand-steel/10`}>
            <HiDownload className="text-brand-steel" size={16} aria-hidden />
            {project.weeklyDownloads} weekly
            <span className="sr-only">npm downloads</span>
          </span>
        )}
      </div>

      <h3 className="mb-2 text-xl font-bold underline-offset-4 group-hover:underline">
        {project.name}
      </h3>
      <p className="mb-5 flex-1 leading-relaxed">{project.description}</p>
      <p className="flex items-center justify-between border-t border-brand-navy/10 pt-4 text-sm font-medium">
        {project.role}
        <HiExternalLink
          className="text-brand-steel-dark"
          size={18}
          aria-hidden
        />
      </p>
    </a>
  );
}

/** Projects Hitesh contributes to and packages he maintains, one card each. */
export default function OpenSourceCards() {
  const projects: OpenSourceProject[] = openSourceData;

  return (
    <>
      <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {projects.map((project) => (
          <li key={project.uuid}>
            <OpenSourceCard project={project} />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-brand-navy">
        More on my{" "}
        <a
          href={profileData.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium underline decoration-brand-steel underline-offset-4 hover:decoration-brand-navy"
          data-testid="open-source-github-profile-link"
        >
          GitHub profile
        </a>
        .
      </p>
    </>
  );
}
