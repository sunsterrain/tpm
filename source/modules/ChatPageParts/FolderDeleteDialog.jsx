import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ChatPage.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Text } from "../components/ui/Text.jsx";
export function FolderDeleteDialog({
  open,
  setOpen,
  folder,
  onConfirmed,
  getDeletionCounts,
}) {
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
        <Stack
          textAlign="center"
          textSize="sm"
          className="text-gray-600 dark:text-gray-400"
          mb="4"
        >
          {message}
        </Stack>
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
          <Trans id="cnGeoo" /* Delete */ />
        </ThemedButton>
        <ThemedButton
          data-element-id="folder-delete-cancel-button"
          onClick={() => setOpen(false)}
          theme="transparent"
          className="w-full cursor-default"
        >
          <Trans id="dEgA5A" /* Cancel */ />
        </ThemedButton>
      </Column>
    </AppDialog>
  );
}
