import type { IconType } from "react-icons";
import { GiTrophy } from "react-icons/gi";
import { HiAcademicCap, HiLightningBolt, HiShieldCheck } from "react-icons/hi";
import SectionHeader from "@/components/ui/SectionHeader";
import achievementsData from "@/data/achievements.json";
import educationData from "@/data/education.json";

const icons: Record<string, IconType> = {
  project: GiTrophy,
  hackathon: HiLightningBolt,
  security: HiShieldCheck,
  education: HiAcademicCap,
};

interface AwardRowProps {
  testId: string;
  type: string;
  when: string;
  title: string;
  description: string;
}

function AwardRow({ testId, type, when, title, description }: AwardRowProps) {
  const Icon = icons[type];
  return (
    <li
      data-testid={testId}
      className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-4 border-t border-brand-navy/15 py-4 text-brand-navy last:border-b md:grid-cols-[1.5rem_11rem_minmax(0,1.1fr)_minmax(0,1fr)] md:gap-x-6 md:leading-7"
    >
      <Icon size={24} aria-hidden className="row-span-3 mt-0.5 md:row-span-1" />
      <p className="text-brand-steel-dark tabular-nums">{when}</p>
      <h3 className="text-lg font-semibold leading-7">{title}</h3>
      <p>{description}</p>
    </li>
  );
}

export default function Achievements() {
  return (
    <section
      id="achievements"
      data-testid="achievements-section"
      className="bg-brand-beige py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Awards and education"
          description="Company awards, a hackathon and a bug bounty."
          descriptionTestId="achievements-description"
        />
        <ul>
          {achievementsData.map((achievement) => (
            <AwardRow
              key={achievement.uuid}
              testId={`achievement-${achievement.uuid}`}
              type={achievement.type}
              when={achievement.year.replace("-", "–")}
              title={achievement.title}
              description={achievement.description}
            />
          ))}
          {educationData.map((education) => (
            <AwardRow
              key={education.uuid}
              testId={`education-${education.uuid}`}
              type="education"
              when={education.period}
              title={`${education.degree} in ${education.field}`}
              description={`${education.institution}, CGPA ${education.cgpa}/10`}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
