import type { Metadata } from "next";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Hero from "@/components/sections/Hero";
import Impact from "@/components/sections/Impact";
import OpenSource from "@/components/sections/OpenSource";
import Recommendations from "@/components/sections/Recommendations";
import Skills from "@/components/sections/Skills";
import Workflow from "@/components/sections/Workflow";
import Writing from "@/components/sections/Writing";
import JsonLd from "@/components/ui/JsonLd";
import { generateHomePageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://hiteshshetty.com",
    types: {
      "application/rss+xml": [
        { url: "/rss.xml", title: "Hitesh Shetty's Blog" },
      ],
    },
  },
};
export default function Home() {
  return (
    <>
      <JsonLd data={generateHomePageSchema()} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Impact />
        <Workflow />
        <FeaturedProjects />
        <Experience />
        <OpenSource />
        <Recommendations />
        <Writing />
        <Skills />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}
