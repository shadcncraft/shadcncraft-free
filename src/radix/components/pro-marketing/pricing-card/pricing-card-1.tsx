import * as React from "react";

import { cn } from "@/radix/lib/utils";
import { Badge } from "@/radix/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/radix/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/radix/ui/tooltip";
import { IconPlaceholder } from "@/icons/icon-placeholder";

interface PricingCardFeature {
  text: string;
  tooltip?: string;
}

interface PricingCardProps extends React.ComponentProps<typeof Card> {
  mostPopular?: boolean;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  amount: string;
  billingPeriod: string;
  features?: PricingCardFeature[];
  badge?: React.ReactNode;
  button?: React.ReactNode;
  /** Line under the billing period; omit for "Plus local taxes", "" hides it. */
  taxNote?: string;
}

/** Plan icons the pricing blocks pick from by name. */
const pricingCardIcons = {
  star: (
    <IconPlaceholder
      lucide="Star"
      tabler="IconStar"
      hugeicons="StarIcon"
      phosphor="StarIcon"
      remixicon="RiStarLine"
    />
  ),
  users: (
    <IconPlaceholder
      lucide="Users"
      tabler="IconUsers"
      hugeicons="UserGroupIcon"
      phosphor="UsersIcon"
      remixicon="RiGroupLine"
    />
  ),
  building: (
    <IconPlaceholder
      lucide="Building"
      tabler="IconBuilding"
      hugeicons="Building01Icon"
      phosphor="BuildingIcon"
      remixicon="RiBuildingLine"
    />
  ),
  gem: (
    <IconPlaceholder
      lucide="Gem"
      tabler="IconDiamond"
      hugeicons="DiamondIcon"
      phosphor="DiamondIcon"
      remixicon="RiVipDiamondLine"
    />
  ),
};

type PricingCardIcon = keyof typeof pricingCardIcons;

function PricingCard1({
  mostPopular = false,
  className,
  title,
  description,
  icon,
  amount,
  billingPeriod,
  features,
  badge,
  button,
  taxNote,
  ...props
}: PricingCardProps) {
  const badgeContent = React.useMemo(() => {
    // If badge is explicitly provided, use it (can be null to hide)
    if (badge !== undefined) return badge;
    // Default: show "Most Popular" badge if mostPopular is true
    if (mostPopular) return <Badge>Most Popular</Badge>;
    return null;
  }, [badge, mostPopular]);

  return (
    <Card
      data-slot="pricing-card"
      data-most-popular={mostPopular}
      className={cn(
        "@container/pricing-card w-full max-w-xl",
        mostPopular && "border-2 border-primary",
        className
      )}
      {...props}
    >
      {(!!icon || !!badgeContent) && (
        <CardHeader>
          <span className="[&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-primary">
            {icon}
          </span>
          {badgeContent && (
            <CardAction data-slot="pricing-card-badge">{badgeContent}</CardAction>
          )}
        </CardHeader>
      )}

      <CardContent>
        <CardTitle data-slot="pricing-card-title" className="cn-sc-text-lg">
          {title}
        </CardTitle>
        {description && (
          <CardDescription data-slot="pricing-card-description">
            {description}
          </CardDescription>
        )}
      </CardContent>

      <PricingCardPricing>
        <PricingCardAmount>{amount}</PricingCardAmount>
        <PricingCardDetails>
          <PricingCardBillingPeriod>{billingPeriod}</PricingCardBillingPeriod>
          {taxNote !== "" && <PricingCardTax>{taxNote}</PricingCardTax>}
        </PricingCardDetails>
      </PricingCardPricing>

      {button && <PricingCardCTA>{button}</PricingCardCTA>}

      {features && features.length > 0 && (
        <PricingCardFeatures>
          {features.map((feature, index) => (
            <PricingCardFeatureItem key={index}>
              <IconPlaceholder
                lucide="CircleCheck"
                tabler="IconCircleCheck"
                hugeicons="CheckmarkCircle02Icon"
                phosphor="CheckCircleIcon"
                remixicon="RiCheckboxCircleLine"
              />
              <PricingCardFeatureLabel>{feature.text}</PricingCardFeatureLabel>
              {feature.tooltip && (
                <Tooltip>
                  <TooltipTrigger aria-label="More information">
                    <IconPlaceholder
                      lucide="Info"
                      tabler="IconInfoSmall"
                      hugeicons="InformationCircleIcon"
                      phosphor="InfoIcon"
                      remixicon="RiInformationLine"
                      className="size-4 text-muted-foreground opacity-70 hover:opacity-100"
                    />
                  </TooltipTrigger>
                  <TooltipContent>{feature.tooltip}</TooltipContent>
                </Tooltip>
              )}
            </PricingCardFeatureItem>
          ))}
        </PricingCardFeatures>
      )}
    </Card>
  );
}

function PricingCardPricing({
  className,
  ...props
}: React.ComponentProps<typeof CardContent>) {
  return (
    <CardContent
      data-slot="pricing-card-pricing"
      className={cn(
        "group/pricing-card-pricing mt-auto flex flex-wrap gap-(--sc-space-2)",
        className
      )}
      {...props}
    />
  );
}

function PricingCardCTA({
  className,
  ...props
}: React.ComponentProps<typeof CardContent>) {
  return (
    <CardContent
      data-slot="pricing-card-action"
      className={cn("[&>button]:w-full", className)}
      {...props}
    />
  );
}

function PricingCardAmount({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pricing-card-amount"
      className={cn(
        "cn-sc-pricing-card-1-amount self-end cn-sc-text-6xl tabular-nums group-[.flex-col]/pricing-card-pricing:self-auto",
        className
      )}
      {...props}
    />
  );
}

function PricingCardDetails({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="pricing-card-details"
      className={cn(
        "flex flex-col self-end group-[.flex-col]/pricing-card-pricing:self-auto",
        className
      )}
      {...props}
    />
  );
}

function PricingCardBillingPeriod({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pricing-card-billing-period"
      className={cn("cn-sc-pricing-card-1-billing-period cn-sc-text-sm", className)}
      {...props}
    />
  );
}

function PricingCardTax({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pricing-card-tax"
      className={cn("cn-sc-text-sm text-muted-foreground", className)}
      {...props}
    >
      {children ?? "Plus local taxes"}
    </span>
  );
}

function PricingCardFeatures({
  className,
  ...props
}: React.ComponentProps<typeof CardContent>) {
  return (
    <CardContent
      data-slot="pricing-card-features"
      className={cn("flex flex-col items-stretch gap-(--sc-space-3)", className)}
      {...props}
    />
  );
}

function PricingCardFeatureItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="pricing-card-feature-item"
      className={cn(
        "flex gap-(--sc-space-1_5) [&_svg]:mt-1 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

function PricingCardFeatureLabel({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pricing-card-feature-label"
      className={cn("flex-1 cn-sc-text-base", className)}
      {...props}
    />
  );
}

export {
  PricingCard1,
  pricingCardIcons,
  PricingCardAmount,
  PricingCardBillingPeriod,
  PricingCardCTA,
  PricingCardDetails,
  PricingCardFeatureItem,
  PricingCardFeatureLabel,
  PricingCardFeatures,
  PricingCardPricing,
  PricingCardTax,
};
export type { PricingCardFeature, PricingCardIcon, PricingCardProps };
