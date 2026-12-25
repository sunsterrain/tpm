import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { FolderDepthLines } from "./FolderDepthLines.jsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.js";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Column } from "../../../shared/ui/Column.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { FolderChoiceIcon } from "../../../shared/ui/icons/FolderChoiceIcon.jsx";
import {
  FolderSelectItem,
  FolderSelectRootButton,
} from "./FolderSelectDialogElements.jsx";

export function FolderSelectDialog({
  open,
  setOpen,
  folders = [],
  onFolderSelected,
  excludedFolderIDs = [],
}) {
  const updateOpen = async (folderID) => {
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
        className="max-h-[calc(100vh-400px)]"
        overflow="yAuto"
      >
        <FolderSelectRootButton
          data-element-id="folder-select-root-button"
          onClick={() => updateOpen("ROOT")}
        >
          <InlineRow fullWidth className="space-x-2">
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
                top: `${40 * folder.depth}px`,
              }}
              key={folder.id}
            >
              <FolderDepthLines depth={folder.depth} />
              <button
                data-element-id="folder-select-folder-button"
                disabled={isDisabled}
                className={joinClassNames(
                  "duration-300 py-2 pe-2 rounded-md text-start relative w-full",
                  isDisabled
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-black/10 dark:hover:bg-white/20 cursor-default",
                )}
                onClick={() => {
                  if (!isDisabled) {
                    updateOpen(folder.id);
                  }
                }}
                style={{
                  paddingInlineStart: `calc(0.5rem + ${16 * folder.depth}px)`,
                }}
              >
                <InlineRow fullWidth className="space-x-2">
                  <FolderChoiceIcon />
                  <Text truncate minZero>
                    {localizeExamplesFolderTitle(folder) ||
                      i18n._({
                        id: "e43Ana" /* (Untitled) */,
                      })}
                  </Text>
                </InlineRow>
              </button>
            </FolderSelectItem>
          );
        })}
      </Column>
    </AppDialog>
  );
}
