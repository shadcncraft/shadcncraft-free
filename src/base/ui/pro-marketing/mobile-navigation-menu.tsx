"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { cn } from "@/base/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/base/ui/collapsible";
import { IconPlaceholder } from "@/icons/icon-placeholder";

type MobileNavigationMenuContextValue = {
  mode: "single" | "multiple";
  expandedItems: Set<string>;
  toggleItem: (value: string) => void;
};

const MobileNavigationMenuContext = React.createContext<
  MobileNavigationMenuContextValue | undefined
>(undefined);

function useMobileNavigationMenu() {
  const context = React.useContext(MobileNavigationMenuContext);
  if (!context) {
    throw new Error(
      "useMobileNavigationMenu must be used within a MobileNavigationMenuProvider"
    );
  }
  return context;
}

type MobileNavigationMenuProviderProps = {
  mode?: MobileNavigationMenuContextValue["mode"];
  /** Values open on first render: one value, an array or a Set. */
  defaultExpanded?: string | Iterable<string>;
};

function MobileNavigationMenuProvider({
  children,
  mode = "multiple",
  defaultExpanded,
}: MobileNavigationMenuProviderProps & { children: React.ReactNode }) {
  const [expandedItems, setExpandedItems] = React.useState<Set<string>>(() => {
    if (defaultExpanded) {
      return new Set(
        typeof defaultExpanded === "string" ? [defaultExpanded] : defaultExpanded
      );
    }
    return new Set();
  });

  const toggleItem = React.useCallback(
    (itemValue: string) => {
      setExpandedItems((prev) => {
        const next = new Set(prev);
        if (next.has(itemValue)) {
          next.delete(itemValue);
        } else {
          if (mode === "single") {
            next.clear();
          }
          next.add(itemValue);
        }
        return next;
      });
    },
    [mode]
  );

  const contextValue = React.useMemo(
    () => ({ expandedItems, toggleItem, mode }),
    [expandedItems, toggleItem, mode]
  );

  return (
    <MobileNavigationMenuContext.Provider value={contextValue}>
      {children}
    </MobileNavigationMenuContext.Provider>
  );
}

function MobileNavigationMenu({
  className,
  defaultExpanded,
  mode = "multiple",
  ...props
}: React.ComponentProps<"nav"> &
  Pick<MobileNavigationMenuProviderProps, "mode" | "defaultExpanded">) {
  return (
    <MobileNavigationMenuProvider mode={mode} defaultExpanded={defaultExpanded}>
      <nav
        data-mode={mode}
        data-orientation="vertical"
        data-slot="mobile-navigation-menu"
        className={cn(
          "group/mobile-navigation-menu relative flex w-full [scrollbar-width:thin] flex-col overflow-y-auto",
          className
        )}
        {...props}
      />
    </MobileNavigationMenuProvider>
  );
}

function MobileNavigationMenuList({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-orientation="vertical"
      data-slot="mobile-navigation-menu-list"
      className={cn("cn-sc-mobile-navigation-menu-list flex w-full flex-col", className)}
      {...props}
    />
  );
}

function MobileNavigationMenuItem({
  value,
  className,
  ...props
}: React.ComponentProps<typeof Collapsible> & {
  value: string;
}) {
  const { expandedItems, toggleItem } = useMobileNavigationMenu();
  const isOpen = expandedItems.has(value);

  return (
    <li data-slot="mobile-navigation-menu-item">
      <Collapsible
        open={isOpen}
        onOpenChange={() => toggleItem(value)}
        className={cn("group/mobile-navigation-menu-item relative", className)}
        {...props}
      />
    </li>
  );
}

const mobileNavigationMenuTriggerStyle = cva(
  "cn-sc-mobile-navigation-menu-trigger group/mobile-navigation-menu-trigger inline-flex w-full items-center outline-none disabled:pointer-events-none"
);

function MobileNavigationMenuTrigger({
  className,
  children,
  chevron = true,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger> & {
  chevron?: boolean;
}) {
  return (
    <CollapsibleTrigger
      data-slot="mobile-navigation-menu-trigger"
      className={cn(mobileNavigationMenuTriggerStyle(), className)}
      {...props}
    >
      <>
        <span className="flex flex-1 items-center gap-(--sc-space-2) text-start">
          {children}
        </span>
        {chevron && (
          <IconPlaceholder
            lucide="ChevronDownIcon"
            tabler="IconChevronDown"
            hugeicons="ArrowDown01Icon"
            phosphor="CaretDownIcon"
            remixicon="RiArrowDownSLine"
            className="cn-sc-mobile-navigation-menu-trigger-icon"
            aria-hidden="true"
          />
        )}
      </>
    </CollapsibleTrigger>
  );
}

function MobileNavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent
      data-slot="mobile-navigation-menu-content"
      className={cn(
        "cn-sc-mobile-navigation-menu-content relative flex w-full flex-col overflow-hidden",
        className
      )}
      {...props}
    />
  );
}

function MobileNavigationMenuLink({
  className,
  active,
  render,
  ...props
}: React.ComponentProps<"a"> & {
  active?: boolean;
  render?: useRender.RenderProp;
}) {
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        "data-slot": "mobile-navigation-menu-link",
        "data-active": active ? "true" : undefined,
        className: cn(
          "cn-sc-mobile-navigation-menu-link group/mobile-navigation-link",
          className
        ),
      } as React.ComponentProps<"a">,
      props as React.ComponentProps<"a">
    ),
  });
}

// Optional components, just for consistency with the Figma design
function MobileNavigationMenuLinkContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="mobile-navigation-menu-link-content"
      className={cn("cn-sc-mobile-navigation-menu-link-content grid", className)}
      {...props}
    />
  );
}

// Optional components, just for consistency with the Figma design
function MobileNavigationMenuLinkTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="mobile-navigation-menu-link-title"
      className={cn("cn-sc-mobile-navigation-menu-link-title cn-font-heading", className)}
      {...props}
    />
  );
}

// Optional components, just for consistency with the Figma design
function MobileNavigationMenuLinkDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="mobile-navigation-menu-link-description"
      className={cn("cn-sc-mobile-navigation-menu-link-description", className)}
      {...props}
    />
  );
}

export {
  MobileNavigationMenu,
  MobileNavigationMenuContent,
  MobileNavigationMenuItem,
  MobileNavigationMenuLink,
  MobileNavigationMenuLinkContent,
  MobileNavigationMenuLinkDescription,
  MobileNavigationMenuLinkTitle,
  MobileNavigationMenuList,
  MobileNavigationMenuProvider,
  MobileNavigationMenuTrigger,
  mobileNavigationMenuTriggerStyle,
  useMobileNavigationMenu,
};
