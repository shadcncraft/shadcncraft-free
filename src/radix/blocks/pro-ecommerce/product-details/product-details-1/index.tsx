"use client";

import { useState } from "react";

import { Button } from "@/radix/ui/button";
import { ButtonGroup } from "@/radix/ui/button-group";
import {
  SectionHeading,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { StarRating } from "@/radix/ui/pro-marketing/star-rating";
import { Separator } from "@/radix/ui/separator";
import { IconPlaceholder } from "@/icons/icon-placeholder";

const SIZES = ["XXS", "XS", "S", "M", "L", "XL"];

const COLORS = [
  { name: "White", value: "white", color: "#fff" },
  { name: "Black", value: "black", color: "#000" },
  { name: "Blue", value: "blue", color: "#6a9bdf" },
  { name: "Yellow", value: "yellow", color: "#f9f0b0" },
];

export type ProductDetails1Props = {
  title?: string;
  /** Average review score, 0-5. */
  rating?: number;
  /** Shown beside the stars. */
  ratingLabel?: string;
  description?: string;
  /** Shown verbatim, for example "$19.99". */
  price?: string;
  sizes?: string[];
  /** The size selected at first. */
  defaultSize?: string;
  /** Colour swatches: name labels the swatch, value is passed on, color is a CSS colour. */
  colors?: { name: string; value: string; color: string }[];
  /** The colour value selected at first. */
  defaultColor?: string;
  imageSrc?: string;
  imageAlt?: string;
  actionLabel?: string;
  /** Called with the chosen size, colour (when the block offers colours) and quantity. */
  onAddToCart?: (selection: { size: string; color?: string; quantity: number }) => void;
  addToCartDisabled?: boolean;
};

export default function ProductDetails1({
  title = "Minimal T-shirt",
  rating = 5,
  ratingLabel = "1.2k+ reviews",
  description = "Minimalist white T-shirt on a gray background, showcasing its clean design and soft fabric texture.",
  price = "$19.99",
  sizes = SIZES,
  defaultSize = "L",
  colors = COLORS,
  defaultColor = "white",
  imageSrc = "https://assets.shadcncraft.com/registry/pro-ecommerce/product-details/1.webp",
  imageAlt = "Minimal T-shirt",
  actionLabel = "Add to cart",
  onAddToCart,
  addToCartDisabled,
}: ProductDetails1Props = {}) {
  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const [selectedColor, setSelectedColor] = useState(defaultColor);
  const [quantity, setQuantity] = useState(1);

  const handleDecrement = () => {
    setQuantity((v) => Math.max(v - 1, 1));
  };

  const handleIncrement = () => {
    setQuantity((v) => v + 1);
  };

  return (
    <div className="container mx-auto flex w-full flex-col items-start gap-(--sc-space-12) px-(--sc-space-5) py-(--sc-space-6) md:flex-row md:gap-(--sc-space-16) md:px-(--sc-space-8) md:py-(--sc-space-20)">
      {/* Image */}
      <div className="relative aspect-7/8 w-full flex-1 overflow-hidden">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-(--sc-space-8) md:gap-(--sc-space-10)">
        <div className="flex flex-col gap-(--sc-space-5)">
          {/* Title */}
          <SectionHeading alignment="left" size="sm">
            <SectionHeadingTitle>{title}</SectionHeadingTitle>
          </SectionHeading>

          <StarRating
            orientation="horizontal"
            size="lg"
            label={ratingLabel}
            value={rating}
          />

          {/* Description */}
          {description && <p className="text-muted-foreground">{description}</p>}

          <Separator />
        </div>

        {/* Price */}
        <div className="cn-sc-text-3xl font-medium tracking-tight">{price}</div>

        {/* Configuration */}
        <div className="flex flex-col gap-(--sc-space-5)">
          {/* Size */}
          <div className="flex flex-col gap-(--sc-space-3)">
            <div className="cn-sc-text-lg font-medium">Size</div>
            <div className="flex flex-wrap gap-(--sc-space-4)">
              {sizes.map((size) => {
                const isSelected = selectedSize === size;
                const variant = isSelected ? "default" : "outline";
                return (
                  <Button
                    key={size}
                    type="button"
                    className="min-w-16 border data-[variant=default]:border-transparent"
                    variant={variant}
                    data-variant={variant}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Color */}
          <div className="flex flex-col gap-(--sc-space-3)">
            <div className="cn-sc-text-lg font-medium">Color</div>
            <div className="flex items-center gap-3.75">
              {colors.map((color) => {
                const isSelected = selectedColor === color.value;
                return (
                  <button
                    key={color.value}
                    type="button"
                    className="size-6 rounded-full border-3 transition-colors data-[selected=true]:border-foreground"
                    style={{ backgroundColor: color.color }}
                    aria-label={color.name}
                    data-selected={isSelected}
                    onClick={() => setSelectedColor(color.value)}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Action */}
        <div className="flex flex-col gap-(--sc-space-4) md:flex-row md:items-center">
          {/* Quantity */}
          <ButtonGroup className="max-md:w-auto">
            <Button
              type="button"
              className="flex-1 border-e-0 md:w-10"
              variant="outline"
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              onClick={handleDecrement}
            >
              -
            </Button>

            <Button
              type="button"
              className="flex-1 border-s! tabular-nums select-none disabled:opacity-100 md:w-10"
              variant="outline"
              disabled
            >
              {quantity}
            </Button>

            <Button
              type="button"
              className="flex-1 md:w-10"
              variant="outline"
              aria-label="Increase quantity"
              onClick={handleIncrement}
            >
              +
            </Button>
          </ButtonGroup>

          <Button
            className="md:flex-1"
            onClick={
              onAddToCart &&
              (() => onAddToCart({ size: selectedSize, color: selectedColor, quantity }))
            }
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
        </div>
      </div>
    </div>
  );
}
