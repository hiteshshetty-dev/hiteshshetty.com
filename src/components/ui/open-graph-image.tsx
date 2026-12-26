import Image from "next/image";
import profileData from "@/data/profile.json";

export const OG_PAGES = {
  home: { file: "og-image.jpg", headline: profileData.headline },
  projects: {
    file: "og-image-projects.jpg",
    headline:
      "Projects: visual editors, an AI writing assistant and open source",
  },
  blogs: {
    file: "og-image-blogs.jpg",
    headline: "Blog: what broke, what I tried, and what fixed it",
  },
} as const;

/** 1200x630 share image for the home, projects and blogs pages. */
export default function OpenGraphImage({ headline }: { headline: string }) {
  return (
    <div
      className="flex h-[630px] w-[1200px] items-end overflow-hidden bg-brand-beige px-16"
      id="og-image-preview"
    >
      <div className="flex h-full flex-1 flex-col justify-center text-brand-navy">
        <p className="mb-6 text-3xl font-semibold font-(family-name:--font-sora)">
          {profileData.name}
          <span className="block font-medium text-brand-steel-dark">
            {profileData.title}
          </span>
        </p>
        <h1 className="mb-8 text-[3.4rem] font-bold leading-[1.1] tracking-tight">
          {headline}
        </h1>
        <p className="text-2xl">
          Leads a team of 5 at Contentstack
          <span className="mt-1 block font-semibold">hiteshshetty.com</span>
        </p>
      </div>
      <Image
        src="/images/profile-cutout-652.webp"
        alt=""
        width={652}
        height={594}
        className="-mr-12 w-[560px] shrink-0"
      />
    </div>
  );
}
