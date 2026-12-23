import OpenSourceCards from "@/components/opensource/OpenSourceCards";
import SectionHeader from "@/components/ui/SectionHeader";

export default function OpenSource() {
  return (
    <section
      id="open-source"
      data-testid="open-source-section"
      className="bg-brand-beige py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Open source"
          description="I contribute to Meta’s StyleX and to Slate.js, and maintain two npm packages."
          descriptionTestId="open-source-description"
        />
        <OpenSourceCards />
      </div>
    </section>
  );
}
