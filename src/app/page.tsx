import type { Metadata } from "next";
import Achievements from "@/components/sections/Achievements";
import Experience from "@/components/sections/Experience";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Hero from "@/components/sections/Hero";
import OpenSource from "@/components/sections/OpenSource";
import Recommendations from "@/components/sections/Recommendations";
import Skills from "@/components/sections/Skills";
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
        <Experience />
        <FeaturedProjects />
        <OpenSource />
        <Skills />
        <Recommendations />
        <Achievements />
      </main>
    </>
  );
}
