import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import { GrTest } from "react-icons/gr";
import { HiChip } from "react-icons/hi";
import {
  SiAnthropic,
  SiClaude,
  SiCss,
  SiDocker,
  SiExpress,
  SiGithub,
  SiGithubactions,
  SiGocd,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiKubernetes,
  SiModelcontextprotocol,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiTestinglibrary,
  SiTypescript,
  SiVitest,
} from "react-icons/si";
import SectionHeader from "@/components/ui/SectionHeader";
import skillsData from "@/data/skills.json";

const iconMap: Record<string, IconType> = {
  react: SiReact,
  typescript: SiTypescript,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: SiCss,
  nextjs: SiNextdotjs,
  redux: SiRedux,
  "react-query": SiReactquery,
  nodejs: SiNodedotjs,
  express: SiExpress,
  nestjs: SiNestjs,
  graphql: SiGraphql,
  mongodb: SiMongodb,
  redis: SiRedis,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  aws: FaAws,
  github: SiGithub,
  "github-actions": SiGithubactions,
  gocd: SiGocd,
  playwright: GrTest,
  vitest: SiVitest,
  jest: SiJest,
  "react-testing-library": SiTestinglibrary,
  claude: SiClaude,
  anthropic: SiAnthropic,
  mcp: SiModelcontextprotocol,
  "ai-agents": HiChip,
};

interface SkillCategory {
  name: string;
  skills: { name: string; icon: string }[];
  more?: string[];
}

const categories: SkillCategory[] = skillsData.categories;

export default function Skills() {
  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="bg-white py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Skills" />
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category) => (
            <div
              key={category.name}
              data-testid={`skills-${category.name.toLowerCase().replaceAll(" ", "-")}`}
              className="rounded-2xl border border-brand-navy/10 bg-brand-beige p-4 sm:p-6 md:last:odd:col-span-2"
            >
              <h3 className="mb-4 text-xl font-bold text-brand-navy">
                {category.name}
              </h3>
              <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-4">
                {category.skills.map((skill) => {
                  const Icon = iconMap[skill.icon];
                  return (
                    <li
                      key={skill.name}
                      className="flex flex-col items-center gap-2 rounded-xl bg-white px-1 py-4 text-center text-sm font-medium text-brand-navy"
                    >
                      {Icon && <Icon size={32} aria-hidden />}
                      {skill.name}
                    </li>
                  );
                })}
              </ul>
              {category.more && (
                <p className="mt-4 text-sm text-brand-navy">
                  Also {category.more.join(", ")}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
