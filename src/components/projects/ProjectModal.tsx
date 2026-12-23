import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import {
  HiChevronLeft,
  HiChevronRight,
  HiExternalLink,
  HiPlay,
  HiStop,
  HiX,
} from "react-icons/hi";
import { SiGithub } from "react-icons/si";
import type { Project } from "@/types/project";

interface ProjectModalProps {
  /** The dialog is open while a project is set. */
  project: Project | null;
  onClose: () => void;
}

const navButton =
  "absolute top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-brand-charcoal/80 hover:bg-brand-charcoal text-white transition-colors";

/**
 * Screenshots, then the screen recording. Recordings are multi-megabyte GIFs,
 * so that slide shows a still first frame until the visitor presses play.
 */
function ProjectGallery({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const { animation } = project;
  const slides = [
    ...(project.previews ?? []),
    ...(animation ? [animation.poster] : []),
  ];
  if (slides.length === 0) return null;

  const isAnimationSlide = Boolean(animation) && index === slides.length - 1;
  const src =
    animation && isAnimationSlide && isPlaying ? animation.url : slides[index];

  const goTo = (next: number) => {
    setIndex((next + slides.length) % slides.length);
    setIsPlaying(false);
  };

  return (
    <div className="mb-6">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-brand-navy/10 bg-brand-navy/5">
        <Image
          key={src}
          src={src}
          alt={
            isAnimationSlide
              ? `Screen recording of ${project.title}`
              : `Screenshot ${index + 1} of ${project.title}`
          }
          fill
          className="object-contain"
          sizes="(max-width: 896px) 100vw, 848px"
          loading="eager"
          data-project-title={project.title}
          data-image-index={index}
        />

        {/* One button for play and stop, so keyboard focus stays on it. */}
        {animation && isAnimationSlide && (
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            data-umami-event={
              isPlaying ? "Stop Project Recording" : "Play Project Recording"
            }
            data-umami-event-project-title={project.title}
            className={`absolute left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-brand-amber px-4 py-2 font-medium text-brand-charcoal shadow-lg transition-colors hover:bg-brand-beige ${
              isPlaying
                ? "bottom-3"
                : "top-1/2 -translate-y-1/2 sm:px-5 sm:py-3"
            }`}
          >
            {isPlaying ? (
              <>
                <HiStop size={22} aria-hidden />
                <span>
                  Stop<span className="max-sm:sr-only"> recording</span>
                </span>
              </>
            ) : (
              <>
                <HiPlay size={22} aria-hidden />
                <span>
                  Play <span className="max-sm:sr-only">recording </span>(
                  {Math.round(animation.sizeMb)} MB)
                </span>
              </>
            )}
          </button>
        )}

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              className={`${navButton} left-2`}
              aria-label="Previous image"
            >
              <HiChevronLeft size={24} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              className={`${navButton} right-2`}
              aria-label="Next image"
            >
              <HiChevronRight size={24} aria-hidden />
            </button>
          </>
        )}
      </div>

      {slides.length > 1 && (
        <div className="mt-2 flex items-center justify-center">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide}
              type="button"
              onClick={() => goTo(slideIndex)}
              className="group flex h-8 min-w-6 items-center justify-center px-1"
              aria-label={`Go to image ${slideIndex + 1}`}
              aria-current={slideIndex === index}
            >
              <span
                className={`h-2 rounded-full transition-all ${
                  slideIndex === index
                    ? "w-8 bg-brand-navy"
                    : "w-2 bg-brand-navy/40 group-hover:bg-brand-navy/70"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Native <dialog> opened with showModal(): the browser makes the page inert,
  // keeps focus inside, closes on Esc / back gesture, and returns focus to the
  // "View Details" button on close (Modern Web Guidance: dialog).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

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
            <HiX size={24} aria-hidden />
          </button>

          <div className="p-6 pt-4">
            <div className="mb-4">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  project.type === "professional"
                    ? "bg-brand-rust/10 text-brand-navy"
                    : "bg-brand-amber/20 text-brand-navy"
                }`}
              >
                {project.type === "professional" ? "Professional" : "Personal"}
              </span>
              {project.company && (
                <span className="ml-2 text-xs text-brand-steel-dark">
                  @ {project.company}
                </span>
              )}
            </div>

            <h2
              id={titleId}
              className="text-2xl md:text-3xl font-bold text-brand-navy font-sora mb-2"
            >
              {project.title}
            </h2>
            <p className="text-lg text-brand-steel-dark font-medium mb-4">
              {project.subtitle}
            </p>

            <p className="text-brand-navy leading-relaxed mb-6">
              {project.description}
            </p>

            <ProjectGallery key={project.uuid} project={project} />

            {project.highlights && (
              <dl className="mb-8 border-b border-brand-navy/15">
                {project.highlights.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="border-t border-brand-navy/15 py-3 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
                  >
                    <dt className="font-semibold text-brand-navy">
                      {highlight.title}
                    </dt>
                    <dd className="leading-relaxed text-brand-navy">
                      {highlight.text}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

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

            {project.links && (
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-brand-navy/10">
                {project.links.docs && (
                  <a
                    href={project.links.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg hover:bg-brand-navy/90 transition-colors"
                  >
                    <HiExternalLink size={18} aria-hidden />
                    <span>Product page</span>
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-brand-navy text-white rounded-lg hover:bg-brand-navy/90 transition-colors"
                  >
                    <SiGithub size={18} aria-hidden />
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
                    <HiExternalLink size={18} aria-hidden />
                    <span>Live Demo</span>
                  </a>
                )}
                {project.links.npm && (
                  <a
                    href={project.links.npm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-brand-navy/30 text-brand-navy rounded-lg hover:border-brand-navy transition-colors"
                  >
                    <HiExternalLink size={18} aria-hidden />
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
