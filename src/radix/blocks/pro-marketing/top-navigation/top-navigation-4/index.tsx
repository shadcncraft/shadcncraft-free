"use client";

import { useRef, useState } from "react";

import { cn } from "@/radix/lib/utils";
import { MenuToggleIcon } from "@/radix/blocks/pro-marketing/top-navigation/top-navigation-4/components/menu-toggle-icon";
import { useClickOutside } from "@/radix/hooks/use-click-outside";
import { useIsMobile } from "@/radix/hooks/use-shadcncraft-mobile";
import { Button } from "@/radix/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/radix/ui/navigation-menu";
import {
  MobileNavigationMenu,
  MobileNavigationMenuContent,
  MobileNavigationMenuItem,
  MobileNavigationMenuLink,
  MobileNavigationMenuList,
  MobileNavigationMenuTrigger,
  mobileNavigationMenuTriggerStyle,
} from "@/radix/ui/pro-marketing/mobile-navigation-menu";
import { PlaceholderLogo } from "@/radix/ui/pro-marketing/placeholder-logo";
import { IconPlaceholder } from "@/icons/icon-placeholder";

// Defaults to Tailwind's md: breakpoint.
// Change to 1024 + use lg: classes for 1024px breakpoint or whatever breakpoint you want to use
const MOBILE_BREAKPOINT = 768;

export type TopNavigation4Props = {
  /** Extra classes for the root element. */
  className?: string;
  /** Text wordmark shown instead of the placeholder logo. */
  brandName?: string;
  /** Logo image; takes precedence over brandName. */
  logoSrc?: string;
  logoAlt?: string;
  /** Where the logo links to. */
  homeHref?: string;
  /** The link matching this href is marked active. */
  currentHref?: string;
  items?: TopNavigation4Item[];
  /** Outline (or ghost) button; "" hides it. */
  secondaryLabel?: string;
  /** Solid button; "" hides it. */
  primaryLabel?: string;
  onSecondaryAction?: () => void;
  secondaryDisabled?: boolean;
  onPrimaryAction?: () => void;
  primaryDisabled?: boolean;
};

export function TopNavigation4({
  className,
  brandName,
  logoSrc,
  logoAlt,
  homeHref = "/",
  currentHref = "/pathname",
  items = DEFAULT_ITEMS,
  secondaryLabel = "Login",
  primaryLabel = "Get started",
  onSecondaryAction,
  secondaryDisabled,
  onPrimaryAction,
  primaryDisabled,
}: TopNavigation4Props) {
  const actions = {
    secondaryLabel,
    primaryLabel,
    onSecondaryAction,
    secondaryDisabled,
    onPrimaryAction,
    primaryDisabled,
  };
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const navigationContainerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile(MOBILE_BREAKPOINT);

  useClickOutside(navigationContainerRef, () => {
    if (isMobile && isMenuOpen) {
      setIsMenuOpen(false);
    }
  });

  return (
    // To make this a sticky navigation, you can add `sticky top-0 z-50` classes to the parent div
    <div
      className={cn(
        "relative z-50 w-full bg-background/90 py-(--sc-space-5) backdrop-blur transition-all ease-in-out",
        className
      )}
      role="navigation"
      aria-label="Website top navigation"
      ref={navigationContainerRef}
    >
      <div className="relative mx-auto flex max-w-7xl flex-col px-(--sc-space-6) md:flex-row md:items-center md:justify-center lg:gap-(--sc-space-8) lg:px-(--sc-space-8)">
        {/* Logo and Toggle Mobile Nav Button */}
        <div className="flex items-center justify-between">
          {/* Replace with actual logo */}
          <a href={homeHref} aria-label="Go to home page">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={logoAlt ?? brandName ?? ""}
                className="h-6 w-auto"
              />
            ) : brandName ? (
              <span className="cn-sc-text-base font-semibold tracking-tight text-nowrap">
                {brandName}
              </span>
            ) : (
              <PlaceholderLogo />
            )}
          </a>

          {/* Toggle Mobile Nav Button - Visible on screen sizes < 768px */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden max-sm:size-10"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
          >
            <MenuToggleIcon open={isMenuOpen} />
          </Button>
        </div>

        {/* Desktop Navigation - Visible on screen sizes â‰¥ 768px */}
        <div className="hidden md:contents">
          <DesktopNavigation items={items} currentHref={currentHref} />
          <ActionButtons {...actions} />
        </div>

        {/* Mobile Navigation - Visible on screen sizes < 768px */}
        <div
          className={cn(
            "grid transition-all duration-300 ease-in-out md:hidden",
            isMenuOpen
              ? "grid-rows-[1fr] pt-(--sc-space-6) pb-(--sc-space-1) opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          )}
        >
          <div
            className={cn(isMenuOpen ? "overflow-visible" : "overflow-hidden")}
            inert={!isMenuOpen || undefined}
            aria-hidden={!isMenuOpen}
          >
            <div className="flex flex-col gap-(--sc-space-9)">
              <MobileNavigation
                items={items}
                currentHref={currentHref}
                onNavigate={() => setIsMenuOpen(false)}
              />
              <ActionButtons {...actions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type ActionButtonsProps = {
  secondaryLabel?: string;
  primaryLabel?: string;
  onSecondaryAction?: () => void;
  secondaryDisabled?: boolean;
  onPrimaryAction?: () => void;
  primaryDisabled?: boolean;
};

function ActionButtons({
  secondaryLabel,
  primaryLabel,
  onSecondaryAction,
  secondaryDisabled,
  onPrimaryAction,
  primaryDisabled,
}: ActionButtonsProps) {
  return (
    <div className="flex flex-col gap-(--sc-space-2) md:flex-row">
      {secondaryLabel && (
        <Button
          variant="ghost"
          className="w-full md:w-fit"
          onClick={onSecondaryAction}
          disabled={secondaryDisabled}
        >
          {secondaryLabel}
        </Button>
      )}
      {primaryLabel && (
        <Button
          className="w-full md:w-fit"
          onClick={onPrimaryAction}
          disabled={primaryDisabled}
        >
          {primaryLabel}
        </Button>
      )}
    </div>
  );
}

function DesktopNavigation({
  items,
  currentHref,
}: {
  items: TopNavigation4Item[];
  currentHref?: string;
}) {
  return (
    <NavigationMenu className="rounded-(--sc-radius-card) border p-(--sc-space-1_5) shadow-sm">
      <NavigationMenuList>
        {items.map((item, index) => {
          // Replace with actual active link detection
          const isActive = item.href === currentHref;
          return (
            <NavigationMenuItem key={index}>
              {item.children && item.children.length > 0 ? (
                <>
                  <NavigationMenuTrigger className="bg-transparent">
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-75 max-w-3xl gap-(--sc-space-1) lg:w-100">
                      {item.children.map((child, index) => {
                        // Replace with actual active link detection
                        const childIsActive = child.href === currentHref;
                        return (
                          <NavigationMenuLink key={index} active={childIsActive} asChild>
                            <CustomNavLink
                              label={child.label}
                              description={child.description}
                              href={child.href}
                              icon={child.icon}
                              className="flex flex-row items-start gap-(--sc-space-2)"
                            />
                          </NavigationMenuLink>
                        );
                      })}
                    </div>
                  </NavigationMenuContent>
                </>
              ) : (
                <NavigationMenuLink
                  className={cn(navigationMenuTriggerStyle(), "bg-transparent")}
                  active={isActive}
                  asChild
                >
                  {/* Replace with your actual link component or whatever alternative your framework provides */}
                  <a href={item.href} className="flex items-center gap-(--sc-space-2)">
                    {item.icon}
                    {item.label}
                  </a>
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function MobileNavigation({
  items,
  currentHref,
  onNavigate,
}: {
  items: TopNavigation4Item[];
  currentHref?: string;
  /** Closes the menu after a link is followed, so #anchor links reveal the page. */
  onNavigate: () => void;
}) {
  return (
    <MobileNavigationMenu mode="single">
      <MobileNavigationMenuList>
        {items.map((item, i) => {
          // Replace with actual active link detection
          const isActive = item.href === currentHref;
          return (
            <MobileNavigationMenuItem key={i} value={item.label}>
              {item.children && item.children.length > 0 ? (
                <>
                  <MobileNavigationMenuTrigger>{item.label}</MobileNavigationMenuTrigger>
                  <MobileNavigationMenuContent>
                    {item.children.map((child, index) => {
                      // Replace with actual active link detection
                      const childIsActive = child.href === currentHref;
                      return (
                        <MobileNavigationMenuLink
                          key={index}
                          active={childIsActive}
                          asChild
                        >
                          <CustomNavLink
                            label={child.label}
                            description={child.description}
                            href={child.href}
                            icon={child.icon}
                            className="flex flex-row items-start gap-(--sc-space-2)"
                            onClick={onNavigate}
                          />
                        </MobileNavigationMenuLink>
                      );
                    })}
                  </MobileNavigationMenuContent>
                </>
              ) : (
                <MobileNavigationMenuLink
                  className={cn(mobileNavigationMenuTriggerStyle())}
                  active={isActive}
                  asChild
                >
                  {/* Replace with your actual link component or whatever alternative your framework provides */}
                  <a
                    href={item.href}
                    className="flex items-center gap-(--sc-space-2)"
                    onClick={onNavigate}
                  >
                    {item.icon}
                    {item.label}
                  </a>
                </MobileNavigationMenuLink>
              )}
            </MobileNavigationMenuItem>
          );
        })}
      </MobileNavigationMenuList>
    </MobileNavigationMenu>
  );
}

function CustomNavLink({
  className,
  label,
  description,
  icon,
  href,
  ...props
}: React.ComponentProps<"a"> & {
  label: string;
  description?: string;
  icon?: React.ReactNode;
}) {
  return (
    // You can replace <a> with Next.js Link component or whatever alternative your framework provides
    <a href={href} className={cn("relative", className)} {...props}>
      <div
        className="mt-(--sc-space-0_5) [&>svg:not([class*='text-'])]:text-foreground"
        aria-hidden="true"
      >
        {icon}
      </div>
      <div className="flex flex-col gap-(--sc-space-1)">
        <span className="truncate cn-sc-text-sm font-medium">{label}</span>
        {description && (
          <span className="cn-sc-text-sm text-muted-foreground">{description}</span>
        )}
      </div>
    </a>
  );
}

export type TopNavigation4Item =
  | {
      label: string;
      description?: string;
      href: string;
      icon?: React.ReactNode;
      children: TopNavigation4Item[];
    }
  | {
      label: string;
      description?: string;
      href: string;
      icon?: React.ReactNode;
      children?: never;
    };

const DEFAULT_ITEMS: TopNavigation4Item[] = [
  {
    label: "Products",
    href: "",
    children: [
      {
        label: "AI",
        description: "Generate insights and recommendations",
        href: "#",
        icon: (
          <IconPlaceholder
            lucide="Sparkles"
            tabler="IconSparkles"
            hugeicons="SparklesIcon"
            phosphor="SparkleIcon"
            remixicon="RiSparklingLine"
          />
        ),
      },
      {
        label: "Performance",
        description: "Lightning-fast load times",
        href: "#",
        icon: (
          <IconPlaceholder
            lucide="Activity"
            tabler="IconActivity"
            hugeicons="Activity01Icon"
            phosphor="ActivityIcon"
            remixicon="RiPulseLine"
          />
        ),
      },
      {
        label: "Security",
        description: "Keep your data safe and secure",
        href: "#",
        icon: (
          <IconPlaceholder
            lucide="Lock"
            tabler="IconLock"
            hugeicons="SquareLock01Icon"
            phosphor="LockIcon"
            remixicon="RiLockLine"
          />
        ),
      },
      {
        label: "Customer Support",
        description: "Get help when you need it",
        href: "#",
        icon: (
          <IconPlaceholder
            lucide="Headset"
            tabler="IconHeadset"
            hugeicons="HeadsetIcon"
            phosphor="HeadsetIcon"
            remixicon="RiHeadphoneLine"
          />
        ),
      },
    ],
  },
  {
    label: "Solutions",
    href: "",
    children: [
      {
        label: "Marketplace",
        description: "Find and buy AI tools",
        href: "#",
        icon: (
          <IconPlaceholder
            lucide="ShoppingBag"
            tabler="IconShoppingBag"
            hugeicons="ShoppingBag01Icon"
            phosphor="ShoppingBagIcon"
            remixicon="RiShoppingBag3Line"
          />
        ),
      },
      {
        label: "Guides",
        description: "Learn how to use AI tools",
        href: "#",
        icon: (
          <IconPlaceholder
            lucide="Compass"
            tabler="IconCompass"
            hugeicons="Compass01Icon"
            phosphor="CompassIcon"
            remixicon="RiCompassLine"
          />
        ),
      },
      {
        label: "API Integration",
        description: "Integrate AI tools into your app",
        href: "#",
        icon: (
          <IconPlaceholder
            lucide="CircuitBoard"
            tabler="IconCpu"
            hugeicons="CpuIcon"
            phosphor="CircuitryIcon"
            remixicon="RiCpuLine"
          />
        ),
      },
      {
        label: "Partnerships",
        description: "Partner with us to grow your business",
        href: "#",
        icon: (
          <IconPlaceholder
            lucide="Handshake"
            tabler="IconHeartHandshake"
            hugeicons="Handshake"
            phosphor="HandshakeIcon"
            remixicon="RiHandHeartLine"
          />
        ),
      },
    ],
  },
  {
    label: "Pricing",
    href: "#",
  },
  {
    label: "Company",
    href: "#",
  },
];
