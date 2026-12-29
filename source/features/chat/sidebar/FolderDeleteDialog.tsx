import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { Column } from "../../../shared/ui/Column.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { Folder } from "../../../shared/types";
import type { SetStateAction } from "react";

function FolderDeleteMessage(props: StackProps) {
  return <Stack textAlign="center" textSize="sm" tone="gray" mb="4" {...props} />;
}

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
        id="8oH0sZ"
        /* This will delete {subfoldersCount} subfolders and {chatsCount} chats */ values={{
          subfoldersCount,
          chatsCount,
        }}
      />
    );
  } else if (subfoldersCount > 0) {
    message = (
      <Trans
        id="Uk3MeX"
        /* This will delete {subfoldersCount} subfolders */ values={{
          subfoldersCount,
        }}
      />
    );
  } else if (chatsCount > 0) {
    message = (
      <Trans
        id="l_Y5BD"
        /* This will delete {chatsCount} chats */ values={{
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
      <Column space="2">
        <Text layout="center" scale="base">
          <Trans
            id="iByrXX"
            /* Are you sure you want to delete<0/><1>{0}</1>? */ values={{
              0: localizeExamplesFolderTitle(folder),
            }}
            components={{
              0: <br />,
              1: <b />,
            }}
          />
        </Text>
        <FolderDeleteMessage>{message}</FolderDeleteMessage>
        <ThemedButton
          data-element-id="folder-delete-confirm-button"
          onClick={() => {
            if (onConfirmed) {
              onConfirmed();
            }
            setOpen(false);
          }}
          theme="red"
          fullWidth
          className="cursor-default"
        >
          <Trans id="cnGeoo" /* Delete */ />
        </ThemedButton>
        <ThemedButton
          data-element-id="folder-delete-cancel-button"
          onClick={() => setOpen(false)}
          theme="transparent"
          fullWidth
          className="cursor-default"
        >
          <Trans id="dEgA5A" /* Cancel */ />
        </ThemedButton>
      </Column>
    </AppDialog>
  );
}
