import * as React from "react";

import { cn } from "@/radix/lib/utils";
import { Tagline } from "@/radix/ui/pro-marketing/tagline";

function SectionHeading({
  alignment = "left",
  size = "lg",
  className,
  ...props
}: React.ComponentProps<"div"> & { alignment?: "left" | "center"; size?: "sm" | "lg" }) {
  return (
    <div
      data-slot="section-heading"
      data-alignment={alignment}
      data-size={size}
      className={cn(
        "cn-sc-section-heading group/section-heading flex max-w-3xl flex-col",
        alignment === "left" && "items-start text-start",
        alignment === "center" && "mx-auto items-center text-center",
        className
      )}
      {...props}
    />
  );
}

function SectionHeadingTagline({ ...props }: React.ComponentProps<typeof Tagline>) {
  return <Tagline variant="default" {...props} />;
}

type HeadingTypes = "h2" | "h3" | "h4" | "h5" | "h6";
type HeadingProps<T extends HeadingTypes> = React.ComponentProps<T> & {
  as?: T;
};

function SectionHeadingTitle<T extends HeadingTypes = "h2">({
  as,
  className,
  ...props
}: HeadingProps<T>) {
  const Comp = as ?? "h2";

  return (
    <Comp
      data-slot="section-heading-title"
      className={cn(
        "cn-font-heading cn-sc-section-heading-title scroll-m-20 cn-sc-text-4xl text-balance group-data-[size=sm]/section-heading:cn-sc-text-3xl lg:cn-sc-text-5xl lg:group-data-[size=sm]/section-heading:cn-sc-text-4xl",
        className
      )}
      {...props}
    />
  );
}

function SectionHeadingBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="section-heading-body"
      className={cn("cn-sc-section-heading-body max-w-2xl", className)}
      {...props}
    />
  );
}

function SectionHeadingActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="section-heading-actions"
      className={cn(
        "cn-sc-section-heading-actions flex w-full flex-col sm:w-fit sm:flex-row",
        className
      )}
      {...props}
    />
  );
}

export {
  SectionHeading,
  SectionHeadingActions,
  SectionHeadingBody,
  SectionHeadingTagline,
  SectionHeadingTitle,
};
