import type { IconType } from "react-icons";
import { GiTrophy } from "react-icons/gi";
import { HiAcademicCap, HiLightningBolt, HiShieldCheck } from "react-icons/hi";
import SectionHeader from "@/components/ui/SectionHeader";
import achievementsData from "@/data/achievements.json";
import educationData from "@/data/education.json";

const badges: Record<string, { Icon: IconType; color: string }> = {
  project: {
    Icon: GiTrophy,
    color: "border-brand-steel/30 bg-brand-steel/10 text-brand-steel",
  },
  hackathon: {
    Icon: HiLightningBolt,
    color: "border-brand-amber/40 bg-brand-amber/10 text-brand-amber",
  },
  security: {
    Icon: HiShieldCheck,
    color: "border-brand-rust/30 bg-brand-rust/10 text-brand-rust",
  },
  education: {
    Icon: HiAcademicCap,
    color: "border-brand-navy/20 bg-brand-navy/10 text-brand-navy",
  },
};

interface AwardCardProps {
  testId: string;
  type: string;
  when: string;
  title: string;
  description: string;
}

function AwardCard({ testId, type, when, title, description }: AwardCardProps) {
  const { Icon, color } = badges[type];
  return (
    <li
      data-testid={testId}
      className="flex gap-4 rounded-2xl border border-brand-navy/10 bg-white p-5 text-brand-navy md:flex-col md:p-6"
    >
      <span
        className={`flex size-14 flex-none items-center justify-center rounded-xl border-2 ${color}`}
      >
        <Icon size={28} aria-hidden />
      </span>
      <div>
        <p className="mb-1 text-sm text-brand-steel-dark tabular-nums">
          {when}
        </p>
        <h3 className="mb-1 text-lg font-bold">{title}</h3>
        <p className="leading-relaxed">{description}</p>
      </div>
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
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {achievementsData.map((achievement) => (
            <AwardCard
              key={achievement.uuid}
              testId={`achievement-${achievement.uuid}`}
              type={achievement.type}
              when={achievement.year.replace("-", "–")}
              title={achievement.title}
              description={achievement.description}
            />
          ))}
          {educationData.map((education) => (
            <AwardCard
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
