"use client";

import {
  ProductCard1,
  ProductCard1Content,
  ProductCard1Description,
  ProductCard1Header,
  ProductCard1Image,
  ProductCard1Price,
  ProductCard1StarRating,
  ProductCard1Text,
  ProductCard1Title,
} from "@/radix/components/pro-ecommerce/product-card/product-card-1";
import { Button } from "@/radix/ui/button";
import {
  SectionHeading,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type ProductList2Product = {
  id: string;
  title: string;
  /** Shown verbatim, for example "$19.99". */
  price: string;
  description: string;
  imageSrc: string;
  /** Defaults to the title. */
  imageAlt?: string;
  /** Average review score, 0-5; omit to hide the stars. */
  rating?: number;
  /** A small badge over the image, such as "Sale". */
  badge?: string;
  href?: string;
};

export type ProductList2Props = {
  /** Id of the root element, for in-page links. */
  anchor?: string;
  heading?: string;
  products?: ProductList2Product[];
  /** Called when a product's image is clicked, instead of following its href. */
  onProductSelect?: (product: ProductList2Product, index: number) => void;
  /** Label of each product's button; "" hides the buttons. */
  actionLabel?: string;
  onAddToCart?: (product: ProductList2Product, index: number) => void;
  addToCartDisabled?: boolean;
};

export default function ProductList2({
  anchor,
  heading = "Summer collection",
  products = PRODUCTS,
  onProductSelect,
  actionLabel = "Add item",
  onAddToCart,
  addToCartDisabled,
}: ProductList2Props = {}) {
  const select =
    (product: ProductList2Product, index: number) =>
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (!onProductSelect) return;
      event.preventDefault();
      onProductSelect(product, index);
    };
  return (
    <div
      id={anchor}
      className="container px-(--sc-space-8) py-(--sc-space-6) md:py-(--sc-space-20)"
    >
      <div className="flex flex-col gap-(--sc-space-12) md:gap-(--sc-space-9)">
        <SectionHeading size="sm" className="md:mx-auto md:items-center md:text-center">
          <SectionHeadingTitle>{heading}</SectionHeadingTitle>
        </SectionHeading>

        <div className="grid gap-(--sc-space-10) sm:grid-cols-2 md:grid-cols-3 md:gap-(--sc-space-9)">
          {products.map((product, index) => (
            <ProductCard1 key={product.id} alignment="center" className="w-full">
              <ProductCard1Content>
                <a
                  href={product.href ?? "#"}
                  onClick={select(product, index)}
                  className="flex w-full"
                >
                  <ProductCard1Image>
                    <img
                      src={product.imageSrc}
                      alt={product.imageAlt ?? product.title}
                      className="size-full object-cover"
                    />
                  </ProductCard1Image>
                </a>

                {product.rating !== undefined && (
                  <ProductCard1StarRating
                    value={product.rating}
                    label={product.rating.toFixed(1).toString()}
                  />
                )}

                <ProductCard1Text>
                  <ProductCard1Header>
                    <ProductCard1Title>{product.title}</ProductCard1Title>
                  </ProductCard1Header>
                  <ProductCard1Description>{product.description}</ProductCard1Description>
                  <ProductCard1Price>{product.price}</ProductCard1Price>
                </ProductCard1Text>
              </ProductCard1Content>

              {actionLabel && (
                <Button
                  className="w-full"
                  onClick={onAddToCart && (() => onAddToCart(product, index))}
                  disabled={addToCartDisabled}
                >
                  <IconPlaceholder
                    lucide="ShoppingCartIcon"
                    tabler="IconShoppingCart"
                    hugeicons="ShoppingCart01Icon"
                    phosphor="ShoppingCartIcon"
                    remixicon="RiShoppingCartLine"
                  />
                  {actionLabel}
                </Button>
              )}
            </ProductCard1>
          ))}
        </div>
      </div>
    </div>
  );
}

const PRODUCTS: ProductList2Product[] = [
  {
    id: "1",
    rating: 5,
    imageSrc: "https://assets.shadcncraft.com/registry/pro-ecommerce/checkout/1.webp",
    title: "T-Shirt",
    price: "$19.99",
    description: "Minimalist white T-shirt short sleeves.",
  },
  {
    id: "2",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-ecommerce/checkout/2.webp",
    rating: 5,
    title: "Socks",
    price: "$14.99",
    description: "Knitted socks with ribbed cuffs.",
  },
  {
    id: "3",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-ecommerce/checkout/4.webp",
    rating: 4.2,
    title: "T-Shirt",
    price: "$29.99",
    description: "T-shirt with a round neckline.",
  },
];
