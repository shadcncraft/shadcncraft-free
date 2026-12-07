"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";

import { CartItem1 } from "@/radix/components/pro-ecommerce/cart-item/cart-item-1";
import { Button } from "@/radix/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/radix/ui/field";
import { Input } from "@/radix/ui/input";
import { Label } from "@/radix/ui/label";
import {
  SectionHeading,
  SectionHeadingTitle,
} from "@/radix/ui/pro-marketing/section-heading";
import { RadioGroup, RadioGroupItem } from "@/radix/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/radix/ui/select";
import { Separator } from "@/radix/ui/separator";

export type Checkout1Item = {
  id: string;
  title: string;
  /** Shown verbatim, for example "$19.99". */
  price: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  quantity: number;
};

export type Checkout1Props = {
  shippingHeading?: string;
  paymentHeading?: string;
  summaryHeading?: string;
  items?: Checkout1Item[];
  onQuantityChange?: (item: Checkout1Item, quantity: number, index: number) => void;
  onRemove?: (item: Checkout1Item, index: number) => void;
  itemsDisabled?: boolean;
  /** Rows above the total, shown verbatim. */
  summary?: { label: string; value: string }[];
  totalLabel?: string;
  total?: string;
  submitLabel?: string;
  /**
   * When set, the form submits in place: field values by name plus shipping
   * ("express" | "regular") and payment ("credit-card" | "paypal" | "bank-transfer").
   * Card fields are never included.
   */
  onSubmit?: (values: Record<string, string>) => void;
  submitDisabled?: boolean;
};

export function Checkout1({
  shippingHeading = "Shipping Information",
  paymentHeading = "Payment",
  summaryHeading = "Summary",
  items = CART_ITEMS,
  onQuantityChange,
  onRemove,
  itemsDisabled,
  summary = [
    { label: "Subtotal", value: "$124.97" },
    { label: "Shipping", value: "Free" },
    { label: "Taxes", value: "$34.65" },
  ],
  totalLabel = "Total",
  total = "$159.62",
  submitLabel = "Confirm order",
  onSubmit,
  submitDisabled,
}: Checkout1Props = {}) {
  const [shipping, setShipping] = useState("regular");
  const [payment, setPayment] = useState("credit-card");
  const [country, setCountry] = useState<keyof typeof countries>("us");
  const handleSubmit =
    onSubmit &&
    ((event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const values: Record<string, string> = { shipping, payment };
      new FormData(event.currentTarget).forEach((value, key) => {
        if (typeof value === "string" && !isCardField(key)) values[key] = value;
      });
      onSubmit(values);
    });

  return (
    <form onSubmit={handleSubmit}>
      <div className="mx-auto grid gap-(--sc-space-12) px-(--sc-space-5) py-(--sc-space-6) **:data-[slot=field]:gap-(--sc-space-2_5) md:grid-cols-2 lg:gap-(--sc-space-16) lg:px-(--sc-space-8) lg:py-(--sc-space-20) xl:container">
        {/* Left Column: Shipping Information & Payment */}
        <div className="flex flex-col gap-(--sc-space-9)">
          {/* Shipping Information */}
          <div className="flex flex-col gap-(--sc-space-9)">
            <SectionHeading alignment="left" size="sm">
              <SectionHeadingTitle>{shippingHeading}</SectionHeadingTitle>
            </SectionHeading>

            {/* Form Fields */}
            <div className="flex flex-col gap-(--sc-space-6)">
              {/* First Name & Last Name */}
              <div className="grid gap-(--sc-space-3) md:grid-cols-2">
                <Field>
                  <FieldLabel>First Name</FieldLabel>
                  <Input name="firstName" autoComplete="given-name" placeholder="John" />
                </Field>

                <Field>
                  <FieldLabel>Last Name</FieldLabel>
                  <Input name="lastName" autoComplete="family-name" placeholder="Doe" />
                </Field>
              </div>

              {/* E-mail & Phone */}
              <div className="grid gap-(--sc-space-3) md:grid-cols-2">
                <Field>
                  <FieldLabel>E-mail</FieldLabel>
                  <Input
                    dir="ltr"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="email@example.com"
                  />
                </Field>

                <Field>
                  <FieldLabel>Phone</FieldLabel>
                  <Input
                    dir="ltr"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="919-555-8247"
                  />
                </Field>
              </div>

              {/* Address */}
              <Field>
                <FieldLabel>Address</FieldLabel>
                <Input
                  name="address"
                  autoComplete="shipping street-address"
                  placeholder="1920 N Tyler Street"
                />
              </Field>

              {/* City & Country */}
              <div className="grid gap-(--sc-space-3) md:grid-cols-2">
                <Field>
                  <FieldLabel>City</FieldLabel>
                  <Input
                    name="city"
                    autoComplete="shipping address-level2"
                    placeholder="Tacoma"
                  />
                </Field>

                <SelectAccessibilityFix name="country">
                  <Field>
                    <FieldLabel>Country</FieldLabel>
                    <Select
                      name="country"
                      autoComplete="shipping country"
                      value={country}
                      onValueChange={(value) =>
                        value && setCountry(value as keyof typeof countries)
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue>{countries[country]}</SelectValue>
                      </SelectTrigger>
                      <SelectContent position="item-aligned">
                        {Object.entries(countries).map(([value, label]) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </SelectAccessibilityFix>
              </div>

              {/* State/Province & Postal Code */}
              <div className="grid gap-(--sc-space-3) md:grid-cols-2">
                <Field>
                  <FieldLabel>State / Province</FieldLabel>
                  <Input
                    name="state"
                    autoComplete="shipping address-level1"
                    placeholder="Washington"
                  />
                </Field>

                <Field>
                  <FieldLabel>Postal code</FieldLabel>
                  <Input
                    name="postalCode"
                    autoComplete="shipping postal-code"
                    placeholder="98406"
                  />
                </Field>
              </div>
            </div>

            {/* Shipping Options (Mobile) */}
            <RadioGroup
              className="grid gap-(--sc-space-3) md:hidden"
              value={shipping}
              onValueChange={setShipping}
            >
              <Field orientation="horizontal">
                <RadioGroupItem value="express" id="express-shipping-mobile" />
                <FieldContent>
                  <FieldLabel htmlFor="express-shipping-mobile">
                    Express (1-2 days)
                  </FieldLabel>
                  <FieldDescription>$4.99</FieldDescription>
                </FieldContent>
              </Field>

              <Field orientation="horizontal">
                <RadioGroupItem value="regular" id="regular-shipping-mobile" />
                <FieldContent>
                  <FieldLabel htmlFor="regular-shipping-mobile">
                    Regular (4-5 days)
                  </FieldLabel>
                  <FieldDescription>Free</FieldDescription>
                </FieldContent>
              </Field>
            </RadioGroup>

            {/* Shipping Options (Desktop) */}
            {/* prettier-ignore */}
            <RadioGroup
              className="grid gap-(--sc-space-3) max-md:hidden lg:grid-cols-2"
              value={shipping}
              onValueChange={setShipping}
            >
              <FieldLabel htmlFor="express-shipping-desktop">
                <Field orientation="horizontal">
                  <RadioGroupItem value="express" id="express-shipping-desktop" />
                  <FieldContent>
                    <FieldTitle>Express (1-2 days)</FieldTitle>
                    <FieldDescription>$4.99</FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>

              <FieldLabel htmlFor="regular-shipping-desktop">
                <Field orientation="horizontal">
                  <RadioGroupItem value="regular" id="regular-shipping-desktop" />
                  <FieldContent>
                    <FieldTitle>Regular (4-5 days)</FieldTitle>
                    <FieldDescription>Free</FieldDescription>
                  </FieldContent>
                </Field>
              </FieldLabel>
            </RadioGroup>
          </div>

          <Separator />

          {/* Payment */}
          <div className="flex flex-col gap-(--sc-space-9)">
            <SectionHeading alignment="left" size="sm">
              <SectionHeadingTitle>{paymentHeading}</SectionHeadingTitle>
            </SectionHeading>

            {/* Payment Method */}
            <RadioGroup
              className="flex flex-wrap gap-(--sc-space-6)"
              value={payment}
              onValueChange={setPayment}
            >
              <div className="flex items-center gap-(--sc-space-3)">
                <RadioGroupItem value="credit-card" id="credit-card" />
                <Label htmlFor="credit-card">Credit card</Label>
              </div>

              <div className="flex items-center gap-(--sc-space-3)">
                <RadioGroupItem value="paypal" id="paypal" />
                <Label htmlFor="paypal">PayPal</Label>
              </div>

              <div className="flex items-center gap-(--sc-space-3)">
                <RadioGroupItem value="bank-transfer" id="bank-transfer" />
                <Label htmlFor="bank-transfer">Bank transfer</Label>
              </div>
            </RadioGroup>

            {/* Card Details */}
            <div className="flex flex-col gap-(--sc-space-6)">
              {/* Card Number, Expiry, CVC */}
              <div className="flex items-end gap-(--sc-space-3)">
                <Field className="flex-1">
                  <FieldLabel>Card Number</FieldLabel>
                  <Input
                    name="cardNumber"
                    dir="ltr"
                    autoComplete="cc-number"
                    placeholder="1234 1234 1234 1234"
                  />
                </Field>

                <Field className="w-20">
                  <Input
                    name="cardExpiry"
                    dir="ltr"
                    autoComplete="cc-exp"
                    placeholder="MM/YY"
                  />
                </Field>

                <Field className="w-15">
                  <Input
                    name="cardCVC"
                    dir="ltr"
                    autoComplete="cc-csc"
                    placeholder="CVC"
                  />
                </Field>
              </div>

              {/* Name on Card */}
              <Field>
                <FieldLabel>Name on card</FieldLabel>
                <Input
                  name="cardName"
                  dir="ltr"
                  autoComplete="cc-name"
                  placeholder="John Doe"
                />
              </Field>
            </div>
          </div>
        </div>

        {/* Right Column: Summary */}
        <div className="flex flex-col gap-(--sc-space-9)">
          <SectionHeading alignment="left" size="sm">
            <SectionHeadingTitle>{summaryHeading}</SectionHeadingTitle>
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

          {/* Order Summary */}
          <div className="flex flex-col gap-(--sc-space-4)">
            <div className="flex flex-col gap-(--sc-space-2)">
              {summary.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-(--sc-space-2)"
                >
                  <span>{row.label}</span>
                  <span className="cn-sc-text-lg font-medium">{row.value}</span>
                </div>
              ))}
            </div>

            <Separator />

            <div className="flex items-center justify-between gap-(--sc-space-2)">
              <span className="font-medium">{totalLabel}</span>
              <span className="cn-sc-text-lg font-medium">{total}</span>
            </div>
          </div>

          {/* Confirm Order Button */}
          <Button type="submit" disabled={submitDisabled}>
            {submitLabel}
          </Button>
        </div>
      </div>
    </form>
  );
}

const VISUALLY_HIDDEN =
  "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0";

const countries = {
  au: "Australia",
  us: "United States",
  vn: "Viet Nam",
};

function SelectAccessibilityFix({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new MutationObserver(() => {
      const element = containerRef.current?.querySelector(`select[name="${name}"]`);
      if (element) {
        // Inline, so it stays hidden where the sr-only class is unavailable or renamed.
        element.setAttribute("style", VISUALLY_HIDDEN);
        observer.disconnect();
      }
    });

    observer.observe(containerRef.current, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [name]);

  return <div ref={containerRef}>{children}</div>;
}

const CART_ITEMS: Checkout1Item[] = [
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

/** Card fields stay in the form: collect payment through your provider, never from these values. */
const isCardField = (name: string) => name.startsWith("card");
