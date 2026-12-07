import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/radix/lib/utils";

export const featuredIconVariants = cva(
  "cn-sc-featured-icon flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-primary",
  {
    variants: {
      size: {
        sm: "cn-sc-featured-icon-size-sm",
        md: "cn-sc-featured-icon-size-md",
        lg: "cn-sc-featured-icon-size-lg",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export function FeaturedIcon({
  size = "md",
  className,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof featuredIconVariants>) {
  return (
    <div
      data-slot="featured-icon"
      className={cn(featuredIconVariants({ size }), className)}
      {...props}
    />
  );
}
