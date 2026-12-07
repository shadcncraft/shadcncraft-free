"use client";

import { Button } from "@/radix/ui/button";

export const upgradePlans = [
  {
    name: "Starter",
    group: "Personal plans",
    price: 11,
    credits: "30,000",
    duration: "30 mins",
  },
  {
    name: "Creator",
    group: "Personal plans",
    price: 22,
    credits: "121,000",
    duration: "2 hours",
  },
  {
    name: "Pro",
    group: "Personal plans",
    price: 44,
    credits: "250,000",
    duration: "4 hours",
  },
  {
    name: "Scale",
    group: "Business plans",
    price: 88,
    credits: "500,000",
    duration: "8 hours",
  },
  {
    name: "Business",
    group: "Business plans",
    price: 176,
    credits: "1,000,000",
    duration: "16 hours",
  },
  {
    name: "Enterprise",
    group: "Business plans",
    price: null,
    credits: "Custom",
    duration: "Custom",
  },
] as const;

// Illustrative plan data. Replace with your application's product catalogue.
export function PlanNavigation({
  selectedPlan,
  onSelect,
  plans = upgradePlans,
}: {
  selectedPlan: string;
  onSelect: (name: string) => void;
  /** Plans to list, grouped by their group in first-seen order. */
  plans?: readonly { name: string; group: string }[];
}) {
  const groups = [...new Set(plans.map((plan) => plan.group))];
  return (
    <div
      role="group"
      aria-label="Upgrade plans"
      className="flex w-full flex-col gap-(--sc-space-4)"
    >
      {groups.map((group) => (
        <fieldset key={group} className="flex min-w-0 flex-col gap-(--sc-space-1)">
          <legend className="mb-(--sc-space-2) px-(--sc-space-3) cn-sc-text-sm text-muted-foreground">
            {group}
          </legend>
          {plans
            .filter((plan) => plan.group === group)
            .map((plan) => (
              <Button
                key={plan.name}
                variant={selectedPlan === plan.name ? "secondary" : "ghost"}
                aria-pressed={selectedPlan === plan.name}
                className="w-full justify-start"
                onClick={() => onSelect(plan.name)}
              >
                {plan.name}
              </Button>
            ))}
        </fieldset>
      ))}
    </div>
  );
}
