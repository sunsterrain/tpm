import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";

import type { Folder } from "../../../shared/types";
import type { SetStateAction } from "react";

interface FolderDeleteDialogProps {
  open: boolean;
  setOpen: (open: boolean | SetStateAction<boolean>) => void;
  folder: Folder;
  onConfirmed: () => void;
  getDeletionCounts: (id: string) => any;
}

export function FolderDeleteDialog({
  open,
  setOpen,
  folder,
  onConfirmed,
  getDeletionCounts,
}: FolderDeleteDialogProps) {
  if (!folder) return null;
  const { chatsCount, subfoldersCount } = getDeletionCounts
    ? getDeletionCounts(folder.id)
    : {
        chatsCount: 0,
        subfoldersCount: 0,
      };
  let message = null;
  if (subfoldersCount > 0 && chatsCount > 0) {
    message = (
      <Trans
        id="This will delete {subfoldersCount, plural, one {# subfolder} other {# subfolders}} and {chatsCount, plural, one {# chat} other {# chats}}"
        values={{
          subfoldersCount,
          chatsCount,
        }}
      />
    );
  } else if (subfoldersCount > 0) {
    message = (
      <Trans
        id="This will delete {subfoldersCount, plural, one {# subfolder} other {# subfolders}}"
        values={{
          subfoldersCount,
        }}
      />
    );
  } else if (chatsCount > 0) {
    message = (
      <Trans
        id="This will delete {chatsCount, plural, one {# chat} other {# chats}}"
        values={{
          chatsCount,
        }}
      />
    );
  }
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
            id="Are you sure you want to delete<0/><1>{0}</1>?"
            values={{
              0: localizeExamplesFolderTitle(folder),
            }}
            components={{
              0: <br />,
              1: <b />,
            }}
          />
        </span>
        <div className="text-center text-sm text-gray-600 dark:text-gray-400 mb-4">{message}</div>
        <ThemedButton
          data-element-id="folder-delete-confirm-button"
          onClick={() => {
            if (onConfirmed) {
              onConfirmed();
            }
            setOpen(false);
          }}
          theme="red"
          className="w-full cursor-default"
        >
          <Trans id="Delete" />
        </ThemedButton>
        <ThemedButton
          data-element-id="folder-delete-cancel-button"
          onClick={() => setOpen(false)}
          theme="transparent"
          className="w-full cursor-default"
        >
          <Trans id="Cancel" />
        </ThemedButton>
      </div>
    </AppDialog>
  );
}
