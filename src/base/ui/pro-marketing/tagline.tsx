import type * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/base/lib/utils";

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
  render,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof taglineVariants> & {
    render?: useRender.RenderProp;
  }) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        "data-slot": "tagline",
        "data-variant": variant,
        className: cn(taglineVariants({ variant }), className),
      } as React.ComponentProps<"div">,
      props as React.ComponentProps<"div">
    ),
  });
}

export { Tagline, taglineVariants };
