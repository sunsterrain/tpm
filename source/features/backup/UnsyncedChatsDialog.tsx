import type { Chat } from "../../shared/types";
import { ArrowUpIcon } from "../../shared/icons/ArrowUpIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { useLastRemindedUnsyncedChats } from "./syncPreferences.ts";
import { ModelAndProviderIcons } from "../models/ModelAndProviderIcons.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { chatStorage } from "../../services/storage/ChatStorage.ts";
import { useSession } from "../../services/sync/Session.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import { Text } from "../../shared/ui/Text.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { DialogButtonRow } from "../../shared/ui/layout/DialogButtonRow.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { Dispatch, SetStateAction } from "react";

function UnsyncedChatsList(props: StackProps) {
  return (
    <Stack
      layout="column"
      overflow="yAuto"
      className="max-h-[50vh] overflow-x-hidden -mx-2"
      {...props}
    />
  );
}

function UnsyncedChatsChatItem(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      layout="plainRow"
      padding="iconMd"
      align="start"
      group
      spaceX="2"
      className="hover:bg-gray-100 dark:hover:bg-gray-600"
      {...props}
    />
  );
}

function NewChatText(props: TextProps) {
  return <Text flex column fullWidth minZero {...props} />;
}

interface UnsyncedChatsDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onChatSelected: (chat: Chat) => void;
  onExportChats: (chatIDs: string[]) => void;
}

export function UnsyncedChatsDialog({
  open,
  setOpen,
  onChatSelected,
  onExportChats,
}: UnsyncedChatsDialogProps) {
  const { syncDetails } = useSession();
  const [, setLastRemindedUnsyncedChats] = useLastRemindedUnsyncedChats(0);
  const [loadedChats, setLoadedChats] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const unsyncedChats = syncDetails?.unsyncedChats;
  const unsyncedChatIDs = useMemo(
    () => (unsyncedChats || []).map(({ chatID }: { chatID: string }) => chatID),
    [unsyncedChats],
  );
  const chatIDSet = useMemo(
    () =>
      new Set(
        (unsyncedChats || [])
          .filter(({ reason }: { reason: any }) => reason === "too_large")
          .map(({ chatID }: { chatID: string }) => chatID),
      ),
    [unsyncedChats],
  );
  useEffect(() => {
    if (!open) return;
    let isCancelled = false;
    setIsLoading(true);
    setErrorMessage("");
    setLoadedChats([]);
    (async () => {
      try {
        const chats = await chatStorage.getChatsByIDs(unsyncedChatIDs || []);
        if (!isCancelled) {
          setLoadedChats(chats);
        }
      } catch (error) {
        console.error("Unable to load unsynced chats", error);
        if (!isCancelled) {
          setErrorMessage(
            i18n._({
              id: "r0lCQR" /* Unable to load chats. Please close this dialog and try again. */,
            }),
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    })();
    return () => {
      isCancelled = true;
    };
  }, [unsyncedChatIDs, open]);
  const exportUnsyncedChats = async () => {
    setIsExporting(true);
    setErrorMessage("");
    try {
      await onExportChats(unsyncedChatIDs);
      setLastRemindedUnsyncedChats(Date.now());
    } catch (error) {
      console.error("Unable to export unsynced chats", error);
      setErrorMessage(
        i18n._({
          id: "KJ-FME" /* Unable to export these chats. Your local copies have not been changed. */,
        }),
      );
    } finally {
      setIsExporting(false);
    }
  };
  const hasUnsyncedChats = loadedChats.length > 0;
  return (
    <AppDialog
      data-element-id="unsynced-chats-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <DialogHeading>
        <Trans id="VhCKOJ" /* Chat Sync Failed */ />
      </DialogHeading>
      <Stack mt="4">
        <Trans
          id="vu7M43"
          /* {0} chats could not be synced. Your local copies are still available. */ values={{
            0: unsyncedChatIDs?.length || 0,
          }}
        />
      </Stack>
      {errorMessage ? (
        <Paragraph mt="2" tone="error">
          {errorMessage}
        </Paragraph>
      ) : null}
      {unsyncedChatIDs?.length ? (
        <Stack mt="2">
          {isLoading ? (
            <Row justify="center" align="none">
              <LoadingSpinner />
            </Row>
          ) : (
            <UnsyncedChatsList data-element-id="unsynced-chats-list">
              {loadedChats.map((unsyncedChat) => (
                <UnsyncedChatsChatItem
                  data-element-id="unsynced-chats-chat-item"
                  data-element-key={unsyncedChat.chatID || unsyncedChat.id}
                  onClick={() => {
                    onChatSelected(unsyncedChat);
                    setOpen(false);
                  }}
                  key={unsyncedChat.chatID || unsyncedChat.id}
                >
                  <span>
                    <Box box="9" shrinkNone tone="grayPale">
                      <ModelAndProviderIcons
                        size="medium"
                        model={unsyncedChat.model}
                        defaultURL={unsyncedChat.modelInfo?.iconUrl}
                      />
                    </Box>
                  </span>
                  <NewChatText>
                    <Text weight="semibold" truncate maxWidth="full">
                      {unsyncedChat.chatTitle || (
                        <i>
                          <Trans id="q2-WzE" /* New Chat */ />
                        </i>
                      )}
                    </Text>
                    <Text tone="captionGray" breakWords maxWidth="full">
                      {chatIDSet.has(unsyncedChat.chatID || unsyncedChat.id) ? (
                        <Trans id="Rn8CeS" /* This chat exceeds the sync size limit. */ />
                      ) : (
                        <Trans
                          id="sS9ydK" /* This chat contains data that cannot be saved to the cloud. Export a backup to keep a copy. */
                        />
                      )}
                    </Text>
                  </NewChatText>
                </UnsyncedChatsChatItem>
              ))}
            </UnsyncedChatsList>
          )}
        </Stack>
      ) : null}
      <DialogButtonRow mt="5" mtSm="6">
        <ThemedButton
          data-element-id="close-modal-button"
          theme="light-slate"
          onClick={() => setOpen(false)}
        >
          <Trans id="yz7wBu" /* Close */ />
        </ThemedButton>
        {hasUnsyncedChats ? (
          <ThemedButton
            loading={isExporting}
            icon={<ArrowUpIcon size="4" />}
            data-element-id="unsynced-chats-export-button"
            onClick={exportUnsyncedChats}
            disabled={isExporting || isLoading}
          >
            <Trans id="_j9Vjn" /* Export Backup */ />
          </ThemedButton>
        ) : null}
      </DialogButtonRow>
    </AppDialog>
  );
}
