import experienceData from "@/data/experience.json";
import profileData from "@/data/profile.json";

export function generatePersonSchema() {
  return {
    "@type": "Person",
    "@id": "https://hiteshshetty.com/#person",
    name: profileData.name,
    jobTitle: profileData.title,
    description: profileData.bio,
    url: "https://hiteshshetty.com",
    image: "https://hiteshshetty.com/images/profile.webp",
    sameAs: [
      profileData.linkedin,
      profileData.github,
      profileData.medium,
      profileData.codepen,
      profileData.leetcode,
      profileData.x,
    ].filter(Boolean),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    email: profileData.email,
    knowsAbout: [
      "React",
      "TypeScript",
      "Next.js",
      "Node.js",
      "NestJS",
      "MongoDB",
      "JavaScript",
      "Full Stack Development",
      "Frontend Development",
      "Backend Development",
      "Web Development",
      "Open Source",
      "Slate.js",
      "Stylex",
      "Visual Editing",
      "AI Integration",
      "Microservices",
      "Cloud Technologies",
      "AWS",
      "Docker",
      "Kubernetes",
      "Distributed Systems",
      "Engineering Management",
      "AI Agents",
      "Claude Code",
      "Model Context Protocol",
      "Micro-frontends",
      "Playwright",
      "Developer Productivity",
    ],
    alumniOf: {
      "@type": "Organization",
      name: "Vidyavardhini's College of Engineering and Technology",
    },
    worksFor: {
      "@type": "Organization",
      name: "Contentstack",
    },
    alternateName: ["hiteshshetty-dev", "hitesh.shetty2011"],
  };
}

export function generateWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": "https://hiteshshetty.com/#website",
    name: "Hitesh Shetty",
    alternateName: ["Hitesh Shetty Developer", "Hitesh Shetty Portfolio"],
    url: "https://hiteshshetty.com/",
    description: profileData.description,
    inLanguage: "en-US",
    publisher: {
      "@id": "https://hiteshshetty.com/#organization",
    },
  };
}

export function generateOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": "https://hiteshshetty.com/#organization",
    name: "Hitesh Shetty",
    url: "https://hiteshshetty.com",
    logo: {
      "@type": "ImageObject",
      url: "https://hiteshshetty.com/icons/logo-navy.svg",
      width: 1024,
      height: 1024,
    },
    founder: {
      "@id": "https://hiteshshetty.com/#person",
    },
  };
}

export function generateBreadcrumbSchema(
  breadcrumbs: Array<{ name: string; url?: string }>,
  { includeContext = true }: { includeContext?: boolean } = {},
) {
  return {
    ...(includeContext ? { "@context": "https://schema.org" } : {}),
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((breadcrumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: breadcrumb.name,
      ...(breadcrumb.url ? { item: breadcrumb.url } : {}),
    })),
  };
}

const MONTHS: Record<string, string> = {
  Jan: "01",
  Feb: "02",
  Mar: "03",
  Apr: "04",
  May: "05",
  Jun: "06",
  Jul: "07",
  Aug: "08",
  Sep: "09",
  Oct: "10",
  Nov: "11",
  Dec: "12",
};

/** "Feb 2024" or "July 2021" -> "2024-02" / "2021-07"; "Present" -> undefined. */
function toIsoMonth(value: string): string | undefined {
  const match = /^([A-Za-z]{3})[a-z]*\s+(\d{4})$/.exec(value.trim());
  if (!match) return undefined;
  const month = MONTHS[match[1]];
  return month ? `${match[2]}-${month}` : undefined;
}

/**
 * Job history as schema.org OrganizationRole entries (one per title), read
 * from experience.json, so search engines and AI crawlers get titles and
 * dates in a structured form. Only on the homepage, not in every post's
 * author block.
 */
export function generateWorkHistory() {
  return experienceData.flatMap((job) =>
    job.roles.map((role) => {
      const [start, end] = role.period.split(/\s*[–-]\s*/);
      const endDate = end ? toIsoMonth(end) : undefined;
      return {
        "@type": "OrganizationRole",
        roleName: role.title,
        startDate: toIsoMonth(start),
        ...(endDate ? { endDate } : {}),
        worksFor: {
          "@type": "Organization",
          name: job.company,
        },
      };
    }),
  );
}

export function generateHomePageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": "https://hiteshshetty.com/#profilepage",
        url: "https://hiteshshetty.com",
        name: `${profileData.name} - ${profileData.title}`,
        isPartOf: { "@id": "https://hiteshshetty.com/#website" },
        mainEntity: { "@id": "https://hiteshshetty.com/#person" },
      },
      {
        ...generatePersonSchema(),
        worksFor: generateWorkHistory(),
      },
      generateWebsiteSchema(),
      generateOrganizationSchema(),
    ],
  };
}
