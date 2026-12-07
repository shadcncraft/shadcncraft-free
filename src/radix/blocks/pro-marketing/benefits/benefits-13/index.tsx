import type { ReactNode } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/radix/ui/avatar";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Benefits13Benefit = {
  /** The one object shown in the card's panel. Defaults to a built-in example, by position. */
  visual?: ReactNode;
  title: string;
  description?: string;
  /** Makes the whole card a link. */
  href?: string;
};

export type Benefits13Props = {
  /** Section id for in-page links. */
  anchor?: string;
  tagline?: string;
  heading?: string;
  description?: string;
  benefits?: Benefits13Benefit[];
};

export function Benefits13({
  anchor,
  tagline = "Benefits",
  heading = "Why choose Acme Inc.",
  description = "Discover the key advantages that make Acme Inc. the right choice for your team.",
  benefits = DEFAULT_BENEFITS,
}: Benefits13Props) {
  return (
    <section id={anchor} className="py-(--sc-space-12) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-10) px-(--sc-space-5) lg:gap-(--sc-space-12) lg:px-(--sc-space-8)">
        {/* Section Heading */}
        <SectionHeading alignment="center" size="sm" className="w-full max-w-2xl">
          {tagline && <SectionHeadingTagline>{tagline}</SectionHeadingTagline>}
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
          {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
        </SectionHeading>

        {/* Benefits Grid - each card leads with one object; a card with a link is clickable as a whole */}
        <div className="grid gap-(--sc-space-4) md:grid-cols-2 lg:grid-cols-3 lg:gap-(--sc-space-5)">
          {benefits.map((benefit, index) => {
            const Fallback = FALLBACK_VISUALS[index % FALLBACK_VISUALS.length];

            return (
              <div
                key={index}
                className="group/benefit relative flex flex-col rounded-(--sc-radius-card) border bg-card p-(--sc-space-2) transition-colors has-[a]:hover:bg-muted/50"
              >
                <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-(--sc-radius-inner) bg-muted px-(--sc-space-6)">
                  {benefit.visual ?? <Fallback />}
                  {benefit.href && (
                    <IconPlaceholder
                      lucide="ArrowUpRight"
                      tabler="IconArrowUpRight"
                      hugeicons="ArrowUpRight01Icon"
                      phosphor="ArrowUpRightIcon"
                      remixicon="RiArrowRightUpLine"
                      aria-hidden
                      className="absolute end-(--sc-space-3) top-(--sc-space-3) size-4 text-muted-foreground transition group-hover/benefit:-translate-y-0.5 group-hover/benefit:text-foreground motion-reduce:transition-none ltr:group-hover/benefit:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/benefit:-translate-x-0.5"
                    />
                  )}
                </div>

                <div className="flex flex-col gap-(--sc-space-1) px-(--sc-space-3) pt-(--sc-space-4) pb-(--sc-space-3)">
                  <h3 className="cn-font-heading cn-sc-text-base font-medium">
                    {benefit.href ? (
                      <a
                        href={benefit.href}
                        className="outline-none after:absolute after:inset-0 after:rounded-(--sc-radius-card) focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                      >
                        {benefit.title}
                      </a>
                    ) : (
                      benefit.title
                    )}
                  </h3>
                  {benefit.description && (
                    <p className="cn-sc-text-sm text-pretty text-muted-foreground">
                      {benefit.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const person = (id: number) =>
  `https://assets.shadcncraft.com/images/registry/person-${id}.webp`;

const logo = (name: string) =>
  `https://assets.shadcncraft.com/registry/logos/${name}.svg`;

// The top task of the day, with the next two tucked behind it.
function PriorityVisual() {
  return (
    <div aria-hidden className="relative w-full max-w-56">
      <div className="absolute inset-x-6 -top-4 h-full rounded-(--sc-radius-inner) border bg-card opacity-50" />
      <div className="absolute inset-x-3 -top-2 h-full rounded-(--sc-radius-inner) border bg-card opacity-80" />
      <div className="relative flex items-center gap-(--sc-space-3) rounded-(--sc-radius-inner) border bg-card p-(--sc-space-3) shadow-xs">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary cn-sc-text-xs font-medium text-primary-foreground tabular-nums">
          1
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-(--sc-space-1_5)">
          <span className="truncate cn-sc-text-sm font-medium">Ship onboarding</span>
          <div className="h-1 overflow-hidden rounded-(--sc-radius) bg-muted">
            <div className="h-full w-4/5 rounded-(--sc-radius) bg-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Three tools the team already uses, joined on one line.
function IntegrationVisual() {
  return (
    <div aria-hidden className="relative flex items-center gap-(--sc-space-5)">
      <div className="absolute inset-x-4 top-1/2 border-t border-dashed border-foreground/25" />
      {/* Brand marks are drawn for a white tile, so this surface stays white in both themes. */}
      {["slack", "notion", "figma"].map((name) => (
        <span
          key={name}
          className="relative flex size-12 items-center justify-center rounded-(--sc-radius-inner) border bg-white shadow-xs"
        >
          <img src={logo(name)} alt="" className="size-6" />
        </span>
      ))}
    </div>
  );
}

// Two options, with the stronger one picked.
function DecisionVisual() {
  return (
    <div aria-hidden className="flex w-full max-w-56 flex-col gap-(--sc-space-2)">
      <div className="flex items-center gap-(--sc-space-2_5) rounded-(--sc-radius-inner) border border-primary bg-card px-(--sc-space-3) py-(--sc-space-2_5) shadow-xs">
        <IconPlaceholder
          lucide="CircleCheck"
          tabler="IconCircleCheck"
          hugeicons="CheckmarkCircle02Icon"
          phosphor="CheckCircleIcon"
          remixicon="RiCheckboxCircleLine"
          className="size-4 shrink-0 text-primary"
        />
        <span className="flex-1 truncate cn-sc-text-sm font-medium">Shorter signup</span>
        <span dir="ltr" className="cn-sc-text-xs text-muted-foreground tabular-nums">
          +18%
        </span>
      </div>
      <div className="flex items-center gap-(--sc-space-2_5) rounded-(--sc-radius-inner) border bg-card/60 px-(--sc-space-3) py-(--sc-space-2_5)">
        <span className="size-4 shrink-0 rounded-full border border-foreground/25" />
        <span className="flex-1 truncate cn-sc-text-sm text-muted-foreground">
          Guided setup
        </span>
        <span dir="ltr" className="cn-sc-text-xs text-muted-foreground tabular-nums">
          +11%
        </span>
      </div>
    </div>
  );
}

// Weekly signups, as a share of the best week.
const WEEKS = [34, 46, 40, 58, 52, 74, 100];

function AnalyticsVisual() {
  return (
    <div aria-hidden className="flex w-full max-w-56 items-end gap-(--sc-space-4)">
      <div className="flex flex-col">
        <span
          dir="ltr"
          className="cn-font-heading cn-sc-text-3xl font-medium tracking-tight tabular-nums"
        >
          +24%
        </span>
        <span className="cn-sc-text-xs text-muted-foreground">Signups</span>
      </div>
      <ul dir="ltr" className="flex h-16 flex-1 items-end gap-(--sc-space-1)">
        {WEEKS.map((share, index) => (
          <li
            key={index}
            className="flex-1 rounded-(--sc-radius) bg-chart-1 opacity-40 last:opacity-100"
            style={{ height: `${share}%` }}
          />
        ))}
      </ul>
    </div>
  );
}

// One piece of work moving through its stages without a handover.
const STAGES = [
  { label: "Brief", done: true },
  { label: "Build", done: true },
  { label: "Review", done: false },
];

function WorkflowVisual() {
  return (
    <ol aria-hidden className="flex w-full max-w-56 items-start">
      {STAGES.map((stage, index) => (
        <li
          key={stage.label}
          className="group/stage relative flex flex-1 flex-col items-center gap-(--sc-space-2)"
        >
          {index > 0 && (
            <span
              data-done={STAGES[index - 1].done && stage.done}
              className="absolute end-1/2 top-3.5 h-px w-full bg-foreground/20 data-[done=true]:bg-primary"
            />
          )}
          <span
            data-done={stage.done}
            className="relative flex size-7 items-center justify-center rounded-full border bg-card text-muted-foreground data-[done=true]:border-primary data-[done=true]:bg-primary data-[done=true]:text-primary-foreground"
          >
            {stage.done ? (
              <IconPlaceholder
                lucide="Check"
                tabler="IconCheck"
                hugeicons="Tick02Icon"
                phosphor="CheckIcon"
                remixicon="RiCheckLine"
                className="size-3.5"
              />
            ) : (
              <span className="size-1.5 rounded-full bg-current" />
            )}
          </span>
          <span
            data-done={stage.done}
            className="cn-sc-text-xs text-muted-foreground data-[done=true]:text-foreground"
          >
            {stage.label}
          </span>
        </li>
      ))}
    </ol>
  );
}

const TEAM = [
  { name: "Ruth Wong", avatar: 4 },
  { name: "James Carter", avatar: 2 },
  { name: "Priya Shah", avatar: 7 },
  { name: "Leo Martin", avatar: 5 },
];

// The people working from the same plan.
function TeamVisual() {
  return (
    <div aria-hidden className="flex items-center -space-x-3 rtl:space-x-reverse">
      {TEAM.map((member) => (
        <Avatar key={member.name} className="size-12 ring-3 ring-muted">
          <AvatarImage src={person(member.avatar)} alt="" />
          <AvatarFallback>
            {member.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
      ))}
      <span className="relative flex size-12 items-center justify-center rounded-full bg-card cn-sc-text-sm font-medium tabular-nums ring-3 ring-muted">
        <span dir="ltr">+8</span>
      </span>
    </div>
  );
}

// One built-in object per benefit, in order. Callers that pass their own
// benefits have no way to pass a ReactNode from a catalog, so their cards take
// these examples in order as a fallback.
const FALLBACK_VISUALS = [
  PriorityVisual,
  IntegrationVisual,
  DecisionVisual,
  AnalyticsVisual,
  WorkflowVisual,
  TeamVisual,
];

const DEFAULT_BENEFITS: Benefits13Benefit[] = [
  {
    visual: <PriorityVisual />,
    title: "Intelligent prioritization",
    description: "Know what to work on next with AI that understands your goals.",
    href: "#",
  },
  {
    visual: <IntegrationVisual />,
    title: "Effortless integration",
    description:
      "Connects with the tools your team already uses, with nothing new to learn.",
    href: "#",
  },
  {
    visual: <DecisionVisual />,
    title: "Clear decision support",
    description: "Insights and context arrive with every decision your team makes.",
    href: "#",
  },
  {
    visual: <AnalyticsVisual />,
    title: "Smarter analytics",
    description: "Turn data into clear next steps you can act on with confidence.",
    href: "#",
  },
  {
    visual: <WorkflowVisual />,
    title: "Seamless workflow",
    description: "Stay in the zone without switching between apps and tools.",
    href: "#",
  },
  {
    visual: <TeamVisual />,
    title: "Team alignment",
    description: "One source of truth for every project and decision.",
    href: "#",
  },
];
