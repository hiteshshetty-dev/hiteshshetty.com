import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  description?: string;
  /** data-testid for the description paragraph. */
  descriptionTestId?: string;
  /** Optional link or button, shown to the right on wide screens. */
  action?: ReactNode;
  onDark?: boolean;
}

/** Heading block shared by the homepage sections and the projects page. */
export default function SectionHeader({
  title,
  description,
  descriptionTestId,
  action,
  onDark = false,
}: SectionHeaderProps) {
  const color = onDark ? "text-brand-beige" : "text-brand-navy";

  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
      <div className="max-w-2xl">
        <h2
          className={`text-3xl font-bold tracking-tight md:text-5xl ${color}`}
        >
          {title}
        </h2>
        {description && (
          <p
            data-testid={descriptionTestId}
            className={`mt-3 text-lg ${color}`}
          >
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
