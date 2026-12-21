import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ChatPage.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
export function FolderDeleteDialogView({
  open,
  setOpen,
  folder,
  onConfirmed,
  getDeletionCounts,
}) {
  if (!folder) return null;
  let { chatsCount, subfoldersCount } = getDeletionCounts
      ? getDeletionCounts(folder.id)
      : {
          chatsCount: 0,
          subfoldersCount: 0,
        },
    value = null;
  subfoldersCount > 0 && chatsCount > 0
    ? (value = (
        <Trans
          id="8oH0sZ"
          values={{
            subfoldersCount,
            chatsCount,
          }}
        />
      ))
    : subfoldersCount > 0
      ? (value = (
          <Trans
            id="Uk3MeX"
            values={{
              subfoldersCount,
            }}
          />
        ))
      : chatsCount > 0 &&
        (value = (
          <Trans
            id="l_Y5BD"
            values={{
              chatsCount,
            }}
          />
        ));
  return (
    <AppDialog
      data-element-id="folder-delete-dialog"
      showCloseButton={false}
      open={open}
      setOpen={setOpen}
    >
      <div className="flex flex-col space-y-2">
        <span className="text-center text-base">
          <Trans
            id="iByrXX"
            values={{
              0: localizeExamplesFolderTitle(folder),
            }}
            components={{
              0: <br />,
              1: <b />,
            }}
          />
        </span>
        <div className="text-center text-sm text-gray-600 dark:text-gray-400 mb-4">
          {value}
        </div>
        <ThemedButton
          data-element-id="folder-delete-confirm-button"
          onClick={() => {
            onConfirmed && onConfirmed();
            setOpen(false);
          }}
          theme="red"
          className="w-full cursor-default"
        >
          <Trans id="cnGeoo" />
        </ThemedButton>
        <ThemedButton
          data-element-id="folder-delete-cancel-button"
          onClick={() => setOpen(false)}
          theme="transparent"
          className="w-full cursor-default"
        >
          <Trans id="dEgA5A" />
        </ThemedButton>
      </div>
    </AppDialog>
  );
}
