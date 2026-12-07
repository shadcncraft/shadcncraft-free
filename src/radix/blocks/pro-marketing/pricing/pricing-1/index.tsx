import {
  PricingCards,
  type PricingCardsProps,
} from "@/radix/blocks/pro-marketing/pricing/pricing-1/components/pricing-cards";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";

export interface Pricing1Props extends PricingCardsProps {
  tagline?: string;
  heading?: string;
  description?: string;
}

export function Pricing1({
  tagline = "Pricing",
  heading = "Simple Pricing, Smarter Work",
  description = "Acme Inc. has a plan designed to help you move faster.",
  ...cardsProps
}: Pricing1Props = {}) {
  return (
    <section className="overflow-x-clip py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-5) lg:px-(--sc-space-8)">
        {/* Section Heading */}
        <SectionHeading>
          <SectionHeadingTagline>{tagline}</SectionHeadingTagline>
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
          <SectionHeadingBody>{description}</SectionHeadingBody>
        </SectionHeading>

        {/* Pricing Cards */}
        <PricingCards {...cardsProps} />
      </div>
    </section>
  );
}
