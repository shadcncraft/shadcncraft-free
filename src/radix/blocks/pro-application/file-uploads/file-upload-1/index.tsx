"use client";

import {
  FileUploadArea,
  FileUploadAreaContent,
  FileUploadAreaDescription,
  FileUploadAreaIcon,
  FileUploadAreaTitle,
} from "@/radix/components/pro-application/file-upload-area/file-upload-area-1";
import { FileUploadCard } from "@/radix/components/pro-application/file-upload-card/file-upload-card-1";
import { IconPlaceholder } from "@/icons/icon-placeholder";

export type FileUpload1File = {
  /** Stable id the host uses to cancel or remove this file. */
  id?: string;
  name: string;
  /** Shown under the name, e.g. "13 MB / 28 MB". */
  description?: string;
  state?: "in-progress" | "completed" | "error";
  /** Upload progress, 0 to 100. */
  progress?: number;
};

export type FileUpload1Props = {
  title?: string;
  browseLabel?: string;
  description?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  files?: FileUpload1File[];
  onFilesChange?: (files: FileList) => void;
  onCancel?: (file: FileUpload1File, index: number) => void;
  onRemove?: (file: FileUpload1File, index: number) => void;
  /** Disables every file's cancel and remove buttons. */
  fileActionsDisabled?: boolean;
};

const DEFAULT_FILES: FileUpload1File[] = [
  {
    state: "completed",
    name: "Legal document.pdf",
    description: "13 MB / 28 MB",
  },
  {
    state: "in-progress",
    name: "Legal document.pdf",
    description: "13 MB / 28 MB",
    progress: 33,
  },
  {
    state: "in-progress",
    name: "Legal document.pdf",
    description: "13 MB / 28 MB",
    progress: 33,
  },
];

export function FileUpload1({
  title = "Drop your files here, or",
  browseLabel = "click to browse",
  description = "SVG, PNG, JPG or GIF (max. 3MB)",
  accept = "image/*",
  multiple,
  disabled,
  files = DEFAULT_FILES,
  onFilesChange = (files) => {
    console.log(files);
  },
  onCancel = () => console.log("Cancel"),
  onRemove = () => console.log("Remove"),
  fileActionsDisabled,
}: FileUpload1Props) {
  return (
    <div className="grid gap-(--sc-space-3)">
      <FileUploadArea
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onFilesChange={(files) => {
          if (files) onFilesChange(files);
        }}
      >
        <FileUploadAreaIcon>
          <IconPlaceholder
            lucide="ImageIcon"
            tabler="IconPhoto"
            hugeicons="Image01Icon"
            phosphor="ImageIcon"
            remixicon="RiImageLine"
          />
        </FileUploadAreaIcon>

        <FileUploadAreaContent>
          <FileUploadAreaTitle>
            {title}{" "}
            <span className="underline underline-offset-2 group-aria-disabled/file-upload-area:no-underline">
              {browseLabel}
            </span>
          </FileUploadAreaTitle>

          {description && (
            <FileUploadAreaDescription>{description}</FileUploadAreaDescription>
          )}
        </FileUploadAreaContent>
      </FileUploadArea>

      <div className="grid gap-(--sc-space-1)">
        {files.map((file, index) => (
          <FileUploadCard
            key={file.id ?? index}
            state={file.state}
            title={file.name}
            description={file.description}
            progress={file.progress}
            onCancel={() => onCancel(file, index)}
            onRemove={() => onRemove(file, index)}
            actionsDisabled={fileActionsDisabled}
          />
        ))}
      </div>
    </div>
  );
}
