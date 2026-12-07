import {
  PricingCards,
  type PricingCardsProps,
} from "@/radix/blocks/pro-marketing/pricing/pricing-2/components/pricing-cards";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";

export type { Pricing2Plan } from "@/radix/blocks/pro-marketing/pricing/pricing-2/components/pricing-cards";

export type Pricing2Props = PricingCardsProps & {
  /** Section id for in-page links. */
  anchor?: string;
  tagline?: string;
  heading?: string;
  description?: string;
};

export function Pricing2({
  anchor,
  tagline = "Pricing",
  heading = "Simple Pricing, Smarter Work",
  description = "Acme Inc. has a plan designed to help you move faster.",
  ...cardsProps
}: Pricing2Props = {}) {
  return (
    <section
      id={anchor}
      className="overflow-x-clip py-(--sc-space-6) lg:py-(--sc-space-20)"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-5) lg:px-(--sc-space-8)">
        {/* Section Heading */}
        <SectionHeading className="w-full max-w-3xl md:mx-auto md:items-center md:text-center">
          {tagline && <SectionHeadingTagline>{tagline}</SectionHeadingTagline>}
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
          {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
        </SectionHeading>

        {/* Pricing Cards */}
        <PricingCards {...cardsProps} />
      </div>
    </section>
  );
}
