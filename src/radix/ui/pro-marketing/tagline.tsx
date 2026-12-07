import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/radix/lib/utils";

const taglineVariants = cva(
  "cn-sc-tagline inline-flex w-fit shrink-0 items-center justify-center gap-(--sc-space-1) whitespace-nowrap [&_svg]:shrink-0 [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "cn-sc-tagline-variant-default",
        primary: "cn-sc-tagline-variant-primary",
        secondary: "cn-sc-tagline-variant-secondary",
        badge: "cn-sc-tagline-variant-badge",
        outline: "cn-sc-tagline-variant-outline",
        ghost: "cn-sc-tagline-variant-ghost",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Tagline({
  className,
  variant,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof taglineVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div";

  return (
    <Comp
      data-slot="tagline"
      data-variant={variant}
      className={cn(taglineVariants({ variant }), className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

export { Tagline, taglineVariants };
