import * as React from "react";

import { cn } from "@/radix/lib/utils";
import { StarRating } from "@/radix/ui/pro-marketing/star-rating";

function ProductCard1({
  className,
  alignment = "left",
  ...props
}: React.ComponentProps<"div"> & {
  alignment?: "left" | "center";
}) {
  return (
    <div
      data-slot="product-card"
      data-alignment={alignment}
      className={cn(
        "group/product-card flex w-75 flex-col gap-(--sc-space-6)",
        "data-[alignment=center]:items-center data-[alignment=left]:items-start",
        className
      )}
      {...props}
    />
  );
}

function ProductCard1Image({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-image"
      className={cn(
        "relative aspect-7/8 w-full overflow-hidden rounded-(--sc-radius)",
        className
      )}
      {...props}
    />
  );
}

function ProductCard1ImageBadge({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-image-badge"
      className={cn("absolute start-(--sc-space-3) top-(--sc-space-3) flex", className)}
      {...props}
    />
  );
}

function ProductCard1Content({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-content"
      className={cn(
        "flex w-full grow flex-col gap-(--sc-space-4)",
        "group-data-[alignment=left]/product-card:items-start",
        "group-data-[alignment=center]/product-card:items-center",
        className
      )}
      {...props}
    />
  );
}

function ProductCard1StarRating({
  value = 5,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<typeof StarRating>, "size" | "orientation">) {
  return (
    <StarRating
      value={value}
      label={label}
      size="sm"
      orientation="horizontal"
      className={className}
      {...props}
    />
  );
}

function ProductCard1Text({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-text"
      className={cn(
        "flex w-full flex-col gap-(--sc-space-1_5)",
        "group-data-[alignment=left]/product-card:items-start",
        "group-data-[alignment=center]/product-card:items-center",
        className
      )}
      {...props}
    />
  );
}

function ProductCard1Category({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="product-card-category"
      className={cn("cn-sc-text-xs tracking-[0.01em] text-muted-foreground", className)}
      {...props}
    />
  );
}

function ProductCard1Header({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-header"
      className={cn(
        "flex w-full items-center gap-x-(--sc-space-2)",
        "group-data-[alignment=left]/product-card:justify-between",
        "group-data-[alignment=center]/product-card:justify-center",
        className
      )}
      {...props}
    />
  );
}

type TitleElements = "h2" | "h3" | "h4" | "h5" | "h6";

function ProductCard1Title<T extends TitleElements = "h3">({
  as,
  className,
  ...props
}: React.ComponentProps<T> & { as?: T }) {
  const Comp = as ?? "h3";

  return (
    <Comp
      data-slot="product-card-title"
      className={cn(
        "text-balance",
        "group-data-[alignment=left]/product-card:cn-sc-text-lg",
        "group-data-[alignment=center]/product-card:cn-sc-text-base",
        className
      )}
      {...props}
    />
  );
}

function ProductCard1Price({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="product-card-price"
      className={cn(
        "font-medium",
        "group-data-[alignment=left]/product-card:cn-sc-text-lg",
        "group-data-[alignment=center]/product-card:cn-sc-text-xl group-data-[alignment=center]/product-card:tracking-[-0.03em]",
        className
      )}
      {...props}
    />
  );
}

function ProductCard1Description({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="product-card-description"
      className={cn(
        "text-pretty text-muted-foreground",
        "group-data-[alignment=center]/product-card:text-center",
        className
      )}
      {...props}
    />
  );
}

function ProductCard1Colors({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="product-card-colors"
      className={cn("flex items-center gap-(--sc-space-2_5)", className)}
      {...props}
    />
  );
}

function ProductCard1Color({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="product-card-color"
      className={cn("size-4 shrink-0 rounded-full border-2 border-border", className)}
      {...props}
    />
  );
}

export {
  ProductCard1,
  ProductCard1Category,
  ProductCard1Color,
  ProductCard1Colors,
  ProductCard1Content,
  ProductCard1Description,
  ProductCard1Header,
  ProductCard1Image,
  ProductCard1ImageBadge,
  ProductCard1Price,
  ProductCard1StarRating,
  ProductCard1Text,
  ProductCard1Title,
};
