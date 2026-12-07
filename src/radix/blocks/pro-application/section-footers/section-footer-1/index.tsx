"use client";

import { Button } from "@/radix/ui/button";
import { ButtonGroup } from "@/radix/ui/button-group";
import { Separator } from "@/radix/ui/separator";

export type SectionFooter1Props = {
  /** Segment labels; the selected one is outlined. */
  tabs?: string[];
  selectedTab?: number;
  onTabChange?: (index: number) => void;
  tabsDisabled?: boolean;
  primaryLabel?: string;
  /** "" hides the outline button. */
  secondaryLabel?: string;
  /** "" hides the ghost button. */
  tertiaryLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  onTertiaryAction?: () => void;
  primaryDisabled?: boolean;
  secondaryDisabled?: boolean;
  tertiaryDisabled?: boolean;
};

export function SectionFooter1({
  tabs = ["Label", "Label", "Label", "Label"],
  selectedTab = 0,
  onTabChange,
  tabsDisabled,
  primaryLabel = "Default",
  secondaryLabel = "Outline",
  tertiaryLabel = "Ghost",
  onPrimaryAction,
  onSecondaryAction,
  onTertiaryAction,
  primaryDisabled,
  secondaryDisabled,
  tertiaryDisabled,
}: SectionFooter1Props) {
  return (
    <footer className="flex flex-col gap-(--sc-space-5) p-(--sc-space-6) lg:p-(--sc-space-10)">
      <Separator />

      <div className="flex flex-col gap-(--sc-space-5) md:flex-row md:items-center md:justify-between">
        <ButtonGroup className="max-md:w-full">
          {tabs.map((tab, index) =>
            index === selectedTab ? (
              <Button
                key={index}
                variant="outline"
                className="flex-1"
                aria-pressed={onTabChange ? true : undefined}
                onClick={onTabChange && (() => onTabChange(index))}
                disabled={tabsDisabled}
              >
                {tab}
              </Button>
            ) : (
              <Button
                key={index}
                variant="secondary"
                className="flex-1 border"
                aria-pressed={onTabChange ? false : undefined}
                onClick={onTabChange && (() => onTabChange(index))}
                disabled={tabsDisabled}
              >
                {tab}
              </Button>
            )
          )}
        </ButtonGroup>

        <div className="flex flex-col gap-(--sc-space-2_5) md:flex-row-reverse max-md:w-full">
          <Button variant="default" onClick={onPrimaryAction} disabled={primaryDisabled}>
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
              onClick={onTertiaryAction}
              disabled={tertiaryDisabled}
            >
              {tertiaryLabel}
            </Button>
          )}
        </div>
      </div>
    </footer>
  );
}
