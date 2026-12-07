"use client";

import { Button } from "@/radix/ui/button";
import {
  SectionHeading,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type CTA5Props = {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  primaryDisabled?: boolean;
  secondaryDisabled?: boolean;
  features?: string[];
  imageSrc?: string;
  imageAlt?: string;
};

export function CTA5({
  heading = "Ready to Work Smarter with AI?",
  description = "Start today and see how Acme Inc. helps you finish projects faster, with clarity and focus at every step.",
  primaryLabel = "Learn More",
  secondaryLabel = "Book a Demo",
  onPrimaryAction,
  onSecondaryAction,
  primaryDisabled,
  secondaryDisabled,
  features = ["Shared workspaces", "Role-specific views", "Easy collaboration"],
  imageSrc = "https://assets.shadcncraft.com/registry/pro-marketing/cta/5-6.webp",
  imageAlt = "CTA 5",
}: CTA5Props = {}) {
  return (
    <section className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto grid max-w-7xl items-center gap-(--sc-space-16) px-(--sc-space-5) md:grid-cols-2 lg:px-(--sc-space-8)">
        {/* Left Side -  Heading and Features */}
        <div className="flex flex-col items-start gap-(--sc-space-6) lg:pe-(--sc-space-9)">
          {/* Section Heading */}
          <SectionHeading>
            <SectionHeadingTitle>{heading}</SectionHeadingTitle>
            <SectionHeadingBody>{description}</SectionHeadingBody>
          </SectionHeading>

          {/* List of Features */}
          <ul className="flex flex-col gap-(--sc-space-3)">
            {features.map((feature, index) => (
              <ListItem key={index}>{feature}</ListItem>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div className="flex w-full flex-col gap-(--sc-space-2_5) md:flex-row">
            <Button type="button" onClick={onPrimaryAction} disabled={primaryDisabled}>
              {primaryLabel}
            </Button>
            <Button
              variant="outline"
              type="button"
              onClick={onSecondaryAction}
              disabled={secondaryDisabled}
            >
              {secondaryLabel}
            </Button>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="relative aspect-square size-full overflow-clip rounded-(--sc-radius) bg-muted lg:rounded-none">
          <img src={imageSrc} alt={imageAlt} className="size-full object-cover" />
        </div>
      </div>
    </section>
  );
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-(--sc-space-2)">
      <IconPlaceholder
        lucide="CircleCheck"
        tabler="IconCircleCheck"
        hugeicons="CheckmarkCircle02Icon"
        phosphor="CheckCircleIcon"
        remixicon="RiCheckboxCircleLine"
        className="size-5 shrink-0"
      />
      <span className="cn-sc-text-lg">{children}</span>
    </li>
  );
}
