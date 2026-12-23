import type { Metadata } from "next";
import ProjectsClient from "@/components/pages/ProjectsClient";
import JsonLd from "@/components/ui/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/structured-data";

const url = "https://hiteshshetty.com/projects";
const title = "Projects - Hitesh Shetty";
const description =
  "Projects by Hitesh Shetty: Visual Builder, a JSON rich text editor and an AI writing assistant at Contentstack, plus Virtual IG, Offline Detector and open-source work.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url,
    siteName: "Hitesh Shetty",
    title,
    description,
    images: [
      {
        url: "/images/og-image-projects.jpg",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-image-projects.jpg"],
    creator: "@hiteshshettydev",
    site: "@hiteshshettydev",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "https://hiteshshetty.com/" },
          { name: "Projects" },
        ])}
      />
      <ProjectsClient />
    </>
  );
}
