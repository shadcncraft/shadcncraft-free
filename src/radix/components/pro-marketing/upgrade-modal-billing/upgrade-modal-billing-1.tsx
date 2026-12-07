"use client";

import { useId } from "react";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/radix/ui/field";
import { RadioGroup, RadioGroupItem } from "@/radix/ui/radio-group";

export type UpgradeBillingPeriod = "monthly" | "yearly";

export function UpgradeModalBilling1({
  value,
  onValueChange,
  monthlyPrice,
  yearlyPrice,
  monthlyDescription,
  yearlyDescription,
  currencySymbol = "$",
  disabled,
}: {
  value: UpgradeBillingPeriod;
  onValueChange: (value: UpgradeBillingPeriod) => void;
  monthlyPrice: number;
  yearlyPrice: number;
  monthlyDescription?: string;
  yearlyDescription?: string;
  /** Shown before each price. */
  currencySymbol?: string;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <RadioGroup
      aria-label="Billing period"
      value={value}
      disabled={disabled}
      onValueChange={(next) => onValueChange(next as UpgradeBillingPeriod)}
      className="grid grid-cols-2 items-stretch gap-(--sc-space-4)"
    >
      {(["monthly", "yearly"] as const).map((period) => (
        <FieldLabel key={period} htmlFor={`${id}-${period}`} className="min-w-0">
          <Field orientation="horizontal" className="h-full">
            <RadioGroupItem id={`${id}-${period}`} value={period} />
            <FieldContent className="min-w-0">
              <FieldTitle>{period === "monthly" ? "Monthly" : "Yearly"}</FieldTitle>
              <FieldDescription>
                {period === "monthly"
                  ? `${currencySymbol}${monthlyPrice} /mo`
                  : `${currencySymbol}${yearlyPrice} /y (was ${currencySymbol}${monthlyPrice * 12})`}
                {(period === "monthly" ? monthlyDescription : yearlyDescription) && (
                  <>
                    <br />
                    {period === "monthly" ? monthlyDescription : yearlyDescription}
                  </>
                )}
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      ))}
    </RadioGroup>
  );
}
