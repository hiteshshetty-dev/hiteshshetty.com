import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import {
  HiChevronLeft,
  HiChevronRight,
  HiExternalLink,
  HiX,
} from "react-icons/hi";
import { SiGithub } from "react-icons/si";

interface Project {
  uuid: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  type: string;
  featured: boolean;
  company?: string;
  previews?: string[];
  links?: {
    github?: string;
    demo?: string;
    npm?: string;
  };
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  currentImageIndex: number;
  onPrevImage: () => void;
  onNextImage: () => void;
  onImageSelect: (index: number) => void;
  isImageLoading: boolean;
  onImageLoad: () => void;
}

export default function ProjectModal({
  project,
  isOpen,
  onClose,
  currentImageIndex,
  onPrevImage,
  onNextImage,
  onImageSelect,
  isImageLoading,
  onImageLoad,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Native <dialog> opened with showModal(): the browser makes the page inert,
  // keeps focus inside, closes on Esc / back gesture, and returns focus to the
  // "View Details" button on close (Modern Web Guidance: dialog).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && project && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen, project]);

  // Keep React state in sync however the dialog closes (Esc, outside click, button).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  // closedby="any" gives click-outside-to-close where supported (not Safari yet).
  // Fallback: close when both the press and the release land outside the dialog box.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="project-dialog m-auto bg-white rounded-2xl max-w-4xl w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="relative">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="sticky top-4 right-4 float-right z-10 w-10 h-10 flex items-center justify-center rounded-full bg-brand-charcoal/80 hover:bg-brand-charcoal text-white transition-colors"
            aria-label="Close modal"
          >
            <HiX size={24} />
          </button>

          <div className="p-6 pt-4">
            <div className="mb-4">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  project.type === "professional"
                    ? "bg-brand-rust/10 text-brand-rust"
                    : "bg-brand-amber/20 text-brand-navy"
                }`}
              >
                {project.type === "professional" ? "Professional" : "Personal"}
              </span>
              {project.company && (
                <span className="ml-2 text-xs text-brand-steel">
                  @ {project.company}
                </span>
              )}
            </div>

            <h1
              id={titleId}
              className="text-2xl md:text-3xl font-bold text-brand-navy font-sora mb-2"
            >
              {project.title}
            </h1>
            <p className="text-lg text-brand-steel font-medium mb-4">
              {project.subtitle}
            </p>

            {project.previews && project.previews.length > 0 && (
              <div className="relative w-full max-w-2xl mx-auto mb-6">
                <div className="relative flex items-center justify-center rounded-xl overflow-hidden bg-brand-navy/5 border border-brand-navy/10 min-h-[350px]">
                  {isImageLoading && (
                    <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-gradient-to-r from-brand-navy/5 via-brand-navy/10 to-brand-navy/5 animate-pulse [will-change:opacity]">
                      <div className="flex flex-col items-center gap-4">
                        <div className="relative">
                          <div className="w-10 h-10 border-3 border-brand-navy/20 rounded-full"></div>
                          <div className="absolute top-0 left-0 w-10 h-10 border-3 border-transparent border-t-brand-navy rounded-full animate-spin [will-change:transform]"></div>
                        </div>
                        <p className="text-brand-steel text-sm font-medium">
                          Loading preview...
                        </p>
                      </div>
                    </div>
                  )}

                  <div
                    className={`transition-all duration-500 ease-out [will-change:transform,opacity] ${
                      isImageLoading
                        ? "opacity-0 scale-95"
                        : "opacity-100 scale-100"
                    }`}
                  >
                    <Image
                      src={project.previews[currentImageIndex]}
                      alt={`Screenshot ${currentImageIndex + 1} of ${project.title} project showing ${project.description.substring(0, 100)}...`}
                      width={600}
                      height={350}
                      className="w-full h-auto"
                      sizes="(max-width: 768px) 100vw, 600px"
                      onLoad={onImageLoad}
                      priority={currentImageIndex === 0}
                      data-project-title={project.title}
                      data-image-index={currentImageIndex}
                    />
                  </div>

                  {project.previews.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={onPrevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-brand-charcoal/80 hover:bg-brand-charcoal text-white transition-colors"
                        aria-label="Previous image"
                      >
                        <HiChevronLeft size={24} />
                      </button>
                      <button
                        type="button"
                        onClick={onNextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-brand-charcoal/80 hover:bg-brand-charcoal text-white transition-colors"
                        aria-label="Next image"
                      >
                        <HiChevronRight size={24} />
                      </button>
                    </>
                  )}
                </div>

                {project.previews.length > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-4">
                    {project.previews.map((preview, index) => (
                      <button
                        key={preview}
                        type="button"
                        onClick={() => onImageSelect(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex
                            ? "bg-brand-navy w-8"
                            : "bg-brand-navy/30 hover:bg-brand-navy/50"
                        }`}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <p className="text-brand-navy/80 leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-brand-navy/5 text-brand-navy text-sm rounded-md font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.links?.github ||
              project.links?.demo ||
              project.links?.npm) && (
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-brand-navy/10">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg hover:bg-brand-navy/90 transition-colors"
                  >
                    <SiGithub size={18} />
                    <span>View Code</span>
                  </a>
                )}
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-brand-amber text-brand-charcoal rounded-lg hover:bg-brand-amber/90 transition-colors"
                  >
                    <HiExternalLink size={18} />
                    <span>Live Demo</span>
                  </a>
                )}
                {project.links.npm && (
                  <a
                    href={project.links.npm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-brand-rust text-white rounded-lg hover:bg-brand-rust/90 transition-colors"
                  >
                    <HiExternalLink size={18} />
                    <span>NPM Package</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
