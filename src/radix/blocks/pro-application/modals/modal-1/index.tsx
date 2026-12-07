"use client";

import { Button } from "@/radix/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/radix/ui/dialog";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type Modal1Props = {
  /** "" renders no trigger: open the dialog through `open` instead. */
  triggerLabel?: string;
  /** Controlled open state; omit to let the trigger open it. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  body?: string;
  /** A muted second line under the body; "" hides it. */
  bodyHint?: string;
  primaryLabel?: string;
  /** "" hides the outline button. */
  secondaryLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  primaryDisabled?: boolean;
  secondaryDisabled?: boolean;
};

export function Modal1({
  triggerLabel = "Open Modal",
  open,
  onOpenChange,
  title = "Modal Title",
  description = "Modal Description",
  body = "Place content here",
  bodyHint = "Opt + ⌘",
  primaryLabel = "Default",
  secondaryLabel = "Outline",
  onPrimaryAction,
  onSecondaryAction,
  primaryDisabled,
  secondaryDisabled,
}: Modal1Props) {
  return (
    <div>
      <Dialog open={open} onOpenChange={onOpenChange}>
        {triggerLabel && (
          <DialogTrigger asChild>
            <Button>{triggerLabel}</Button>
          </DialogTrigger>
        )}

        <DialogContent className="gap-0 border-none p-0 sm:max-w-md">
          {/* Modal Header */}
          <DialogHeader className="flex flex-row items-center gap-(--sc-space-4) border-b p-(--sc-space-6) text-start">
            {/* Icon */}
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-success/25 bg-success-foreground">
              <IconPlaceholder
                lucide="CircleCheck"
                tabler="IconCircleCheck"
                hugeicons="CheckmarkCircle02Icon"
                phosphor="CheckCircleIcon"
                remixicon="RiCheckboxCircleLine"
                className="size-4 shrink-0 text-success"
              />
            </div>

            {/* Title and Description */}
            <div className="flex flex-col gap-(--sc-space-1)">
              <DialogTitle className="cn-sc-text-sm font-medium">{title}</DialogTitle>
              <DialogDescription className="cn-sc-text-xs">
                {description}
              </DialogDescription>
            </div>
          </DialogHeader>

          {/* Modal Content */}
          <div className="p-(--sc-space-6)">
            <div className="flex h-42.5 flex-col items-center justify-center p-(--sc-space-6) text-center text-balance">
              <span>{body}</span>
              {bodyHint && <span className="text-muted-foreground">{bodyHint}</span>}
            </div>
          </div>

          {/* Modal Actions */}
          <DialogFooter className="m-0 flex flex-row gap-(--sc-space-3) border-t p-(--sc-space-6)">
            {secondaryLabel && (
              <Button
                variant="outline"
                className="flex-1"
                onClick={onSecondaryAction}
                disabled={secondaryDisabled}
              >
                {secondaryLabel}
              </Button>
            )}
            <Button
              className="flex-1"
              onClick={onPrimaryAction}
              disabled={primaryDisabled}
            >
              {primaryLabel}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
