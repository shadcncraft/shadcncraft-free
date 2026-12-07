"use client";

import {
  PricingCard1,
  pricingCardIcons,
  type PricingCardIcon,
} from "@/radix/components/pro-marketing/pricing-card/pricing-card-1";
import { useCarousel } from "@/radix/hooks/use-carousel";
import { Badge } from "@/radix/ui/badge";
import { Button } from "@/radix/ui/button";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Pricing2Plan = {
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

export type PricingCardsProps = {
  plans?: Pricing2Plan[];
  /** Line under each price; omit for "Plus local taxes", "" hides it. */
  taxNote?: string;
  onPlanAction?: (plan: Pricing2Plan, index: number) => void;
  planActionsDisabled?: boolean;
};

export function PricingCards({
  plans = pricingTiersData,
  taxNote,
  onPlanAction,
  planActionsDisabled,
}: PricingCardsProps = {}) {
  const { canScrollPrev, canScrollNext, scrollPrev, scrollNext, carouselRef } =
    useCarousel({
      count: plans.length,
      opts: {
        slidesToScroll: "auto",
        breakpoints: {
          "(min-width: 768px)": {
            active: false,
          },
        },
      },
    });
  return (
    <div className="flex flex-col gap-(--sc-space-5)">
      {/* Carousel Buttons */}
      <div className="flex items-center gap-(--sc-space-3) md:hidden">
        <Button
          size="icon-lg"
          variant="outline"
          aria-label="Scroll left"
          onClick={scrollPrev}
          disabled={!canScrollPrev}
        >
          <IconPlaceholder
            lucide="ArrowLeft"
            className="rtl:-scale-x-100"
            tabler="IconArrowLeft"
            hugeicons="ArrowLeft01Icon"
            phosphor="ArrowLeftIcon"
            remixicon="RiArrowLeftLine"
          />
        </Button>
        <Button
          size="icon-lg"
          variant="outline"
          aria-label="Scroll right"
          onClick={scrollNext}
          disabled={!canScrollNext}
        >
          <IconPlaceholder
            lucide="ArrowRight"
            className="rtl:-scale-x-100"
            tabler="IconArrowRight"
            hugeicons="ArrowRight01Icon"
            phosphor="ArrowRightIcon"
            remixicon="RiArrowRightLine"
          />
        </Button>
      </div>

      {/* Carousel with Pricing Cards */}
      <div ref={carouselRef}>
        <div className="flex gap-(--sc-space-6) md:justify-center md:gap-(--sc-space-4)">
          {plans.map((plan, index) => (
            <PricingCard1
              key={plan.id}
              className="min-w-72.5 sm:min-w-sm md:min-w-auto"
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
                  onClick={onPlanAction && (() => onPlanAction(plan, index))}
                >
                  {plan.ctaLabel ?? "Get started"}
                </Button>
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const pricingTiersData: Pricing2Plan[] = [
  {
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
  },
  {
    id: "pro",
    icon: "users",
    title: "Pro",
    description: "For individuals who want AI assistance in their daily workflow.",
    amount: "$20",
    features: [
      "Everything in Starter",
      "Advanced analytics & reporting",
      "Role-based access",
      "Custom project templates",
      "Dedicated onboarding support",
    ],
  },
];
