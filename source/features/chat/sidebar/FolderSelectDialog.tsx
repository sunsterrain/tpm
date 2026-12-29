import { FolderChoiceButton } from "./FolderSelectDialogElements.tsx";
import { FolderDepthLines } from "./FolderDepthLines.tsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Column } from "../../../shared/ui/Column.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import { FolderChoiceIcon } from "../ui/FolderChoiceIcon.tsx";
import { FolderSelectItem, FolderSelectRootButton } from "./FolderSelectDialogElements.tsx";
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
      title={<Trans id="JCPOml" /* Move to folder */ />}
    >
      <Column
        data-element-id="folder-select-list"
        mt="4"
        maxHeight="calc(100vh-400px)"
        overflow="yAuto"
      >
        <FolderSelectRootButton
          data-element-id="folder-select-root-button"
          onClick={() => updateOpen("ROOT")}
        >
          <InlineRow fullWidth spaceX="2">
            <FolderChoiceIcon />
            <Text truncate minZero>
              <Trans id="8uJpao" /* (Root) */ />
            </Text>
          </InlineRow>
        </FolderSelectRootButton>
        {folders.map((folder) => {
          const isDisabled = excludedFolderIDs.includes(folder.id);
          return (
            <FolderSelectItem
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
                <InlineRow fullWidth spaceX="2">
                  <FolderChoiceIcon />
                  <Text truncate minZero>
                    {localizeExamplesFolderTitle(folder) ||
                      i18n._({
                        id: "e43Ana" /* (Untitled) */,
                      })}
                  </Text>
                </InlineRow>
              </FolderChoiceButton>
            </FolderSelectItem>
          );
        })}
      </Column>
    </AppDialog>
  );
}
