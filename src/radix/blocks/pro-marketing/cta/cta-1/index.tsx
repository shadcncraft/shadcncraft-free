"use client";

import { Button } from "@/radix/ui/button";
import {
  SectionHeading,
  SectionHeadingActions,
  SectionHeadingBody,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";

export type CTA1Props = {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  primaryDisabled?: boolean;
  secondaryDisabled?: boolean;
};

export function CTA1({
  heading = "Ready to work smarter with AI?",
  description = "Start today and see how Acme Inc. helps you finish projects faster, with clarity and focus at every step.",
  primaryLabel = "Start free trial",
  secondaryLabel = "Book a demo",
  onPrimaryAction,
  onSecondaryAction,
  primaryDisabled,
  secondaryDisabled,
}: CTA1Props = {}) {
  return (
    <section className="py-(--sc-space-6) lg:py-(--sc-space-20)">
      <div className="mx-auto max-w-7xl px-(--sc-space-5) lg:px-(--sc-space-8)">
        {/* Section Heading */}
        <SectionHeading alignment="center">
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>

          <SectionHeadingBody>{description}</SectionHeadingBody>

          <SectionHeadingActions>
            <Button type="button" onClick={onPrimaryAction} disabled={primaryDisabled}>
              {primaryLabel}
            </Button>
            <Button
              variant="secondary"
              type="button"
              onClick={onSecondaryAction}
              disabled={secondaryDisabled}
            >
              {secondaryLabel}
            </Button>
          </SectionHeadingActions>
        </SectionHeading>
      </div>
    </section>
  );
}
