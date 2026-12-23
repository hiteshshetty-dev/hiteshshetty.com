import Image from "next/image";

interface ProjectPreviewProps {
  previews?: string[];
  title: string;
  className?: string;
}

export default function ProjectPreview({
  previews,
  title,
  className = "",
}: ProjectPreviewProps) {
  if (!previews || previews.length === 0) return null;

  return (
    <div className={`relative h-48 bg-brand-navy/5 ${className}`}>
      <Image
        src={previews[0]}
        alt={`Screenshot of ${title}`}
        fill
        className="object-cover object-top"
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        data-project-title={title}
      />
    </div>
  );
}
