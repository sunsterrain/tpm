import { FolderOptionIcon, DepthView } from "../ChatPage.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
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
      <Stack
        data-element-id="folder-select-list"
        mt="4"
        layout="column"
        className="max-h-[calc(100vh-400px)]"
        overflow="yAuto"
      >
        <Button
          data-element-id="folder-select-root-button"
          className="hover:bg-gray-300 hover:dark:bg-gray-700 duration-300"
          padding="iconMd"
          rounded="md"
          align="start"
          onClick={() => callback("ROOT")}
        >
          <Text fullWidth layout="row" className="space-x-2">
            <FolderOptionIcon className="w-6 h-6 shrink-0" />
            <Text truncate minZero>
              <Trans id="8uJpao" />
            </Text>
          </Text>
        </Button>
        {folders.map((folder) => {
          let isDisabled = excludedFolderIDs.includes(folder.id);
          return (
            <div
              data-element-id="folder-select-item"
              data-element-key={folder.id}
              className="relative sticky bg-white dark:bg-zinc-950"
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
                <Text fullWidth layout="row" className="space-x-2">
                  <FolderOptionIcon className="w-6 h-6 shrink-0" />
                  <Text truncate minZero>
                    {localizeExamplesFolderTitle(folder) ||
                      i18n._({
                        id: "e43Ana",
                      })}
                  </Text>
                </Text>
              </button>
            </div>
          );
        })}
      </Stack>
    </AppDialog>
  );
}
