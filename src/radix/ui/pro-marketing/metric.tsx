import * as React from "react";

import { cn } from "@/radix/lib/utils";
import { Button } from "@/radix/ui/button";

function Metric({
  className,
  size = "default",
  alignment = "left",
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "lg";
  alignment?: "left" | "center";
}) {
  return (
    <div
      data-slot="metric"
      data-size={size}
      data-alignment={alignment}
      className={cn(
        "cn-sc-metric group/metric flex max-w-xl flex-col items-start",
        "data-[alignment=left]:border-s",
        "data-[alignment=center]:items-center data-[alignment=center]:text-center",
        className
      )}
      {...props}
    />
  );
}

function MetricLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="metric-label"
      className={cn("cn-font-heading cn-sc-metric-label", className)}
      {...props}
    />
  );
}

function MetricSubLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="metric-description"
      className={cn("cn-sc-metric-description", className)}
      {...props}
    />
  );
}

function MetricActionButton({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="metric-action-button"
      variant="link"
      className={cn("px-0!", className)}
      {...props}
    />
  );
}

export { Metric, MetricActionButton, MetricLabel, MetricSubLabel };
