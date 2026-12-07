"use client";

import { useRef, useState } from "react";

import { cn } from "@/radix/lib/utils";
import { MenuToggleIcon } from "@/radix/blocks/pro-marketing/top-navigation/top-navigation-5/components/menu-toggle-icon";
import { useClickOutside } from "@/radix/hooks/use-click-outside";
import { useIsMobile } from "@/radix/hooks/use-shadcncraft-mobile";
import { Button } from "@/radix/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/radix/ui/navigation-menu";
import {
  MobileNavigationMenu,
  MobileNavigationMenuItem,
  MobileNavigationMenuLink,
  MobileNavigationMenuList,
  mobileNavigationMenuTriggerStyle,
} from "@/radix/ui/pro-marketing/mobile-navigation-menu";
import { PlaceholderLogo } from "@/radix/ui/pro-marketing/placeholder-logo";

// Defaults to Tailwind's md: breakpoint.
// Change to 1024 + use lg: classes for 1024px breakpoint or whatever breakpoint you want to use
const MOBILE_BREAKPOINT = 768;

export type TopNavigation5Props = {
  /** Text wordmark shown instead of the placeholder logo. */
  brandName?: string;
  /** Logo image; takes precedence over brandName. */
  logoSrc?: string;
  logoAlt?: string;
  /** Where the logo links to. */
  homeHref?: string;
  /** The link matching this href is marked active. */
  currentHref?: string;
  items?: TopNavigation5Item[];
  /** Outline button; "" hides it. */
  actionLabel?: string;
  onAction?: () => void;
  actionDisabled?: boolean;
};

export function TopNavigation5({
  brandName,
  logoSrc,
  logoAlt,
  homeHref = "/",
  currentHref = "/pathname",
  items = DEFAULT_ITEMS,
  actionLabel = "Login",
  onAction,
  actionDisabled,
}: TopNavigation5Props) {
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
      className="relative z-50 w-full bg-background py-3.5 transition-all ease-in-out"
      role="navigation"
      aria-label="Website top navigation"
      ref={navigationContainerRef}
    >
      <div className="relative mx-auto flex max-w-7xl flex-col justify-between px-(--sc-space-6) md:flex-row lg:gap-(--sc-space-10) lg:px-(--sc-space-10)">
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
          <ActionButtons
            label={actionLabel}
            onAction={onAction}
            disabled={actionDisabled}
          />
        </div>

        {/* Mobile Navigation - Visible on screen sizes < 768px */}
        <div
          className={cn(
            "grid transition-all duration-300 ease-in-out md:hidden",
            isMenuOpen
              ? "grid-rows-[1fr] pt-(--sc-space-6) opacity-100"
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
              <ActionButtons
                label={actionLabel}
                onAction={onAction}
                disabled={actionDisabled}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButtons({
  label,
  onAction,
  disabled,
}: {
  label?: string;
  onAction?: () => void;
  disabled?: boolean;
}) {
  if (!label) return null;
  return (
    <div className="flex flex-col gap-(--sc-space-2) md:flex-row">
      <Button
        variant="outline"
        className="w-full md:w-fit"
        onClick={onAction}
        disabled={disabled}
      >
        {label}
      </Button>
    </div>
  );
}

function DesktopNavigation({
  items,
  currentHref,
}: {
  items: TopNavigation5Item[];
  currentHref?: string;
}) {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {items.map((item, index) => {
          // Replace with actual active link detection
          const isActive = item.href === currentHref;
          return (
            <NavigationMenuItem key={index}>
              <NavigationMenuLink
                className={cn(navigationMenuTriggerStyle(), "bg-transparent")}
                active={isActive}
                asChild
              >
                <a href={item.href}>{item.label}</a>
              </NavigationMenuLink>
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
  items: TopNavigation5Item[];
  currentHref?: string;
  /** Closes the menu after a link is followed, so #anchor links reveal the page. */
  onNavigate: () => void;
}) {
  return (
    <MobileNavigationMenu mode="single">
      <MobileNavigationMenuList>
        {items.map((item, index) => {
          // Replace with actual active link detection
          const isActive = item.href === currentHref;
          return (
            <MobileNavigationMenuItem key={index} value={item.label}>
              <MobileNavigationMenuLink
                className={cn(mobileNavigationMenuTriggerStyle())}
                active={isActive}
                asChild
              >
                {/* Replace with your actual link component or whatever alternative your framework provides */}
                <a href={item.href} onClick={onNavigate}>
                  {item.label}
                </a>
              </MobileNavigationMenuLink>
            </MobileNavigationMenuItem>
          );
        })}
      </MobileNavigationMenuList>
    </MobileNavigationMenu>
  );
}

export type TopNavigation5Item = { label: string; href: string };

const DEFAULT_ITEMS: TopNavigation5Item[] = [
  { label: "Products", href: "#" },
  { label: "Solutions", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Company", href: "#" },
];
