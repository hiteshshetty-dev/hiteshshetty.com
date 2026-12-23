import Image from "next/image";
import { HiChevronDown } from "react-icons/hi";
import Emphasis from "@/components/ui/Emphasis";
import SectionHeader from "@/components/ui/SectionHeader";
import experienceData from "@/data/experience.json";

function Achievements({ items }: { items: string[] }) {
  return (
    <ul className="max-w-3xl space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-brand-navy">
          <span
            aria-hidden
            className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-rust"
          />
          <span className="leading-relaxed">
            <Emphasis text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

const row = "md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8";

/** Current role in full; earlier roles show title and dates, and open on click. */
export default function Experience() {
  return (
    <section
      id="experience"
      data-testid="professional-experience-section"
      className="bg-white py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Experience"
          description="At Contentstack since 2020: from consultant to managing 5 engineers."
          descriptionTestId="experience-description"
        />

        {experienceData.map((company) => {
          const [current, ...earlier] = company.roles;
          return (
            <div key={company.uuid}>
              <div className="mb-6 flex items-center gap-4">
                <span className="flex size-14 flex-none items-center justify-center rounded-xl border border-brand-navy/10 p-2">
                  <Image
                    src={company.logo}
                    alt=""
                    width={48}
                    height={48}
                    className="size-full object-contain"
                  />
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-brand-navy">
                    {company.company}
                  </h3>
                  <p className="text-brand-steel-dark">{company.location}</p>
                </div>
              </div>

              <div
                data-testid={`role-${current.uuid}`}
                className={`border-t border-brand-navy/15 py-6 ${row}`}
              >
                <p className="mb-1 text-brand-steel-dark tabular-nums md:mb-0 md:pt-1">
                  {current.period}
                </p>
                <div>
                  <h4 className="mb-4 text-xl font-semibold text-brand-navy">
                    {current.title}
                  </h4>
                  <Achievements items={current.achievements} />
                </div>
              </div>

              {earlier.map((role) => (
                <details
                  key={role.uuid}
                  data-testid={`role-${role.uuid}`}
                  className="group border-t border-brand-navy/15 last:border-b"
                >
                  <summary
                    className={`relative cursor-pointer list-none py-4 pr-10 transition-colors hover:bg-brand-beige [&::-webkit-details-marker]:hidden ${row}`}
                  >
                    <span className="block text-brand-steel-dark tabular-nums md:pt-0.5">
                      {role.period}
                    </span>
                    <h4 className="text-lg font-semibold text-brand-navy">
                      {role.title}
                    </h4>
                    <HiChevronDown
                      size={22}
                      aria-hidden
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-brand-navy transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <div className={`pb-6 pt-1 ${row}`}>
                    <div className="md:col-start-2">
                      <Achievements items={role.achievements} />
                    </div>
                  </div>
                </details>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
