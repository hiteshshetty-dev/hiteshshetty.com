interface ProjectTagProps {
  type: string;
  company?: string;
  projectUuid?: string;
}

/** Who the project belongs to: an employer, or Hitesh himself. */
export default function ProjectTag({
  type,
  company,
  projectUuid,
}: ProjectTagProps) {
  return (
    <p
      data-testid={projectUuid ? `project-owner-${projectUuid}` : undefined}
      className="text-sm text-brand-steel-dark"
    >
      {type === "personal" ? "My own project" : `At ${company}`}
    </p>
  );
}
