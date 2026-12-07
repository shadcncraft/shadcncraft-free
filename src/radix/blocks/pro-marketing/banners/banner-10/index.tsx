"use client";

import { useState } from "react";

import { Button } from "@/radix/ui/button";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Banner10Props = {
  /** Bold lead-in before the message; "" hides it. */
  highlight?: string;
  message?: string;
  /** Link after the message; "" hides it. */
  linkLabel?: string;
  linkHref?: string;
  onDismiss?: () => void;
};

export function Banner10({
  highlight = "New from Acme Inc:",
  message = "AI Productivity Suite.",
  linkLabel = "Check it out",
  linkHref = "#",
  onDismiss,
}: Banner10Props) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    // To make the banner fixed, add classes like `fixed top-0 inset-x-0 z-50` to the container element
    <aside
      role="banner"
      aria-label="Promotional banner"
      className="w-full bg-muted py-(--sc-space-4) text-muted-foreground"
    >
      {/* Banner Container */}
      <div className="mx-auto max-w-7xl px-(--sc-space-8)">
        <div className="flex flex-row items-start justify-between gap-(--sc-space-9) lg:items-center">
          {/* Banner Content */}
          <div className="flex flex-1 items-start gap-(--sc-space-1)">
            <IconPlaceholder
              lucide="AlertCircle"
              tabler="IconAlertCircle"
              hugeicons="Alert02Icon"
              phosphor="WarningCircleIcon"
              remixicon="RiErrorWarningLine"
              className="mt-1 size-4 shrink-0"
            />

            <p className="cn-sc-text-base text-pretty">
              {highlight && <span className="font-semibold">{`${highlight} `}</span>}
              {message}
              {linkLabel && (
                <>
                  {" "}
                  <a href={linkHref} className="underline">
                    {linkLabel}
                  </a>
                </>
              )}
            </p>
          </div>

          {/* Close Button */}
          <Button
            size="icon-sm"
            className="size-6 shrink-0 max-lg:-me-1 max-lg:-mt-1"
            variant="ghost"
            onClick={() => {
              setIsVisible(false);
              onDismiss?.();
            }}
            aria-label="Close banner"
          >
            <IconPlaceholder
              lucide="X"
              tabler="IconX"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              remixicon="RiCloseLine"
            />
          </Button>
        </div>
      </div>
    </aside>
  );
}
