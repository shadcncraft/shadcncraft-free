import { cn } from "@/radix/lib/utils";
import { Tagline } from "@/radix/ui/pro-marketing/tagline";

function PageHeading({
  alignment = "left",
  className,
  ...props
}: React.ComponentProps<"div"> & { alignment?: "left" | "center" }) {
  return (
    <div
      data-slot="page-heading"
      className={cn(
        "cn-sc-page-heading group/page-heading flex max-w-3xl flex-col",
        alignment === "left" && "items-start text-start",
        alignment === "center" && "mx-auto items-center text-center",
        className
      )}
      {...props}
    />
  );
}

function PageHeadingTagline({ ...props }: React.ComponentProps<typeof Tagline>) {
  return <Tagline variant="badge" {...props} />;
}

function PageHeadingTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="page-heading-title"
      className={cn(
        "cn-font-heading cn-sc-page-heading-title scroll-m-20 text-balance",
        className
      )}
      {...props}
    />
  );
}

function PageHeadingBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-heading-body"
      className={cn("cn-sc-page-heading-body max-w-xl", className)}
      {...props}
    />
  );
}

function PageHeadingActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-heading-actions"
      className={cn(
        "cn-sc-page-heading-actions flex w-full flex-col sm:w-fit sm:flex-row",
        className
      )}
      {...props}
    />
  );
}

export {
  PageHeading,
  PageHeadingActions,
  PageHeadingBody,
  PageHeadingTagline,
  PageHeadingTitle,
};
