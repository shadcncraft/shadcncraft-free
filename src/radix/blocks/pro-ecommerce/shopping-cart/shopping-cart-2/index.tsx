"use client";

import { Fragment, useRef } from "react";

import { CartItem1 } from "@/radix/components/pro-ecommerce/cart-item/cart-item-1";
import { Button } from "@/radix/ui/button";
import { Input } from "@/radix/ui/input";
import {
  SectionHeading,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { Separator } from "@/radix/ui/separator";

export type ShoppingCart2Item = {
  id: string;
  title: string;
  /** Shown verbatim, for example "$19.99". */
  price: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  quantity: number;
};

export type ShoppingCart2Props = {
  heading?: string;
  items?: ShoppingCart2Item[];
  onQuantityChange?: (item: ShoppingCart2Item, quantity: number, index: number) => void;
  onRemove?: (item: ShoppingCart2Item, index: number) => void;
  /** Disables every line's quantity and remove buttons. */
  itemsDisabled?: boolean;
  /** Summary rows above the total, shown verbatim. */
  summary?: { label: string; value: string }[];
  totalLabel?: string;
  total?: string;
  promoLabel?: string;
  promoPlaceholder?: string;
  /** Controlled promo code; omit to leave the field uncontrolled. */
  promoCode?: string;
  onPromoCodeChange?: (code: string) => void;
  applyLabel?: string;
  onApplyPromo?: (code: string) => void;
  applyDisabled?: boolean;
  /** Label of the checkout button; "" hides it. */
  checkoutLabel?: string;
  onCheckout?: () => void;
  checkoutDisabled?: boolean;
};

export function ShoppingCart2({
  heading = "Your cart",
  items = CART_ITEMS,
  onQuantityChange,
  onRemove,
  itemsDisabled,
  summary = SUMMARY,
  totalLabel = "Total",
  total = "$24.64",
  promoLabel = "Promo code",
  promoPlaceholder = "Enter code",
  promoCode,
  onPromoCodeChange,
  applyLabel = "Apply",
  onApplyPromo,
  applyDisabled,
  checkoutLabel = "Checkout",
  onCheckout,
  checkoutDisabled,
}: ShoppingCart2Props = {}) {
  const promoInput = useRef<HTMLInputElement>(null);
  return (
    <div className="min-h-svh bg-muted">
      <div className="container mx-auto grid gap-(--sc-space-5) px-(--sc-space-5) py-(--sc-space-6) lg:grid-cols-3 lg:gap-(--sc-space-16) lg:px-(--sc-space-8) lg:py-(--sc-space-20)">
        <div className="flex flex-col gap-(--sc-space-8) self-start rounded-(--sc-radius) bg-card p-(--sc-space-6) lg:col-span-2 lg:p-(--sc-space-8)">
          <SectionHeading alignment="left" size="sm">
            <SectionHeadingTitle>{heading}</SectionHeadingTitle>
          </SectionHeading>

          {/* Cart Items */}
          <div className="flex flex-col gap-(--sc-space-6)">
            {items.map((item, index) => (
              <Fragment key={item.id}>
                {index > 0 && <Separator />}
                <CartItem1
                  title={item.title}
                  price={item.price}
                  description={item.description}
                  imageSrc={item.imageSrc}
                  imageAlt={item.imageAlt}
                  quantity={item.quantity}
                  onQuantityChange={(quantity) =>
                    onQuantityChange?.(item, quantity, index)
                  }
                  onRemove={() => onRemove?.(item, index)}
                  disabled={itemsDisabled}
                />
              </Fragment>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-(--sc-space-6) self-start rounded-(--sc-radius) bg-card p-(--sc-space-6) lg:p-(--sc-space-8)">
          {/* Promo Code */}
          <div className="flex flex-col gap-(--sc-space-2_5)">
            <label htmlFor="promo-code">{promoLabel}</label>

            <div className="flex gap-(--sc-space-2_5) max-sm:flex-col">
              <Input
                ref={promoInput}
                id="promo-code"
                type="text"
                placeholder={promoPlaceholder}
                {...(promoCode !== undefined && {
                  value: promoCode,
                  onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
                    onPromoCodeChange?.(event.target.value),
                })}
              />
              <Button
                type="button"
                onClick={() =>
                  onApplyPromo?.(promoCode ?? promoInput.current?.value ?? "")
                }
                disabled={applyDisabled}
              >
                {applyLabel}
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="flex flex-col gap-(--sc-space-4)">
            <div className="flex flex-col gap-(--sc-space-2)">
              {summary.map((row) => (
                <div key={row.label} className="flex items-center justify-between">
                  <span>{row.label}</span>
                  <span className="cn-sc-text-lg font-medium">{row.value}</span>
                </div>
              ))}
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <span className="font-medium">{totalLabel}</span>
              <span className="cn-sc-text-lg font-medium">{total}</span>
            </div>
          </div>

          {/* Checkout Button */}
          {checkoutLabel && (
            <Button type="button" onClick={onCheckout} disabled={checkoutDisabled}>
              {checkoutLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

const CART_ITEMS: ShoppingCart2Item[] = [
  {
    id: "white-t-shirt",
    title: "White T-Shirt",
    price: "$19.99",
    description: "Minimalist T-Shirt.",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-ecommerce/checkout/1.webp",
    imageAlt: "White T-Shirt",
    quantity: 1,
  },
  {
    id: "socks",
    title: "Socks",
    price: "$14.99",
    description: "Knitted socks with ribbed cuffs.",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-ecommerce/checkout/2.webp",
    imageAlt: "Socks",
    quantity: 1,
  },
  {
    id: "green-sneakers",
    title: "Green Snearkers",
    price: "$89.99",
    description: "Sneaker with textured pattern.",
    imageSrc: "https://assets.shadcncraft.com/registry/pro-ecommerce/checkout/3.webp",
    imageAlt: "Green Sneakers",
    quantity: 1,
  },
];

const SUMMARY = [
  { label: "Subtotal", value: "$19.99" },
  { label: "Shipping", value: "Free" },
  { label: "Taxes", value: "$4.65" },
];
