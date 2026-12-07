"use client";

import { PricingCard1 } from "@/radix/components/pro-marketing/pricing-card/pricing-card-1";
import { useCarousel } from "@/radix/hooks/use-carousel";
import { Button } from "@/radix/ui/button";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export interface Pricing1Plan {
  id: string;
  title: string;
  description: string;
  amount: string;
  billingPeriod: string;
  features: string[];
  ctaLabel: string;
}

export interface PricingCardsProps {
  plans?: Pricing1Plan[];
  onSelectPlan?: (planId: string) => void;
  selectionDisabled?: boolean;
}

export function PricingCards({
  plans = pricingTiersData,
  onSelectPlan,
  selectionDisabled = false,
}: PricingCardsProps = {}) {
  const { canScrollPrev, canScrollNext, scrollPrev, scrollNext, carouselRef } =
    useCarousel({
      count: plans.length,
      opts: {
        slidesToScroll: "auto",
        breakpoints: {
          "(min-width: 1024px)": {
            active: false,
          },
        },
      },
    });

  return (
    <div className="flex flex-col gap-(--sc-space-5)">
      {/* Carousel Buttons */}
      <div className="flex items-center gap-(--sc-space-3) lg:hidden">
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
        <div className="flex gap-(--sc-space-6) lg:gap-(--sc-space-4)">
          {plans.map((tier, index) => (
            <PricingCard1
              key={tier.id}
              className="min-w-72.5 sm:min-w-sm lg:min-w-auto"
              icon={planIcons[index % planIcons.length]}
              title={tier.title}
              description={tier.description}
              amount={tier.amount}
              billingPeriod={tier.billingPeriod}
              features={tier.features.map((feature) => ({ text: feature }))}
              button={
                <Button
                  type="button"
                  size="lg"
                  disabled={selectionDisabled}
                  onClick={() => onSelectPlan?.(tier.id)}
                >
                  {tier.ctaLabel}
                </Button>
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const planIcons = [
  <IconPlaceholder
    key="individual"
    lucide="Star"
    tabler="IconStar"
    hugeicons="StarIcon"
    phosphor="StarIcon"
    remixicon="RiStarLine"
  />,
  <IconPlaceholder
    key="team"
    lucide="Users"
    tabler="IconUsers"
    hugeicons="UserGroupIcon"
    phosphor="UsersIcon"
    remixicon="RiGroupLine"
  />,
  <IconPlaceholder
    key="organisation"
    lucide="Building"
    tabler="IconBuilding"
    hugeicons="Building01Icon"
    phosphor="BuildingIcon"
    remixicon="RiBuildingLine"
  />,
];

const pricingTiersData: Pricing1Plan[] = [
  {
    id: "starter",
    title: "Starter",
    description: "For individuals who want AI assistance in their daily workflow.",
    amount: "$10",
    billingPeriod: "Per month",
    ctaLabel: "Get started",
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
    title: "Pro",
    description: "For individuals who want AI assistance in their daily workflow.",
    amount: "$20",
    billingPeriod: "Per month",
    ctaLabel: "Get started",
    features: [
      "Everything in Starter",
      "Advanced analytics & reporting",
      "Role-based access",
      "Custom project templates",
      "Dedicated onboarding support",
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise",
    description: "For individuals who want AI assistance in their daily workflow.",
    amount: "$30",
    billingPeriod: "Per month",
    ctaLabel: "Get started",
    features: [
      "Everything in Pro",
      "Single sign-on (SSO)",
      "Custom integrations & API access",
      "SLA-backed uptime guarantee",
      "Dedicated success manager",
    ],
  },
];
