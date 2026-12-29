import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";

import { FolderDepthLines } from "./FolderDepthLines.tsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { FolderChoiceIcon } from "../ui/FolderChoiceIcon.tsx";

import type { Folder } from "../../../shared/types";
import type { SetStateAction } from "react";

interface FolderSelectDialogProps {
  open: boolean;
  setOpen: (open: boolean | SetStateAction<boolean>) => void;
  folders?: Folder[];
  onFolderSelected: (folderID: string) => void;
  excludedFolderIDs?: string[];
}

export function FolderSelectDialog({
  open,
  setOpen,
  folders = [],
  onFolderSelected,
  excludedFolderIDs = [],
}: FolderSelectDialogProps) {
  const updateOpen = async (folderID: string) => {
    if (onFolderSelected) {
      await onFolderSelected(folderID);
    }
    setOpen(false);
  };
  return (
    <AppDialog
      data-element-id="folder-select-dialog"
      open={open}
      setOpen={setOpen}
      title={<Trans id="Move to folder" />}
    >
      <div
        data-element-id="folder-select-list"
        className="flex flex-col mt-4 max-h-[calc(100vh-400px)] overflow-y-auto"
      >
        <IconButton
          className="hover:bg-gray-300 hover:dark:bg-gray-700 duration-300 rounded-md text-start"
          data-element-id="folder-select-root-button"
          onClick={() => updateOpen("ROOT")}
        >
          <span className="flex items-center w-full space-x-2">
            <FolderChoiceIcon />
            <span className="truncate min-w-0">
              <Trans id="(Root)" />
            </span>
          </span>
        </IconButton>
        {folders.map((folder) => {
          const isDisabled = excludedFolderIDs.includes(folder.id);
          return (
            <div
              className="relative bg-white sticky dark:bg-zinc-950"
              data-element-id="folder-select-item"
              data-element-key={folder.id}
              style={{
                top: `${40 * folder.depth!}px`,
              }}
              key={folder.id}
            >
              <FolderDepthLines depth={folder.depth!} />
              <FolderChoiceButton
                data-element-id="folder-select-folder-button"
                disabled={isDisabled}
                isDisabled={isDisabled}
                onClick={() => {
                  if (!isDisabled) {
                    updateOpen(folder.id);
                  }
                }}
                style={{
                  paddingInlineStart: `calc(0.5rem + ${16 * folder.depth!}px)`,
                }}
              >
                <span className="flex items-center w-full space-x-2">
                  <FolderChoiceIcon />
                  <span className="truncate min-w-0">
                    {localizeExamplesFolderTitle(folder) || i18n._("(Untitled)")}
                  </span>
                </span>
              </FolderChoiceButton>
            </div>
          );
        })}
      </div>
    </AppDialog>
  );
}

function FolderChoiceButton({
  isDisabled,
  ...props
}: Omit<ButtonProps, "isDisabled"> & { isDisabled: boolean }) {
  return (
    <Button
      className={`rounded-md w-full py-2 text-start relative pe-2 duration-300 ${
        isDisabled
          ? "opacity-50 cursor-not-allowed"
          : "hover:bg-black/10 dark:hover:bg-white/20 cursor-default"
      }`}
      {...props}
    />
  );
}
