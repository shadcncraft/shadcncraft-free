"use client";

import { Fragment } from "react";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/radix/ui/breadcrumb";
import { Button } from "@/radix/ui/button";
import { Input } from "@/radix/ui/input";
import { Separator } from "@/radix/ui/separator";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Header1Props = {
  /** Links between the home icon and the current page. */
  breadcrumbs?: { label: string; href: string }[];
  /** An ellipsis before the current page, for a collapsed trail. */
  showEllipsis?: boolean;
  currentPage?: string;
  homeHref?: string;
  /** Accessible name for the home link. */
  homeLabel?: string;
  /** The mobile back button replaces the breadcrumbs below md. */
  backLabel?: string;
  onBack?: () => void;
  backDisabled?: boolean;
  heading?: string;
  primaryLabel?: string;
  /** "" hides the outline button. */
  secondaryLabel?: string;
  /** "" hides the ghost button (always hidden on mobile). */
  tertiaryLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  onTertiaryAction?: () => void;
  primaryDisabled?: boolean;
  secondaryDisabled?: boolean;
  tertiaryDisabled?: boolean;
  searchPlaceholder?: string;
  /** Accessible name for the search field. */
  searchLabel?: string;
  /** Controlled search value; omit to leave the field uncontrolled. */
  search?: string;
  onSearchChange?: (value: string) => void;
};

export function Header1({
  breadcrumbs = [{ label: "Profile", href: "#" }],
  showEllipsis = true,
  currentPage = "Notifications",
  homeHref = "#",
  homeLabel,
  backLabel = "Back",
  onBack,
  backDisabled,
  heading = "Page title",
  primaryLabel = "Default",
  secondaryLabel = "Outline",
  tertiaryLabel = "Ghost",
  onPrimaryAction,
  onSecondaryAction,
  onTertiaryAction,
  primaryDisabled,
  secondaryDisabled,
  tertiaryDisabled,
  searchPlaceholder = "Search...",
  searchLabel,
  search,
  onSearchChange,
}: Header1Props) {
  return (
    <header className="flex flex-col gap-(--sc-space-5) p-(--sc-space-5) lg:p-(--sc-space-9)">
      {/* Navigation: Breadcrumbs / Back Button */}
      <div>
        {/* Desktop Breadcrumbs */}
        <Breadcrumb className="max-md:hidden">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href={homeHref} aria-label={homeLabel}>
                <IconPlaceholder
                  lucide="HomeIcon"
                  tabler="IconHome"
                  hugeicons="Home01Icon"
                  phosphor="HouseIcon"
                  remixicon="RiHomeLine"
                  className="size-4"
                />
              </BreadcrumbLink>
            </BreadcrumbItem>
            {breadcrumbs.map((crumb, index) => (
              <Fragment key={index}>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
                </BreadcrumbItem>
              </Fragment>
            ))}
            {showEllipsis && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbEllipsis className="size-5" />
              </>
            )}
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{currentPage}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Mobile Back Button */}
        <Button
          variant="link"
          className="h-5 w-fit px-0! md:hidden"
          onClick={onBack}
          disabled={backDisabled}
        >
          <IconPlaceholder
            lucide="ArrowLeft"
            className="rtl:-scale-x-100"
            tabler="IconArrowLeft"
            hugeicons="ArrowLeft01Icon"
            phosphor="ArrowLeftIcon"
            remixicon="RiArrowLeftLine"
          />
          {backLabel}
        </Button>
      </div>

      {/* Title + Actions */}
      <div className="flex flex-col gap-(--sc-space-4) md:flex-row md:items-end-safe">
        <h1 className="cn-sc-text-xl font-semibold tracking-tight text-balance md:cn-sc-text-2xl">
          {heading}
        </h1>

        <div className="flex flex-col gap-(--sc-space-4) md:flex-row md:items-center md:gap-(--sc-space-2_5)">
          <div className="flex shrink-0 flex-col gap-(--sc-space-2_5) md:flex-row-reverse md:items-center max-md:w-full">
            <Button
              variant="default"
              onClick={onPrimaryAction}
              disabled={primaryDisabled}
            >
              {primaryLabel}
            </Button>
            {secondaryLabel && (
              <Button
                variant="outline"
                onClick={onSecondaryAction}
                disabled={secondaryDisabled}
              >
                {secondaryLabel}
              </Button>
            )}
            {tertiaryLabel && (
              <Button
                variant="ghost"
                className="max-md:hidden"
                onClick={onTertiaryAction}
                disabled={tertiaryDisabled}
              >
                {tertiaryLabel}
              </Button>
            )}
          </div>
          <Input
            placeholder={searchPlaceholder}
            className="w-full shrink-0 md:w-fit"
            aria-label={searchLabel}
            {...(search !== undefined && {
              value: search,
              onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
                onSearchChange?.(event.target.value),
            })}
          />
        </div>
      </div>

      <Separator className="max-md:hidden" />
    </header>
  );
}
