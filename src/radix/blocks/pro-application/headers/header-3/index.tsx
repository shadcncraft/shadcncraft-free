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
import { Tabs, TabsList, TabsTrigger } from "@/radix/ui/tabs";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Header3Props = {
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
  searchPlaceholder?: string;
  /** Accessible name for the search field. */
  searchLabel?: string;
  /** Controlled search value; omit to leave the field uncontrolled. */
  search?: string;
  onSearchChange?: (value: string) => void;
  tabs?: { value: string; label: string }[];
  /** Controlled selected tab value; omit to start on the first tab. */
  selectedTab?: string;
  onTabChange?: (value: string) => void;
  tabsDisabled?: boolean;
};

export function Header3({
  breadcrumbs = [{ label: "Profile", href: "#" }],
  showEllipsis = true,
  currentPage = "Notifications",
  homeHref = "#",
  homeLabel,
  backLabel = "Back",
  onBack,
  backDisabled,
  heading = "Page title",
  searchPlaceholder = "Search...",
  searchLabel,
  search,
  onSearchChange,
  tabs = [
    { value: "notifications", label: "Notifications" },
    { value: "projects", label: "Projects" },
    { value: "billing", label: "Billing" },
    { value: "profile", label: "Profile" },
  ],
  selectedTab,
  onTabChange,
  tabsDisabled,
}: Header3Props) {
  return (
    <header className="flex flex-col gap-(--sc-space-4) p-(--sc-space-5) lg:gap-(--sc-space-5) lg:p-(--sc-space-9)">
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

      <div className="flex flex-col gap-(--sc-space-4) lg:gap-(--sc-space-5)">
        {/* Title + Actions */}
        <div className="flex flex-col gap-(--sc-space-4) md:flex-row md:items-end-safe md:justify-between">
          <h1 className="cn-sc-text-xl font-semibold tracking-tight text-balance md:cn-sc-text-2xl">
            {heading}
          </h1>

          <Input
            placeholder={searchPlaceholder}
            className="hidden w-fit shrink-0 md:block"
            aria-label={searchLabel}
            {...(search !== undefined && {
              value: search,
              onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
                onSearchChange?.(event.target.value),
            })}
          />
        </div>

        {/* Tabs */}
        <Tabs
          value={selectedTab}
          onValueChange={onTabChange}
          defaultValue={tabs[0]?.value}
        >
          <TabsList>
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} disabled={tabsDisabled}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <Separator />
    </header>
  );
}
