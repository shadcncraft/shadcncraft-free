import { Button } from "@/radix/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemFooter,
  ItemMedia,
  ItemTitle,
} from "@/radix/ui/item";
import { FeaturedIcon } from "@/radix/ui/pro-marketing/featured-icon";
import { Progress } from "@/radix/ui/progress";
import { IconPlaceholder } from "@/icons/icon-placeholder";

type FileUploadCardProps = {
  state?: "in-progress" | "completed" | "error";
  icon?: React.ReactElement;
  title: string;
  description?: string;
  showStatus?: boolean;
  showProgressBar?: boolean;
  progress?: number;

  onCancel?: React.MouseEventHandler<HTMLButtonElement>;
  onRemove?: React.MouseEventHandler<HTMLButtonElement>;
  /** Disables the cancel and remove buttons. */
  actionsDisabled?: boolean;
};

export function FileUploadCard({
  state = "in-progress",
  icon,
  title,
  description,
  showStatus = true,
  showProgressBar = true,
  progress = 0,

  onCancel,
  onRemove,
  actionsDisabled,
}: FileUploadCardProps) {
  return (
    <Item
      variant="outline"
      data-state={state}
      className="cn-sc-file-upload-card-1 data-[state=error]:border-destructive"
    >
      <ItemMedia className="[&_svg:not([class*='size-'])]:size-5.5">
        {icon ?? (
          <FeaturedIcon>
            <IconPlaceholder
              lucide="FileTextIcon"
              tabler="IconFileText"
              hugeicons="File01Icon"
              phosphor="FileTextIcon"
              remixicon="RiFileTextLine"
            />
          </FeaturedIcon>
        )}
      </ItemMedia>

      <ItemContent>
        <ItemTitle className="line-clamp-1 break-all">{title}</ItemTitle>

        <div className="flex items-center gap-(--sc-space-2)">
          {description && (
            <p className="line-clamp-1 cn-sc-text-sm text-muted-foreground tabular-nums">
              {description}
            </p>
          )}

          {showStatus && (
            <div className="flex items-center gap-(--sc-space-1) cn-sc-text-sm [&_svg:not([class*='size-'])]:size-4">
              {state === "in-progress" && (
                <>
                  <IconPlaceholder
                    lucide="LoaderIcon"
                    tabler="IconLoader"
                    hugeicons="Loading03Icon"
                    phosphor="SpinnerIcon"
                    remixicon="RiLoader4Line"
                    className="animate-spin text-indigo-500"
                  />
                  Uploading
                </>
              )}

              {state === "completed" && (
                <>
                  <IconPlaceholder
                    lucide="CircleCheckIcon"
                    tabler="IconCircleCheck"
                    hugeicons="CheckmarkCircle02Icon"
                    phosphor="CheckCircleIcon"
                    remixicon="RiCheckboxCircleLine"
                    className="text-success"
                  />
                  Completed
                </>
              )}

              {state === "error" && (
                <>
                  <IconPlaceholder
                    lucide="CircleAlertIcon"
                    tabler="IconAlertCircle"
                    hugeicons="AlertCircleIcon"
                    phosphor="WarningCircleIcon"
                    remixicon="RiErrorWarningLine"
                    className="text-destructive"
                  />
                  Failed
                </>
              )}
            </div>
          )}
        </div>
      </ItemContent>

      <ItemActions className="items-start self-start">
        {state === "in-progress" && onCancel && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onCancel}
            disabled={actionsDisabled}
            className="size-4"
          >
            <IconPlaceholder
              lucide="XIcon"
              tabler="IconX"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              remixicon="RiCloseLine"
            />
          </Button>
        )}

        {state !== "in-progress" && onRemove && (
          <Button
            className="size-4 group-data-[state=error]/item:text-destructive"
            variant="ghost"
            size="icon"
            onClick={onRemove}
            disabled={actionsDisabled}
          >
            <IconPlaceholder
              lucide="Trash2Icon"
              tabler="IconTrash"
              hugeicons="Delete02Icon"
              phosphor="TrashIcon"
              remixicon="RiDeleteBinLine"
            />
          </Button>
        )}
      </ItemActions>

      {state === "in-progress" && showProgressBar && (
        <ItemFooter>
          <Progress className="w-full bg-secondary" value={progress} />
        </ItemFooter>
      )}
    </Item>
  );
}
