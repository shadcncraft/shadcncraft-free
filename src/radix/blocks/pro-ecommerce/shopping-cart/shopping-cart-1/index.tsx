"use client";

import { Fragment } from "react";

import { CartItem1 } from "@/radix/components/pro-ecommerce/cart-item/cart-item-1";
import { Button } from "@/radix/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/radix/ui/drawer";
import {
  SectionHeading,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { Separator } from "@/radix/ui/separator";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type ShoppingCart1Item = {
  id: string;
  title: string;
  /** Shown verbatim, for example "$19.99". */
  price: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  quantity: number;
};

export type ShoppingCart1Props = {
  heading?: string;
  items?: ShoppingCart1Item[];
  onQuantityChange?: (item: ShoppingCart1Item, quantity: number, index: number) => void;
  onRemove?: (item: ShoppingCart1Item, index: number) => void;
  /** Disables every line's quantity and remove buttons. */
  itemsDisabled?: boolean;
  subtotal?: string;
  /** Line under the subtotal; "" hides it. */
  note?: string;
  /** Controlled open state of the drawer. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Label of the button that opens the drawer; "" renders no trigger. */
  triggerLabel?: string;
  /** Label of the checkout button; "" hides it. */
  checkoutLabel?: string;
  onCheckout?: () => void;
  checkoutDisabled?: boolean;
};

export function ShoppingCart1({
  heading = "Your cart",
  items = CART_ITEMS,
  onQuantityChange,
  onRemove,
  itemsDisabled,
  subtotal = "$19.99",
  note = "Shipping and taxes are calculated at checkout.",
  open,
  onOpenChange,
  triggerLabel = "Open cart",
  checkoutLabel = "Checkout",
  onCheckout,
  checkoutDisabled,
}: ShoppingCart1Props = {}) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      {/* Trigger */}
      {triggerLabel && (
        <div className="flex min-h-svh w-full items-center justify-center">
          <DrawerTrigger asChild>
            <Button variant="outline">{triggerLabel}</Button>
          </DrawerTrigger>
        </div>
      )}

      <DrawerContent className="bg-card px-(--sc-space-5) py-(--sc-space-6) data-[vaul-drawer-direction=right]:w-full sm:p-(--sc-space-8) data-[vaul-drawer-direction=right]:sm:max-w-xl">
        {/* Header */}
        <div className="flex items-start justify-between pb-(--sc-space-6)">
          <SectionHeading alignment="left" size="sm">
            <DrawerTitle asChild>
              <SectionHeadingTitle>{heading}</SectionHeadingTitle>
            </DrawerTitle>
          </SectionHeading>

          <DrawerDescription className="sr-only">
            Review your items and proceed to checkout.
          </DrawerDescription>

          <DrawerClose asChild>
            <button type="button" className="size-6" aria-label="Close cart">
              <IconPlaceholder
                lucide="XIcon"
                tabler="IconX"
                hugeicons="Cancel01Icon"
                phosphor="XIcon"
                remixicon="RiCloseLine"
                className="size-6"
              />
            </button>
          </DrawerClose>
        </div>

        {/* Cart Items */}
        <div className="no-scrollbar flex h-full flex-col gap-(--sc-space-6) overflow-y-auto py-(--sc-space-6)">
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
                onQuantityChange={(quantity) => onQuantityChange?.(item, quantity, index)}
                onRemove={() => onRemove?.(item, index)}
                disabled={itemsDisabled}
              />
            </Fragment>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-(--sc-space-6) border-t pt-(--sc-space-8)">
          {/* Subtotal */}
          <div className="flex flex-col gap-(--sc-space-2)">
            <div className="flex flex-wrap items-center justify-between gap-y-(--sc-space-0_5) cn-sc-text-2xl leading-none font-medium tracking-tight">
              <span>Subtotal</span>
              <span>{subtotal}</span>
            </div>
            {note && <p className="cn-sc-text-sm text-muted-foreground">{note}</p>}
          </div>

          {/* Checkout Button */}
          {checkoutLabel && (
            <Button type="button" onClick={onCheckout} disabled={checkoutDisabled}>
              {checkoutLabel}
            </Button>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}

const CART_ITEMS: ShoppingCart1Item[] = [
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
