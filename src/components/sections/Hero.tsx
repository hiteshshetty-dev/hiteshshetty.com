import { FaLinkedin } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import EditableHeadline from "@/components/hero/EditableHeadline";
import profileData from "@/data/profile.json";

const iconLink =
  "w-12 h-12 flex items-center justify-center rounded-full bg-brand-navy/10 hover:bg-brand-navy hover:text-brand-beige text-brand-navy transition-colors";

/** The photo has no background and stands on the bottom edge of the hero. */
export default function Hero() {
  return (
    <section
      data-testid="hero-section"
      className="overflow-hidden bg-brand-beige"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-6">
          <header className="pb-10 lg:py-16">
            <EditableHeadline
              text={profileData.headline}
              className="text-[2.3rem] font-bold leading-[1.04] tracking-tight sm:text-5xl xl:text-6xl"
            >
              <span className="flex h-36 flex-col justify-center pr-36 text-3xl font-bold leading-tight sm:h-60 sm:text-4xl lg:mb-6 lg:h-auto lg:pr-0">
                {profileData.name}
                <span className="sr-only">, </span>
                <span className="text-base font-medium text-brand-steel-dark sm:text-xl lg:text-2xl">
                  {profileData.title}
                </span>
              </span>
            </EditableHeadline>
            <p className="mb-6 mt-4 max-w-2xl sm:mb-8 sm:mt-5 text-lg leading-relaxed text-brand-navy md:text-xl">
              {profileData.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-8 bg-brand-amber text-brand-charcoal font-medium rounded-lg hover:bg-brand-amber/90 transition-colors"
                data-umami-event="Hero Email"
                data-testid="hero-email-link"
              >
                Email me
              </a>
              <a
                href="/documents/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-8 bg-brand-navy text-brand-beige font-medium rounded-lg hover:bg-brand-navy/90 transition-colors"
                data-umami-event="Download Resume"
                data-testid="hero-resume-link"
              >
                View resume
              </a>
              <div className="flex items-center gap-3">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={iconLink}
                  aria-label="GitHub"
                  data-testid="hero-github-link"
                >
                  <SiGithub size={24} aria-hidden />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={iconLink}
                  aria-label="LinkedIn"
                  data-testid="hero-linkedin-link"
                >
                  <FaLinkedin size={24} aria-hidden />
                </a>
              </div>
            </div>
          </header>
          <div
            data-testid="hero-profile-image"
            className="pointer-events-none absolute -right-2 top-0 flex h-36 w-37 items-end sm:h-60 sm:w-62 lg:pointer-events-auto lg:static lg:h-auto lg:w-auto lg:justify-end"
          >
            {/* biome-ignore lint/performance/noImgElement: next/image makes no srcset in a static export. */}
            <img
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 440px, 250px"
              srcSet="/images/profile-cutout-360.webp 360w, /images/profile-cutout-652.webp 652w"
              src="/images/profile-cutout-652.webp"
              alt={`${profileData.name}, ${profileData.title}`}
              width={652}
              height={594}
              fetchPriority="high"
              className="h-auto w-full max-w-none lg:-mr-8 lg:w-[440px] xl:w-[560px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
