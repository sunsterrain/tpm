import { FolderOptionIcon, FolderDepthLines } from "../ChatPage.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Column } from "../components/ui/Column.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Box } from "../components/ui/Box.jsx";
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
        <IconButton
          data-element-id="folder-select-root-button"
          className="hover:bg-gray-300 hover:dark:bg-gray-700 duration-300"
          rounded="md"
          align="start"
          onClick={() => updateOpen("ROOT")}
        >
          <InlineRow fullWidth className="space-x-2">
            <FolderOptionIcon className="w-6 h-6 shrink-0" />
            <Text truncate minZero>
              <Trans id="8uJpao" /* (Root) */ />
            </Text>
          </InlineRow>
        </IconButton>
        {folders.map((folder) => {
          const isDisabled = excludedFolderIDs.includes(folder.id);
          return (
            <Box
              data-element-id="folder-select-item"
              data-element-key={folder.id}
              position="relative"
              fill="white"
              className="sticky dark:bg-zinc-950"
              style={{
                top: `${40 * folder.depth}px`,
              }}
              key={folder.id}
            >
              <FolderDepthLines depth={folder.depth} />
              <button
                data-element-id="folder-select-folder-button"
                disabled={isDisabled}
                className={(function (...args) {
                  return args.filter(Boolean).join(" ");
                })(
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
                  <FolderOptionIcon className="w-6 h-6 shrink-0" />
                  <Text truncate minZero>
                    {localizeExamplesFolderTitle(folder) ||
                      i18n._({
                        id: "e43Ana" /* (Untitled) */,
                      })}
                  </Text>
                </InlineRow>
              </button>
            </Box>
          );
        })}
      </Column>
    </AppDialog>
  );
}
