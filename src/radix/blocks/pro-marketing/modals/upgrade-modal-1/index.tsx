"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/radix/lib/utils";
import {
  PlanNavigation,
  upgradePlans,
} from "@/radix/blocks/pro-marketing/modals/upgrade-modal-1/components/plan-navigation";
import { PricingTable1 } from "@/radix/components/pro-marketing/pricing-table/pricing-table-1";
import {
  UpgradeModalBilling1,
  type UpgradeBillingPeriod,
} from "@/radix/components/pro-marketing/upgrade-modal-billing/upgrade-modal-billing-1";
import { Button } from "@/radix/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/radix/ui/dialog";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type UpgradeModal1Plan = {
  name: string;
  /** Plans are grouped under this label in the plan list. */
  group: string;
  /** Monthly price; null shows "Contact sales" instead of billing options. */
  price: number | null;
  /** One value per comparison row, shown in the target plan's column. */
  values: string[];
};

const defaultPlans: UpgradeModal1Plan[] = upgradePlans.map((plan) => ({
  name: plan.name,
  group: plan.group,
  price: plan.price,
  values: [plan.credits, plan.duration, "Yes", "Yes"],
}));

const defaultComparison = [
  { label: "Credits monthly", current: "10,000" },
  { label: "Avg. output duration", current: "10 mins" },
  { label: "Commercial license", current: "No" },
  { label: "Voice cloning", current: "No" },
];

export function UpgradeModal1({
  defaultOpen = false,
  open,
  onOpenChange,
  trigger,
  triggerLabel = "Explore upgrade plans",
  headerImageSrc = "https://assets.shadcncraft.com/registry/background-textures/texture-2-light.webp",
  headerDarkImageSrc = "https://assets.shadcncraft.com/registry/background-textures/texture-2-dark.webp",
  onUpgrade,
  pricingHref = "/pricing",
  pricingLabel = "Compare all plans →",
  plans = defaultPlans,
  defaultPlan = "Creator",
  eyebrow = "You’re out of credits.",
  heading: headingText,
  currentPlan = "Free",
  comparison = defaultComparison,
  monthlyNote = "First month half price",
  yearlyNote = "2 months free",
  yearlyMonths = 10,
  currencySymbol = "$",
  upgradeDisabled,
}: {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Custom trigger element; null hides the trigger. Overrides triggerLabel. */
  trigger?: ReactNode;
  /** Label of the default trigger button; "" hides it. */
  triggerLabel?: string;
  headerImageSrc?: string;
  headerDarkImageSrc?: string;
  pricingHref?: string;
  pricingLabel?: string;
  onUpgrade?: (selection: { plan: string; billingPeriod: UpgradeBillingPeriod }) => void;
  plans?: UpgradeModal1Plan[];
  /** The plan selected when the dialog first opens. */
  defaultPlan?: string;
  eyebrow?: string;
  /** Replaces "Upgrade to unlock credits & capabilities". */
  heading?: string;
  /** The visitor's current plan, compared against the selected one. */
  currentPlan?: string;
  /** Comparison rows: the current plan's value; each plan's values supply the other column. */
  comparison?: { label: string; current: string }[];
  monthlyNote?: string;
  yearlyNote?: string;
  /** The yearly price is the monthly price times this. */
  yearlyMonths?: number;
  currencySymbol?: string;
  upgradeDisabled?: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [selectedPlan, setSelectedPlan] = useState(defaultPlan);
  const [billingPeriod, setBillingPeriod] = useState<UpgradeBillingPeriod>("monthly");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const menuBack = useRef<HTMLButtonElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const plan = plans.find((item) => item.name === selectedPlan) ?? plans[0];
  const stackedHeading = headingText ?? (
    <>
      Upgrade to unlock
      <br />
      credits &amp; capabilities
    </>
  );

  useEffect(() => {
    if (menuOpen) {
      menuBack.current?.focus();
      restoreFocus.current = true;
    } else if (restoreFocus.current) {
      menuTrigger.current?.focus();
      restoreFocus.current = false;
    }
  }, [menuOpen]);

  function selectPlan(name: string) {
    setSelectedPlan(name);
    setNotice("");
    setMenuOpen(false);
  }

  return (
    <Dialog
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(nextOpen) => {
        onOpenChange?.(nextOpen);
        setMenuOpen(false);
        setNotice("");
      }}
    >
      {trigger !== undefined
        ? trigger !== null && <DialogTrigger asChild>{trigger}</DialogTrigger>
        : triggerLabel && (
            <DialogTrigger asChild>
              <Button>{triggerLabel}</Button>
            </DialogTrigger>
          )}
      {/* The explicit dialog height supports size queries. Below 36rem, scroll content and billing together; the outer scroller also protects taller layouts when billing wraps. */}
      <DialogContent
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          heading.current?.focus({ preventScroll: true });
        }}
        showCloseButton={false}
        className="[container-type:size] flex h-dvh max-w-none flex-col gap-0 overflow-hidden p-0 sm:max-w-none lg:h-150 lg:max-h-[calc(100dvh-2rem)] lg:max-w-210 max-lg:rounded-none max-lg:ring-0"
      >
        <DialogTitle ref={heading} tabIndex={-1} className="sr-only outline-none">
          {headingText ?? "Upgrade to unlock credits and capabilities"}
        </DialogTitle>
        <DialogDescription className="sr-only">
          Compare plans and choose your billing period. All prices shown are illustrative.
        </DialogDescription>

        {menuOpen && (
          <div className="flex min-h-0 flex-1 flex-col gap-(--sc-space-8) overflow-y-auto bg-sidebar p-(--sc-space-8) text-sidebar-foreground lg:hidden">
            <Button
              ref={menuBack}
              variant="link"
              className="w-fit p-0"
              onClick={() => setMenuOpen(false)}
            >
              <span aria-hidden className="inline-block rtl:-scale-x-100">
                ←
              </span>{" "}
              Back to {selectedPlan}
            </Button>
            <div>
              <p className="cn-sc-text-lg text-muted-foreground">{eyebrow}</p>
              <h2 className="cn-sc-text-xl font-medium">{stackedHeading}</h2>
            </div>
            <PlanNavigation
              plans={plans}
              selectedPlan={selectedPlan}
              onSelect={selectPlan}
            />
            <Button asChild variant="link" className="mt-auto w-fit p-0">
              <a href={pricingHref}>{pricingLabel}</a>
            </Button>
          </div>
        )}
        <div className={cn("min-h-0 flex-1", menuOpen ? "hidden lg:flex" : "flex")}>
          <aside className="hidden w-69 shrink-0 flex-col gap-(--sc-space-8) overflow-y-auto bg-sidebar p-(--sc-space-8) text-sidebar-foreground lg:flex">
            <div>
              <p className="cn-sc-text-lg text-muted-foreground">{eyebrow}</p>
              <h2 className="cn-sc-text-xl font-medium">{stackedHeading}</h2>
            </div>
            <PlanNavigation
              plans={plans}
              selectedPlan={selectedPlan}
              onSelect={selectPlan}
            />
            <Button asChild variant="link" className="w-fit p-0">
              <a href={pricingHref}>{pricingLabel}</a>
            </Button>
          </aside>
          <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto bg-background text-foreground">
            <div
              className={cn(
                "relative flex h-37 shrink-0 flex-col justify-end gap-(--sc-space-1) overflow-hidden bg-muted p-(--sc-space-8) lg:h-49",
                headerImageSrc && "text-white"
              )}
            >
              {/* Artwork and overlaid labels retain their colours across themes. */}
              {headerImageSrc && (
                <>
                  <img
                    src={headerImageSrc}
                    alt=""
                    className="absolute inset-0 size-full object-cover dark:hidden"
                  />
                  <img
                    src={headerDarkImageSrc}
                    alt=""
                    className="absolute inset-0 hidden size-full object-cover dark:block"
                  />
                </>
              )}
              <p className="relative cn-sc-text-sm">Upgrade to</p>
              <p className="relative cn-sc-text-3xl">{selectedPlan}</p>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-(--sc-space-8) overflow-y-auto overscroll-contain p-(--sc-space-8) [@container_(max-height:36rem)]:flex-none [@container_(max-height:36rem)]:overflow-visible">
              <div className="flex flex-col gap-(--sc-space-4) lg:hidden">
                <div>
                  <p className="cn-sc-text-lg text-muted-foreground">{eyebrow}</p>
                  <h2 className="cn-sc-text-xl font-medium">
                    {headingText ?? "Upgrade to unlock credits & capabilities"}
                  </h2>
                </div>
                <Button
                  ref={menuTrigger}
                  variant="outline"
                  className="w-full"
                  onClick={() => setMenuOpen(true)}
                >
                  {selectedPlan} · Change plan
                </Button>
              </div>
              <PricingTable1
                currentPlan={currentPlan}
                targetPlan={selectedPlan}
                rows={comparison.map((row, index) => ({
                  ...row,
                  target: plan.values[index] ?? "",
                }))}
              />
              <Button asChild variant="link" className="w-fit p-0 lg:hidden">
                <a href={pricingHref}>{pricingLabel}</a>
              </Button>
            </div>
            <div
              className="flex shrink-0 flex-col gap-(--sc-space-4) p-(--sc-space-8) pt-0"
              data-slot="upgrade-footer"
            >
              {plan.price !== null && (
                <UpgradeModalBilling1
                  value={billingPeriod}
                  onValueChange={(value) => {
                    setBillingPeriod(value);
                    setNotice("");
                  }}
                  monthlyPrice={plan.price}
                  yearlyPrice={plan.price * yearlyMonths}
                  monthlyDescription={monthlyNote || undefined}
                  yearlyDescription={yearlyNote || undefined}
                  currencySymbol={currencySymbol}
                />
              )}
              <Button
                className="w-full"
                disabled={upgradeDisabled}
                onClick={() => {
                  if (onUpgrade) onUpgrade({ plan: selectedPlan, billingPeriod });
                  else
                    setNotice(
                      `Demo: ${selectedPlan}${plan.price === null ? " inquiry" : `, billed ${billingPeriod}`} selected. Connect your checkout to continue.`
                    );
                }}
              >
                {plan.price === null ? "Contact sales" : `Upgrade to ${selectedPlan}`}
              </Button>
              <p
                role="status"
                className={cn(
                  "cn-sc-text-sm text-muted-foreground",
                  !notice && "sr-only"
                )}
              >
                {notice}
              </p>
            </div>
          </div>
        </div>
        <DialogClose asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            className={cn(
              "absolute end-(--sc-space-4) top-(--sc-space-4) [@container_(max-height:36rem)]:bg-background [@container_(max-height:36rem)]:text-foreground [@container_(max-height:36rem)]:hover:bg-muted [@container_(max-height:36rem)]:hover:text-foreground",
              headerImageSrc &&
                (menuOpen
                  ? "lg:text-white lg:hover:bg-white/20 lg:hover:text-white"
                  : "text-white hover:bg-white/20 hover:text-white")
            )}
          >
            <IconPlaceholder
              lucide="XIcon"
              tabler="IconX"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              remixicon="RiCloseLine"
            />
            <span className="sr-only">Close upgrade plans</span>
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
