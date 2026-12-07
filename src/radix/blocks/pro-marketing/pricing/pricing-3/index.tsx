import {
  PricingCard1,
  pricingCardIcons,
  type PricingCardIcon,
} from "@/radix/components/pro-marketing/pricing-card/pricing-card-1";
import { Badge } from "@/radix/ui/badge";
import { Button } from "@/radix/ui/button";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";

export type Pricing3Plan = {
  /** Stable id passed to onPlanAction's host action (selectedPlan). */
  id: string;
  title: string;
  description?: string;
  icon?: PricingCardIcon;
  /** Display price, such as "$29" or "Custom". */
  amount: string;
  /** Defaults to "Per month". */
  billingPeriod?: string;
  features?: string[];
  /** Button label; defaults to "Get started". */
  ctaLabel?: string;
  mostPopular?: boolean;
  /** Badge text; defaults to "Most Popular" on the most popular plan. */
  badge?: string;
};

export type Pricing3Props = {
  /** Section id for in-page links. */
  anchor?: string;
  tagline?: string;
  heading?: string;
  description?: string;
  plan?: Pricing3Plan;
  /** Line under each price; omit for "Plus local taxes", "" hides it. */
  taxNote?: string;
  onPlanAction?: (plan: Pricing3Plan, index: number) => void;
  planActionsDisabled?: boolean;
};

export function Pricing3({
  anchor,
  tagline = "Pricing",
  heading = "Simple Pricing, Smarter Work",
  description = "Acme Inc. has a plan designed to help you move faster.",
  plan = defaultPlan,
  taxNote,
  onPlanAction,
  planActionsDisabled,
}: Pricing3Props = {}) {
  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-5) lg:px-(--sc-space-8)">
        {/* Section Heading */}
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          {tagline && <SectionHeadingTagline>{tagline}</SectionHeadingTagline>}
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
          {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
        </SectionHeading>

        <PricingCard1
          key={plan.id}
          className="mx-auto w-full"
          mostPopular={plan.mostPopular}
          badge={plan.badge ? <Badge>{plan.badge}</Badge> : undefined}
          icon={plan.icon && pricingCardIcons[plan.icon]}
          title={plan.title}
          description={plan.description}
          amount={plan.amount}
          billingPeriod={plan.billingPeriod ?? "Per month"}
          features={plan.features?.map((feature) => ({ text: feature }))}
          taxNote={taxNote}
          button={
            <Button
              size="lg"
              disabled={planActionsDisabled}
              onClick={onPlanAction && (() => onPlanAction(plan, 0))}
            >
              {plan.ctaLabel ?? "Get started"}
            </Button>
          }
        />
      </div>
    </section>
  );
}

const defaultPlan: Pricing3Plan = {
  id: "starter",
  icon: "star",
  title: "Starter",
  description: "For individuals who want AI assistance in their daily workflow.",
  amount: "$10",
  features: [
    "Unlimited projects",
    "AI-powered insights",
    "Real-time collaboration",
    "Seamless integrations",
    "Priority support",
  ],
};
