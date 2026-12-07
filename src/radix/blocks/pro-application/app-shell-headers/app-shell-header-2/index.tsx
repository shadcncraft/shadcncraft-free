"use client";

import * as React from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/radix/ui/breadcrumb";
import { Button } from "@/radix/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/radix/ui/dropdown-menu";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/radix/ui/input-group";
import { Kbd } from "@/radix/ui/kbd";
import { Separator } from "@/radix/ui/separator";
import { SidebarTrigger } from "@/radix/ui/sidebar";
import { IconPlaceholder } from "@/icons/icon-placeholder";

const FACETS = [
  {
    id: "status",
    label: "Status",
    options: ["Backlog", "Todo", "In progress", "Done", "Canceled"],
  },
  { id: "priority", label: "Priority", options: ["Low", "Medium", "High", "Urgent"] },
  {
    id: "date",
    label: "Date",
    options: ["Today", "Last 7 days", "Last 30 days", "This quarter"],
  },
];

/** The design draws Date set and the rest empty. Start from `{}` to open clean. */
const INITIAL_FACETS: Record<string, string[]> = { date: ["Last 7 days"] };

/** Needs a `SidebarProvider` above it: the toggle is a `SidebarTrigger`. */
export type AppShellHeader2Props = {
  /** The parent section in the breadcrumb (hidden on narrow headers). */
  section?: string;
  sectionHref?: string;
  currentPage?: string;
};

export function AppShellHeader2({
  section = "Platform",
  sectionHref = "#",
  currentPage = "Home",
}: AppShellHeader2Props = {}) {
  const [selected, setSelected] = React.useState(INITIAL_FACETS);

  function toggleOption(facetId: string, option: string) {
    setSelected((current) => {
      const options = current[facetId] ?? [];
      const next = options.includes(option)
        ? options.filter((item) => item !== option)
        : [...options, option];

      // Drop the key, so `hasFilters` stays a check on the object alone.
      if (next.length === 0) {
        const { [facetId]: _removed, ...rest } = current;
        return rest;
      }

      return { ...current, [facetId]: next };
    });
  }

  const hasFilters = Object.keys(selected).length > 0;

  function facetMenu(facet: (typeof FACETS)[number]) {
    return (
      <DropdownMenuContent className="min-w-44" align="start">
        {/* Base UI resolves the label against this group and throws without it. */}
        <DropdownMenuGroup>
          <DropdownMenuLabel>{facet.label}</DropdownMenuLabel>
          {facet.options.map((option) => (
            <DropdownMenuCheckboxItem
              key={option}
              checked={selected[facet.id]?.includes(option) ?? false}
              onCheckedChange={() => toggleOption(facet.id, option)}
              onSelect={(event) => event.preventDefault()}
            >
              {option}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    );
  }

  return (
    <header className="@container/shell-header flex h-14 shrink-0 items-center gap-2 border-b bg-background px-(--sc-space-5)">
      <SidebarTrigger />

      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="@max-3xl/shell-header:hidden">
            <BreadcrumbLink href={sectionHref}>{section}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="@max-3xl/shell-header:hidden" />
          <BreadcrumbItem>
            <BreadcrumbPage>{currentPage}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Separator
        orientation="vertical"
        className="data-[orientation=vertical]:h-6 data-[orientation=vertical]:self-center"
      />

      <div className="flex flex-1 items-center gap-2 @max-3xl/shell-header:hidden">
        <span className="cn-sc-text-sm font-medium">Filter</span>

        {FACETS.map((facet) => {
          const isSet = (selected[facet.id]?.length ?? 0) > 0;

          return (
            <DropdownMenu key={facet.id}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={isSet ? "secondary" : "outline"}
                  className={isSet ? undefined : "border-dashed"}
                >
                  {facet.label}
                </Button>
              </DropdownMenuTrigger>
              {facetMenu(facet)}
            </DropdownMenu>
          );
        })}

        {hasFilters ? (
          <Button variant="ghost" onClick={() => setSelected({})}>
            Reset
          </Button>
        ) : null}

        <InputGroup className="ms-auto w-55">
          <InputGroupAddon>
            <IconPlaceholder
              lucide="Search"
              tabler="IconSearch"
              hugeicons="Search01Icon"
              phosphor="MagnifyingGlassIcon"
              remixicon="RiSearchLine"
            />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search" />
          <InputGroupAddon align="inline-end">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </div>

      <div className="flex flex-1 items-center justify-end @3xl/shell-header:hidden">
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

          <DropdownMenuContent className="min-w-44" align="end">
            {FACETS.map((facet) => (
              <DropdownMenuGroup key={facet.id}>
                <DropdownMenuLabel>{facet.label}</DropdownMenuLabel>
                {facet.options.map((option) => (
                  <DropdownMenuCheckboxItem
                    key={option}
                    checked={selected[facet.id]?.includes(option) ?? false}
                    onCheckedChange={() => toggleOption(facet.id, option)}
                    onSelect={(event) => event.preventDefault()}
                  >
                    {option}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuGroup>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
