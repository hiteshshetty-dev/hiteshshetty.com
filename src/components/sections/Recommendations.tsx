import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import recommendationsData from "@/data/recommendations.json";

type Recommendation = (typeof recommendationsData)[number];

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function Quote({
  recommendation,
  lead = false,
}: {
  recommendation: Recommendation;
  lead?: boolean;
}) {
  const { uuid } = recommendation;
  return (
    <figure data-testid={`recommendation-${uuid}`} className="text-brand-navy">
      <blockquote cite={recommendation.recommenderLinkedIn}>
        <p
          className={`font-semibold font-(family-name:--font-sora) ${
            lead
              ? "text-2xl leading-snug md:text-4xl md:leading-tight"
              : "text-xl leading-snug"
          }`}
        >
          “{recommendation.excerpt}”
        </p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        <Image
          src={recommendation.recommenderProfilePhoto}
          alt=""
          width={48}
          height={48}
          className="size-12 rounded-full object-cover"
        />
        <div>
          <a
            href={recommendation.recommenderLinkedIn}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${recommendation.recommenderName} on LinkedIn`}
            className="font-bold underline decoration-brand-steel/50 underline-offset-4 hover:decoration-brand-navy"
          >
            {recommendation.recommenderName}
          </a>
          <p className="text-sm text-brand-steel-dark">
            {recommendation.recommenderTitle},{" "}
            {recommendation.recommenderCompany}
          </p>
        </div>
      </figcaption>
      <p className="mt-3 text-sm">
        {recommendation.relationship},{" "}
        {monthYear.format(new Date(recommendation.date))}
      </p>
      <details className="group mt-3">
        <summary className="cursor-pointer text-sm font-medium text-brand-steel-dark underline underline-offset-4">
          Read it in full
        </summary>
        <p className="mt-4 max-w-prose whitespace-pre-line leading-relaxed">
          {recommendation.recommendationText}
        </p>
      </details>
    </figure>
  );
}

export default function Recommendations() {
  const [first, ...others] = recommendationsData;

  return (
    <section
      id="recommendations"
      data-testid="recommendations-section"
      className="bg-white py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="What teammates say"
          description="Recommendations from LinkedIn."
          descriptionTestId="recommendations-description"
        />
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-20">
          <Quote recommendation={first} lead />
          <div className="grid gap-10 md:max-lg:grid-cols-2 lg:content-start">
            {others.map((recommendation) => (
              <Quote
                key={recommendation.uuid}
                recommendation={recommendation}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
