"use client";

import {
  ProductCategoryCard,
  ProductCategoryCardContent,
  ProductCategoryCardDescription,
  ProductCategoryCardImage,
  ProductCategoryCardOverlay,
  ProductCategoryCardTitle,
} from "@/radix/components/pro-ecommerce/product-category-card/product-category-card-1";
import {
  SectionHeading,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";

export type ProductCategory1Category = {
  title: string;
  description?: string;
  imageSrc: string;
  /** Defaults to the title. */
  imageAlt?: string;
  href?: string;
};

export type ProductCategory1Props = {
  /** Id of the root element, for in-page links. */
  anchor?: string;
  heading?: string;
  categories?: ProductCategory1Category[];
  /** Called when a category is clicked, instead of following its href. */
  onCategorySelect?: (category: ProductCategory1Category, index: number) => void;
};

export function ProductCategory1({
  anchor,
  heading = "Categories",
  categories = CATEGORIES,
  onCategorySelect,
}: ProductCategory1Props = {}) {
  const select =
    (category: ProductCategory1Category, index: number) =>
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (!onCategorySelect) return;
      event.preventDefault();
      onCategorySelect(category, index);
    };

  return (
    <div
      id={anchor}
      className="container px-(--sc-space-8) py-(--sc-space-6) md:py-(--sc-space-20)"
    >
      <div className="flex flex-col gap-(--sc-space-5) md:gap-(--sc-space-9)">
        <SectionHeading alignment="left" size="sm">
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
        </SectionHeading>

        <div className="grid gap-(--sc-space-5) md:grid-cols-3 md:gap-(--sc-space-9)">
          {categories.map((category, index) => (
            <a
              key={category.title}
              href={category.href ?? "#"}
              onClick={select(category, index)}
              className="flex"
            >
              <ProductCategoryCard className="h-108 w-full">
                <ProductCategoryCardImage
                  src={category.imageSrc}
                  alt={category.imageAlt ?? category.title}
                />
                <ProductCategoryCardOverlay />
                <ProductCategoryCardContent>
                  <ProductCategoryCardTitle>{category.title}</ProductCategoryCardTitle>
                  <ProductCategoryCardDescription>
                    {category.description}
                  </ProductCategoryCardDescription>
                </ProductCategoryCardContent>
              </ProductCategoryCard>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

const CATEGORIES: ProductCategory1Category[] = [
  {
    title: "Last Pieces",
    description: "Shop now before it's too late",
    imageSrc:
      "https://assets.shadcncraft.com/registry/pro-ecommerce/product-category/1.webp",
  },
  {
    title: "New Arrivals",
    description: "Discover the latest arrivals",
    imageSrc:
      "https://assets.shadcncraft.com/registry/pro-ecommerce/product-category/2.webp",
  },
  {
    title: "Accessories",
    description: "Hats, belts, stockings and more",
    imageSrc:
      "https://assets.shadcncraft.com/registry/pro-ecommerce/product-category/3.webp",
  },
];
