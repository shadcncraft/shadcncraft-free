import * as React from "react";

import { cn } from "@/radix/lib/utils";
import { Badge } from "@/radix/ui/badge";
import { Card } from "@/radix/ui/card";

function JobListing({
  variant = "default",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "default" | "card";
}) {
  if (variant === "card") {
    return (
      <Card
        data-variant={variant}
        className={cn(
          "cn-sc-job-listing-variant-card group/job-listing max-w-3xl",
          className
        )}
        {...props}
      />
    );
  }

  return (
    <div
      data-variant={variant}
      className={cn(
        "cn-sc-job-listing-variant-default group/job-listing flex max-w-3xl flex-col",
        className
      )}
      {...props}
    />
  );
}

function JobListingHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="job-listing-header"
      className={cn(
        "cn-sc-job-listing-header grid auto-rows-min items-start has-data-[slot=job-listing-action]:grid-cols-[1fr_auto] has-data-[slot=job-listing-badge]:grid-rows-[auto_auto] has-data-[slot=job-listing-description]:grid-rows-[auto_auto] has-data-[slot=job-listing-badge]:has-data-[slot=job-listing-description]:grid-rows-[auto_auto_auto]",
        className
      )}
      {...props}
    />
  );
}

function JobListingTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="job-listing-title"
      className={cn("cn-card-title cn-font-heading col-start-1 text-balance", className)}
      {...props}
    />
  );
}

function JobListingDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="job-listing-description"
      className={cn("cn-card-description col-start-1 text-pretty", className)}
      {...props}
    />
  );
}

function JobListingBadge({ className, ...props }: React.ComponentProps<typeof Badge>) {
  return (
    <Badge
      data-slot="job-listing-badge"
      variant="secondary"
      className={cn("col-start-1 justify-self-start", className)}
      {...props}
    />
  );
}

function JobListingAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="job-listing-action"
      className={cn(
        "col-start-2 row-span-full row-start-1 self-start justify-self-end in-data-[slot=job-listing-footer]:self-end",
        className
      )}
      {...props}
    />
  );
}

function JobListingContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="job-listing-content"
      className={cn("cn-sc-text-sm text-pretty", className)}
      {...props}
    />
  );
}

function JobListingFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="job-listing-footer"
      className={cn(
        "cn-sc-job-listing-footer mt-auto grid auto-rows-min items-center has-data-[slot=job-listing-action]:grid-cols-[1fr_auto]",
        className
      )}
      {...props}
    />
  );
}

export {
  JobListing,
  JobListingAction,
  JobListingBadge,
  JobListingContent,
  JobListingDescription,
  JobListingFooter,
  JobListingHeader,
  JobListingTitle,
};
