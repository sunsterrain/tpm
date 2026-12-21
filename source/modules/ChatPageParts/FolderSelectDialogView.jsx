import { FolderOptionIcon, DepthView } from "../ChatPage.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
export function FolderSelectDialogView({
  open,
  setOpen,
  folders = [],
  onFolderSelected,
  excludedFolderIDs = [],
}) {
  let i = async (e) => {
    onFolderSelected && (await onFolderSelected(e));
    setOpen(false);
  };
  return (
    <AppDialog
      data-element-id="folder-select-dialog"
      open={open}
      setOpen={setOpen}
      title={<Trans id="JCPOml" />}
    >
      <div
        data-element-id="folder-select-list"
        className="mt-4 flex flex-col max-h-[calc(100vh-400px)] overflow-y-auto"
      >
        <button
          data-element-id="folder-select-root-button"
          className="hover:bg-gray-300 hover:dark:bg-gray-700 duration-300 p-2 rounded-md text-start"
          onClick={() => i("ROOT")}
        >
          <span className="w-full flex items-center space-x-2">
            <FolderOptionIcon className="w-6 h-6 shrink-0" />
            <span className="truncate min-w-0">
              <Trans id="8uJpao" />
            </span>
          </span>
        </button>
        {folders.map((e) => {
          let t = excludedFolderIDs.includes(e.id);
          return (
            <div
              data-element-id="folder-select-item"
              data-element-key={e.id}
              className="relative sticky bg-white dark:bg-zinc-950"
              style={{
                top: `${40 * e.depth}px`,
              }}
              key={e.id}
            >
              <DepthView depth={e.depth} />
              <button
                data-element-id="folder-select-folder-button"
                disabled={t}
                className={(function (...e) {
                  return e.filter(Boolean).join(" ");
                })(
                  "duration-300 py-2 pe-2 rounded-md text-start relative w-full",
                  t
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-black/10 dark:hover:bg-white/20 cursor-default",
                )}
                onClick={() => {
                  t || i(e.id);
                }}
                style={{
                  paddingInlineStart: `calc(0.5rem + ${16 * e.depth}px)`,
                }}
              >
                <span className="w-full flex items-center space-x-2">
                  <FolderOptionIcon className="w-6 h-6 shrink-0" />
                  <span className="truncate min-w-0">
                    {localizeExamplesFolderTitle(e) ||
                      i18n._({
                        id: "e43Ana",
                      })}
                  </span>
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </AppDialog>
  );
}
