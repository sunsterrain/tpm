import { FolderOptionIcon, DepthView } from "../ChatPage.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { FolderSelectList } from "../components/layout/FolderSelectList.jsx";
import { FolderSelectRootButton } from "../components/buttons/FolderSelectRootButton.jsx";
import { FolderSelectItem } from "../components/layout/FolderSelectItem.jsx";
export function FolderSelectDialogView({
  open,
  setOpen,
  folders = [],
  onFolderSelected,
  excludedFolderIDs = [],
}) {
  let callback = async (value) => {
    onFolderSelected && (await onFolderSelected(value));
    setOpen(false);
  };
  return (
    <AppDialog
      data-element-id="folder-select-dialog"
      open={open}
      setOpen={setOpen}
      title={<Trans id="JCPOml" />}
    >
      <FolderSelectList>
        <FolderSelectRootButton onClick={() => callback("ROOT")}>
          <span className="w-full flex items-center space-x-2">
            <FolderOptionIcon className="w-6 h-6 shrink-0" />
            <span className="truncate min-w-0">
              <Trans id="8uJpao" />
            </span>
          </span>
        </FolderSelectRootButton>
        {folders.map((folder) => {
          let isDisabled = excludedFolderIDs.includes(folder.id);
          return (
            <FolderSelectItem
              data-element-key={folder.id}
              style={{
                top: `${40 * folder.depth}px`,
              }}
              key={folder.id}
            >
              <DepthView depth={folder.depth} />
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
                  isDisabled || callback(folder.id);
                }}
                style={{
                  paddingInlineStart: `calc(0.5rem + ${16 * folder.depth}px)`,
                }}
              >
                <span className="w-full flex items-center space-x-2">
                  <FolderOptionIcon className="w-6 h-6 shrink-0" />
                  <span className="truncate min-w-0">
                    {localizeExamplesFolderTitle(folder) ||
                      i18n._({
                        id: "e43Ana",
                      })}
                  </span>
                </span>
              </button>
            </FolderSelectItem>
          );
        })}
      </FolderSelectList>
    </AppDialog>
  );
}
