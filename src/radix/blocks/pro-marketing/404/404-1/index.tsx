"use client";

import { Fragment } from "react";

import { Button } from "@/radix/ui/button";
import {
  PageHeading,
  PageHeadingActions,
  PageHeadingBody,
  PageHeadingTitle,
} from "@/radix/ui/pro-marketing/page-heading";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type NotFound1Props = {
  heading?: string;
  /** Use "\n" for a line break; "" hides the line. */
  description?: string;
  primaryLabel?: string;
  /** "" hides the secondary (Go back) button. */
  secondaryLabel?: string;
  onPrimaryAction?: () => void;
  primaryDisabled?: boolean;
  onSecondaryAction?: () => void;
  secondaryDisabled?: boolean;
};

export default function NotFound1({
  heading = "This page doesn’t exist",
  description = "Oops... this page seems to have wandered off.\nIt might have been moved, renamed, or decided to take a vacation.",
  primaryLabel = "Back home",
  secondaryLabel = "Go back",
  onPrimaryAction,
  primaryDisabled,
  onSecondaryAction,
  secondaryDisabled,
}: NotFound1Props) {
  return (
    <div className="p-(--sc-space-6) sm:min-h-svh sm:content-center-safe sm:px-0 sm:py-(--sc-space-20)">
      <PageHeading alignment="center">
        <PageHeadingTitle>{heading}</PageHeadingTitle>
        {description && (
          <PageHeadingBody>
            {description.split("\n").map((line, index) => (
              <Fragment key={index}>
                {index > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </PageHeadingBody>
        )}
        <PageHeadingActions>
          <Button onClick={onPrimaryAction} disabled={primaryDisabled}>
            {primaryLabel}
          </Button>
          {secondaryLabel && (
            <Button
              variant="outline"
              onClick={onSecondaryAction}
              disabled={secondaryDisabled}
            >
              <IconPlaceholder
                lucide="ArrowLeftIcon"
                className="rtl:-scale-x-100"
                tabler="IconArrowLeft"
                hugeicons="ArrowLeft01Icon"
                phosphor="ArrowLeftIcon"
                remixicon="RiArrowLeftLine"
              />
              {secondaryLabel}
            </Button>
          )}
        </PageHeadingActions>
      </PageHeading>
    </div>
  );
}
