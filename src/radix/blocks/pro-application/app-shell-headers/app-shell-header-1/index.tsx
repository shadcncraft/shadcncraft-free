"use client";

import * as React from "react";

import { Button } from "@/radix/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/radix/ui/dropdown-menu";
import { Separator } from "@/radix/ui/separator";
import { SidebarTrigger } from "@/radix/ui/sidebar";
import { IconPlaceholder } from "@/icons/icon-placeholder";

const PAGES = ["Home", "Reports", "Audiences", "Automations"];

const FILTERS: { id: string; label: string; group?: string }[] = [
  { id: "unread", label: "Unread only" },
  { id: "assigned", label: "Assigned to me" },
  { id: "archived", label: "Include archived" },
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * A literal, not something derived from today: the server and the client have
 * to agree on the first paint. The presets replace it once one is pressed.
 */
const DEFAULT_RANGE = "Feb 04 - Feb 11 2024";

function formatRange(from: Date, to: Date) {
  const day = (date: Date) =>
    `${MONTHS[date.getMonth()]} ${String(date.getDate()).padStart(2, "0")}`;
  const end = `${day(to)} ${to.getFullYear()}`;
  return from.toDateString() === to.toDateString() ? end : `${day(from)} - ${end}`;
}

function daysAgo(count: number) {
  const date = new Date();
  date.setDate(date.getDate() - count);
  return date;
}

/** Needs a `SidebarProvider` above it: the toggle is a `SidebarTrigger`. */
export function AppShellHeader1({
  pages,
  pathname,
  filters = FILTERS,
  settingsLabel = "Settings",
  onSearch,
  showDataControls = true,
  linkComponent: PageLink = "a",
}: {
  pages?: { title: string; href: string; icon?: React.ReactNode }[];
  pathname?: string;
  filters?: { id: string; label: string; group?: string }[];
  settingsLabel?: string;
  onSearch?: () => void;
  showDataControls?: boolean;
  linkComponent?: React.ElementType;
}) {
  const [page, setPage] = React.useState(PAGES[0]);
  const [range, setRange] = React.useState(DEFAULT_RANGE);
  const [activeFilters, setActiveFilters] = React.useState<string[]>([]);

  function toggleFilter(id: string) {
    setActiveFilters((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  const filtersMenu = (
    <DropdownMenuContent className="min-w-48" align="end">
      {Array.from(new Set(filters.map((filter) => filter.group ?? "Filters"))).map(
        (group) => (
          <React.Fragment key={group}>
            <DropdownMenuGroup>
              <DropdownMenuLabel>{group}</DropdownMenuLabel>
              {filters
                .filter((filter) => (filter.group ?? "Filters") === group)
                .map((filter) => (
                  <DropdownMenuCheckboxItem
                    key={filter.id}
                    checked={activeFilters.includes(filter.id)}
                    onCheckedChange={() => toggleFilter(filter.id)}
                    onSelect={(event) => event.preventDefault()}
                  >
                    {filter.label}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
          </React.Fragment>
        )
      )}
      <DropdownMenuItem
        disabled={activeFilters.length === 0}
        onClick={() => setActiveFilters([])}
      >
        Clear filters
      </DropdownMenuItem>
    </DropdownMenuContent>
  );

  return (
    <header className="@container/header flex h-14 shrink-0 items-center gap-2 border-b bg-background px-(--sc-space-5)">
      <SidebarTrigger />

      <Separator
        orientation="vertical"
        className="data-[orientation=vertical]:h-6 data-[orientation=vertical]:self-center"
      />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost">
            {pages?.find((item) => item.href === pathname)?.title ?? page}
            <IconPlaceholder
              lucide="ChevronsUpDown"
              tabler="IconSelector"
              hugeicons="UnfoldMoreIcon"
              phosphor="CaretUpDownIcon"
              remixicon="RiExpandUpDownLine"
            />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-48" align="start">
          {pages
            ? pages.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <PageLink href={item.href}>
                    {item.icon}
                    {item.title}
                  </PageLink>
                </DropdownMenuItem>
              ))
            : PAGES.map((item) => (
                <DropdownMenuItem key={item} onClick={() => setPage(item)}>
                  {item}
                </DropdownMenuItem>
              ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="flex flex-1 items-center justify-between gap-(--sc-space-2_5) @max-3xl/header:hidden">
        {showDataControls && (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setRange(formatRange(new Date(), new Date()))}
            >
              Today
            </Button>
            <Button
              variant="outline"
              onClick={() => setRange(formatRange(daysAgo(6), new Date()))}
            >
              Last 7 days
            </Button>
            <p aria-live="polite" className="truncate cn-sc-text-sm font-medium">
              {range}
            </p>
          </div>
        )}

        <div className="ms-auto flex items-center gap-(--sc-space-2_5)">
          {showDataControls && (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    Filters
                    <IconPlaceholder
                      lucide="ChevronDown"
                      tabler="IconChevronDown"
                      hugeicons="ArrowDown01Icon"
                      phosphor="CaretDownIcon"
                      remixicon="RiArrowDownSLine"
                    />
                  </Button>
                </DropdownMenuTrigger>
                {filtersMenu}
              </DropdownMenu>

              {/* Inert: settings belong to the app this shell wraps. */}
              <Button variant="outline">{settingsLabel}</Button>
            </>
          )}

          <Button variant="ghost" size="icon" onClick={onSearch}>
            <IconPlaceholder
              lucide="Search"
              tabler="IconSearch"
              hugeicons="Search01Icon"
              phosphor="MagnifyingGlassIcon"
              remixicon="RiSearchLine"
            />
            <span className="sr-only">Search</span>
          </Button>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-end @3xl/header:hidden">
        {onSearch && (
          <Button variant="ghost" size="icon-sm" onClick={onSearch}>
            <IconPlaceholder
              lucide="Search"
              tabler="IconSearch"
              hugeicons="Search01Icon"
              phosphor="MagnifyingGlassIcon"
              remixicon="RiSearchLine"
            />
            <span className="sr-only">Search</span>
          </Button>
        )}
        {showDataControls && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <IconPlaceholder
                  lucide="SlidersHorizontal"
                  tabler="IconAdjustmentsHorizontal"
                  hugeicons="FilterHorizontalIcon"
                  phosphor="FadersHorizontalIcon"
                  remixicon="RiEqualizerLine"
                />
                <span className="sr-only">Filters</span>
              </Button>
            </DropdownMenuTrigger>
            {filtersMenu}
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}
