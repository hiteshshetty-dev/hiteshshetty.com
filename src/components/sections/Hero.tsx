import { FaLinkedin } from "react-icons/fa";
import { HiDocumentText, HiMail } from "react-icons/hi";
import { SiGithub } from "react-icons/si";
import profileData from "@/data/profile.json";

/** From this width the photo is a portrait beside the text; below, an avatar. */
const WIDE = "(min-width: 1024px)";
const PORTRAIT = "/images/profile-portrait.webp";
const AVATAR = "/images/profile-avatar.webp";

const iconLink =
  "w-12 h-12 flex items-center justify-center rounded-full bg-brand-navy/10 hover:bg-brand-navy hover:text-brand-beige text-brand-navy transition-colors";

export default function Hero() {
  return (
    <section
      data-testid="hero-section"
      className="bg-brand-beige pt-8 pb-14 md:pt-16 md:pb-24"
    >
      <link
        rel="preload"
        as="image"
        href={PORTRAIT}
        media={WIDE}
        fetchPriority="high"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <header>
            <h1 className="mb-5 text-brand-navy">
              <span className="mb-6 flex min-h-18 flex-col justify-center pl-22 text-xl font-semibold md:text-2xl lg:mb-4 lg:block lg:min-h-0 lg:pl-0">
                {profileData.name}
                <span className="max-lg:sr-only">, </span>
                <span className="text-base font-medium text-brand-steel-dark md:text-2xl">
                  {profileData.title}
                </span>
              </span>
              <span className="block text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
                {profileData.headline}
              </span>
            </h1>

            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-brand-navy md:text-xl">
              {profileData.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-8 bg-brand-amber text-brand-charcoal font-medium rounded-lg hover:bg-brand-amber/90 transition-colors"
                data-umami-event="Hero Email"
                data-testid="hero-email-link"
              >
                <HiMail size={20} aria-hidden />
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
                <HiDocumentText size={20} aria-hidden />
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
            className="absolute left-0 top-0 size-18 overflow-hidden rounded-full bg-brand-navy/10 lg:static lg:aspect-[5/6] lg:h-auto lg:w-full lg:max-w-[400px] lg:justify-self-end lg:rounded-[200px_200px_1.5rem_1.5rem]"
          >
            <picture>
              <source media={WIDE} srcSet={PORTRAIT} width={500} height={600} />
              {/* Plain img: next/image can't switch crops by screen width. */}
              <img
                src={AVATAR}
                alt={`${profileData.name}, ${profileData.title}`}
                width={240}
                height={240}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
