"use client";

import { Button } from "@/radix/ui/button";
import { FeaturedIcon } from "@/radix/ui/pro-marketing/featured-icon";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Benefits5Feature = {
  icon?: React.ReactNode;
  title: string;
  description?: string;
};

export type Benefits5Props = {
  /** Section id for in-page links. */
  anchor?: string;
  tagline?: string;
  heading?: string;
  description?: string;
  features?: Benefits5Feature[];
  /** Label of the button under the heading; "" hides it. */
  primaryLabel?: string;
  /** Label of the outline button beside it; "" hides it. */
  secondaryLabel?: string;
  onPrimaryAction?: () => void;
  primaryDisabled?: boolean;
  onSecondaryAction?: () => void;
  secondaryDisabled?: boolean;
};

export function Benefits5({
  anchor,
  tagline = "Benefits",
  heading = "AI that works your way",
  description = "Acme Inc. eliminates the work and gives you a clear picture of what matters.",
  features = DEFAULT_FEATURES,
  primaryLabel = "Start free trial",
  secondaryLabel = "Book a demo",
  onPrimaryAction,
  primaryDisabled,
  onSecondaryAction,
  secondaryDisabled,
}: Benefits5Props) {
  return (
    <section id={anchor} className="py-(--sc-space-12) lg:py-(--sc-space-20)">
      <div className="mx-auto grid max-w-7xl gap-(--sc-space-10) px-(--sc-space-5) lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-(--sc-space-16) lg:px-(--sc-space-8)">
        {/* Section Heading and actions - beside the grid from lg, and stay in view while the grid scrolls */}
        <div className="flex max-w-md flex-col items-start gap-(--sc-space-6) self-start lg:sticky lg:top-(--sc-space-20)">
          <SectionHeading alignment="left" size="sm">
            {tagline && <SectionHeadingTagline>{tagline}</SectionHeadingTagline>}
            <SectionHeadingTitle>{heading}</SectionHeadingTitle>
            {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
          </SectionHeading>

          {(primaryLabel || secondaryLabel) && (
            <div className="flex flex-wrap items-center gap-(--sc-space-2)">
              {primaryLabel && (
                <Button
                  type="button"
                  onClick={onPrimaryAction}
                  disabled={primaryDisabled}
                >
                  {primaryLabel}
                </Button>
              )}
              {secondaryLabel && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onSecondaryAction}
                  disabled={secondaryDisabled}
                >
                  {secondaryLabel}
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Features - one panel split into cells by hairlines */}
        <ul className="grid gap-px overflow-hidden rounded-(--sc-radius-card) border bg-border sm:grid-cols-2">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex flex-col gap-(--sc-space-4) bg-background p-(--sc-space-6) lg:p-(--sc-space-8)"
            >
              {feature.icon && <FeaturedIcon size="md">{feature.icon}</FeaturedIcon>}
              <div className="flex flex-col gap-(--sc-space-1)">
                <h3 className="cn-font-heading cn-sc-text-base font-medium">
                  {feature.title}
                </h3>
                {feature.description && (
                  <p className="cn-sc-text-sm text-pretty text-muted-foreground">
                    {feature.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const DEFAULT_FEATURES: Benefits5Feature[] = [
  {
    icon: (
      <IconPlaceholder
        lucide="ArrowBigUpDash"
        tabler="IconArrowBigUpLine"
        hugeicons="ArrowUp03Icon"
        phosphor="ArrowFatLinesUpIcon"
        remixicon="RiArrowUpWideLine"
      />
    ),
    title: "Intelligent prioritization",
    description: "Know what to work on next with AI that understands your goals.",
  },
  {
    icon: (
      <IconPlaceholder
        lucide="IterationCcw"
        tabler="IconRepeat"
        hugeicons="RepeatIcon"
        phosphor="ArrowsCounterClockwiseIcon"
        remixicon="RiLoopLeftLine"
      />
    ),
    title: "Effortless integration",
    description:
      "Connects with the tools your team already uses, with nothing new to learn.",
  },
  {
    icon: (
      <IconPlaceholder
        lucide="Database"
        tabler="IconDatabase"
        hugeicons="DatabaseIcon"
        phosphor="DatabaseIcon"
        remixicon="RiDatabaseLine"
      />
    ),
    title: "Clear decision support",
    description: "Insights and context arrive with every decision your team makes.",
  },
  {
    icon: (
      <IconPlaceholder
        lucide="ChartSpline"
        tabler="IconVectorSpline"
        hugeicons="ChartLineData02Icon"
        phosphor="ChartLineIcon"
        remixicon="RiLineChartLine"
      />
    ),
    title: "Smarter analytics",
    description: "Turn data into clear next steps you can act on with confidence.",
  },
  {
    icon: (
      <IconPlaceholder
        lucide="Workflow"
        tabler="IconGitBranch"
        hugeicons="WorkflowCircle01Icon"
        phosphor="FlowArrowIcon"
        remixicon="RiGitBranchLine"
      />
    ),
    title: "Seamless workflow",
    description: "Stay in the zone without switching between apps and tools.",
  },
  {
    icon: (
      <IconPlaceholder
        lucide="Users"
        tabler="IconUsers"
        hugeicons="UserGroupIcon"
        phosphor="UsersIcon"
        remixicon="RiGroupLine"
      />
    ),
    title: "Team alignment",
    description: "One source of truth for every project and decision.",
  },
];
