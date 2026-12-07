"use client";

import * as React from "react";

import { Button } from "@/radix/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/radix/ui/empty";
import { Input } from "@/radix/ui/input";
import { Chip } from "@/radix/ui/pro-marketing/chip";
import {
  JobListing,
  JobListingAction,
  JobListingDescription,
  JobListingFooter,
  JobListingHeader,
  JobListingTitle,
} from "@/radix/ui/pro-marketing/job-listing";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { Separator } from "@/radix/ui/separator";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Careers1Job = {
  id: string;
  /** Team or department, shown with the other details under the role. */
  badge: string;
  title: string;
  description: string;
  location: string;
  /** Contract type: "Full-time", "Part-time", "Contract"… */
  employment: string;
  /** Salary band, shown verbatim ("100-120k"). */
  salary: string;
};

export type Careers1Props = {
  /** Section id for in-page links. */
  anchor?: string;
  heading?: string;
  description?: string;
  /** Open roles. Pass an empty array to show the "no open roles" state. */
  jobs?: Careers1Job[];
  /** Heading of the "no open roles" state. */
  emptyHeading?: string;
  emptyDescription?: string;
  /** Label of the email field in the "no open roles" state. */
  emptyEmailLabel?: string;
  /** Label of its button; "" hides the role alert form. */
  emptyActionLabel?: string;
  /** Label of each job's button. */
  jobActionLabel?: string;
  onJobSelect?: (job: Careers1Job, index: number) => void;
  jobActionsDisabled?: boolean;
  /** Label of the button under the list; "" hides it. */
  viewAllLabel?: string;
  onViewAll?: () => void;
  viewAllDisabled?: boolean;
};

const DEFAULT_VIEW_ALL = "All jobs";

export function Careers1({
  anchor,
  heading = "Careers at Acme Inc.",
  description = "We’re a team of curious thinkers and creators shaping how people work smarter with AI. If you’re passionate about technology, collaboration, and making an impact, we’d love to hear from you.",
  jobs = careersData,
  emptyHeading = "No open roles right now",
  emptyDescription = "Leave your email and we’ll tell you when one opens.",
  emptyEmailLabel = "Email address",
  emptyActionLabel = "Notify me",
  jobActionLabel = "View",
  onJobSelect,
  jobActionsDisabled,
  viewAllLabel = DEFAULT_VIEW_ALL,
  onViewAll,
  viewAllDisabled,
}: Careers1Props = {}) {
  const [alertEmail, setAlertEmail] = React.useState<string | null>(null);
  const confirmationRef = React.useRef<HTMLParagraphElement>(null);

  // The form is replaced by its confirmation, so move focus onto the new content.
  React.useEffect(() => {
    if (alertEmail) confirmationRef.current?.focus();
  }, [alertEmail]);

  return (
    <section id={anchor} className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto flex max-w-7xl flex-col gap-(--sc-space-16) px-(--sc-space-5) lg:px-(--sc-space-8)">
        {/* Section Heading */}
        <SectionHeading alignment="center" className="mx-auto w-full max-w-3xl">
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
          {description && <SectionHeadingBody>{description}</SectionHeadingBody>}
        </SectionHeading>

        {/* Job Listings */}
        {jobs.length === 0 ? (
          <Empty className="mx-auto w-full max-w-3xl rounded-(--sc-radius-card) border border-dashed p-(--sc-space-9) lg:p-(--sc-space-12)">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconPlaceholder
                  lucide="BriefcaseBusiness"
                  tabler="IconBriefcase"
                  hugeicons="Briefcase01Icon"
                  phosphor="BriefcaseIcon"
                  remixicon="RiBriefcaseLine"
                />
              </EmptyMedia>
              <EmptyTitle>{emptyHeading}</EmptyTitle>
              {emptyDescription && (
                <EmptyDescription>{emptyDescription}</EmptyDescription>
              )}
            </EmptyHeader>
            {alertEmail ? (
              <p
                ref={confirmationRef}
                role="status"
                tabIndex={-1}
                className="flex flex-wrap items-center justify-center gap-x-(--sc-space-1) cn-sc-text-sm text-pretty text-muted-foreground outline-none"
              >
                <IconPlaceholder
                  lucide="CircleCheck"
                  tabler="IconCircleCheck"
                  hugeicons="CheckmarkCircle02Icon"
                  phosphor="CheckCircleIcon"
                  remixicon="RiCheckboxCircleLine"
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="text-pretty">
                  We&rsquo;ll email{" "}
                  <span className="font-medium break-all text-foreground">
                    {alertEmail}
                  </span>{" "}
                  when a role opens.
                </span>
              </p>
            ) : (
              emptyActionLabel && (
                <EmptyContent>
                  <form
                    className="flex w-full flex-col gap-(--sc-space-2) sm:flex-row"
                    onSubmit={(event) => {
                      event.preventDefault();
                      const email = String(
                        new FormData(event.currentTarget).get("email") ?? ""
                      ).trim();
                      if (email) setAlertEmail(email);
                    }}
                  >
                    <Input
                      name="email"
                      type="email"
                      dir="ltr"
                      inputMode="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      required
                      aria-label={emptyEmailLabel}
                      placeholder="you@example.com"
                      className="rtl:text-end"
                    />
                    <Button type="submit">{emptyActionLabel}</Button>
                  </form>
                </EmptyContent>
              )
            )}
          </Empty>
        ) : (
          <div className="mx-auto w-full max-w-3xl">
            <div className="flex flex-col gap-(--sc-space-5) lg:gap-(--sc-space-9)">
              {jobs.map((career, index) => (
                <JobListing key={career.id}>
                  <JobListingHeader>
                    <JobListingAction>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={onJobSelect && (() => onJobSelect(career, index))}
                        disabled={jobActionsDisabled}
                      >
                        {jobActionLabel}{" "}
                        <IconPlaceholder
                          lucide="ArrowUpRightIcon"
                          className="rtl:-scale-x-100"
                          tabler="IconArrowUpRight"
                          hugeicons="ArrowUpRight01Icon"
                          phosphor="ArrowUpRightIcon"
                          remixicon="RiArrowRightUpLine"
                        />
                      </Button>
                    </JobListingAction>
                    <JobListingTitle>{career.title}</JobListingTitle>
                    <JobListingDescription>{career.description}</JobListingDescription>
                  </JobListingHeader>

                  <JobListingFooter>
                    <div className="flex flex-wrap items-center gap-x-(--sc-space-5) gap-y-(--sc-space-2)">
                      <Chip key="team" icon={teamIcon} label={career.badge} />
                      <Chip key="location" icon={locationIcon} label={career.location} />
                      <Chip
                        key="employment"
                        icon={employmentIcon}
                        label={career.employment}
                      />
                      <Chip key="salary" icon={salaryIcon} label={career.salary} />
                    </div>
                  </JobListingFooter>
                </JobListing>
              ))}

              {/* Visual Separator */}
              <Separator aria-hidden="true" role="presentation" />
            </div>

            <div className="pt-(--sc-space-9)">
              {viewAllLabel && (
                <Button
                  variant="outline"
                  className="w-full sm:w-fit"
                  aria-label={
                    viewAllLabel === DEFAULT_VIEW_ALL ? "View all jobs" : undefined
                  }
                  onClick={onViewAll}
                  disabled={viewAllDisabled}
                >
                  {viewAllLabel}{" "}
                  <IconPlaceholder
                    lucide="ArrowUpRightIcon"
                    className="rtl:-scale-x-100"
                    tabler="IconArrowUpRight"
                    hugeicons="ArrowUpRight01Icon"
                    phosphor="ArrowUpRightIcon"
                    remixicon="RiArrowRightUpLine"
                  />
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

const careersData: Careers1Job[] = [
  {
    id: "1",
    badge: "Design",
    title: "Creative Director",
    description: "Shape future brand experiences for our customers.",
    location: "Remote",
    employment: "Full-time",
    salary: "100-120k",
  },
  {
    id: "2",
    badge: "User Experience",
    title: "UX Researcher",
    description: "Generate the insights to drive top-quality product experiences.",
    location: "Hybrid",
    employment: "Part-time",
    salary: "80-100k",
  },
  {
    id: "3",
    badge: "Design",
    title: "UI/UX Designer",
    description: "Enhance user interactions through innovative design solutions.",
    location: "On-site",
    employment: "Part-time",
    salary: "70-90k",
  },
  {
    id: "4",
    badge: "Management",
    title: "Product Manager",
    description: "Lead product strategy and execution to meet market demands.",
    location: "Hybrid",
    employment: "Full-time",
    salary: "110-140k",
  },
  {
    id: "5",
    badge: "Design",
    title: "Graphic Designer",
    description: "Create visual content that resonates and engages audiences.",
    location: "Remote",
    employment: "Contract",
    salary: "50-70k",
  },
];

const teamIcon = (
  <IconPlaceholder
    lucide="Users"
    tabler="IconUsers"
    hugeicons="UserGroupIcon"
    phosphor="UsersIcon"
    remixicon="RiGroupLine"
  />
);
const locationIcon = (
  <IconPlaceholder
    lucide="MapPin"
    tabler="IconMapPin"
    hugeicons="MapPinIcon"
    phosphor="MapPinIcon"
    remixicon="RiMapPinLine"
  />
);
const employmentIcon = (
  <IconPlaceholder
    lucide="Clock"
    tabler="IconClock"
    hugeicons="Clock01Icon"
    phosphor="ClockIcon"
    remixicon="RiTimeLine"
  />
);
const salaryIcon = (
  <IconPlaceholder
    lucide="CircleDollarSign"
    tabler="IconCurrencyDollar"
    hugeicons="DollarCircleIcon"
    phosphor="CurrencyCircleDollarIcon"
    remixicon="RiMoneyDollarCircleLine"
  />
);
