import { FaLinkedin } from "react-icons/fa";
import { HiDocumentText, HiMail } from "react-icons/hi";
import profileData from "@/data/profile.json";

export default function Contact() {
  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="bg-brand-amber py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="mb-4 max-w-3xl text-3xl font-bold tracking-tight text-brand-navy md:text-5xl">
          Working on an editor, a slow pipeline or an AI workflow?
        </h2>
        <p className="mb-8 max-w-2xl text-lg text-brand-navy">
          Send me an email, or say hi on LinkedIn.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${profileData.email}`}
            data-umami-event="Contact Email"
            data-testid="contact-email-link"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-navy px-6 py-3 font-medium text-brand-beige transition-colors hover:bg-brand-charcoal"
          >
            <HiMail size={20} aria-hidden />
            Email me
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="Contact LinkedIn"
            className="inline-flex items-center gap-2 rounded-lg border border-brand-navy/40 px-6 py-3 font-medium text-brand-navy transition-colors hover:border-brand-navy"
          >
            <FaLinkedin size={20} aria-hidden />
            LinkedIn
          </a>
          <a
            href="/documents/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="Download Resume"
            className="inline-flex items-center gap-2 rounded-lg border border-brand-navy/40 px-6 py-3 font-medium text-brand-navy transition-colors hover:border-brand-navy"
          >
            <HiDocumentText size={20} aria-hidden />
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
