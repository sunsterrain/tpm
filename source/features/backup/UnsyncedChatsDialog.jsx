import { ArrowUpIcon } from "../../shared/icons/ArrowUpIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useLastRemindedUnsyncedChats } from "./syncPreferences.js";
import { ModelAndProviderIcons } from "../models/ModelAndProviderIcons.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { chatStorage } from "../../services/storage/ChatStorage.jsx";
import { useSession } from "../../services/sync/Session.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import { Text } from "../../shared/ui/Text.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { DialogButtonRow } from "../../shared/ui/layout/DialogButtonRow.jsx";
import {
  NewChatText,
  UnsyncedChatsChatItem,
  UnsyncedChatsList,
} from "./UnsyncedChatsDialogElements.jsx";

export function UnsyncedChatsDialog({
  open,
  setOpen,
  onChatSelected,
  onExportChats,
}) {
  const { syncDetails } = useSession();
  const [, setLastRemindedUnsyncedChats] = useLastRemindedUnsyncedChats(0);
  const [items, setUnsyncedChats] = useState([]);
  const [showRow, setShowRow] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(false);
  const unsyncedChats = syncDetails?.unsyncedChats;
  const list = useMemo(
    () => (unsyncedChats || []).map(({ chatID }) => chatID),
    [unsyncedChats],
  );
  const chatIDSet = useMemo(
    () =>
      new Set(
        (unsyncedChats || [])
          .filter(({ reason }) => reason === "too_large")
          .map(({ chatID }) => chatID),
      ),
    [unsyncedChats],
  );
  useEffect(() => {
    if (!open) return;
    let isCancelled = false;
    setShowRow(true);
    setErrorMessage("");
    setUnsyncedChats([]);
    (async () => {
      try {
        const chats = await chatStorage.getChatsByIDs(list || []);
        if (!isCancelled) {
          setUnsyncedChats(chats);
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
          setShowRow(false);
        }
      }
    })();
    return () => {
      isCancelled = true;
    };
  }, [list, open]);
  const handleClick = async () => {
    setShowLoadingSpinner(true);
    setErrorMessage("");
    try {
      await onExportChats(list);
      setLastRemindedUnsyncedChats(Date.now());
    } catch (error) {
      console.error("Unable to export unsynced chats", error);
      setErrorMessage(
        i18n._({
          id: "KJ-FME" /* Unable to export these chats. Your local copies have not been changed. */,
        }),
      );
    } finally {
      setShowLoadingSpinner(false);
    }
  };
  const matches = items.length > 0;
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
            0: list?.length || 0,
          }}
        />
      </Stack>
      {errorMessage ? (
        <Paragraph mt="2" tone="error">
          {errorMessage}
        </Paragraph>
      ) : null}
      {list?.length ? (
        <Stack mt="2">
          {showRow ? (
            <Row justify="center" align="none">
              <LoadingSpinner />
            </Row>
          ) : (
            <UnsyncedChatsList data-element-id="unsynced-chats-list">
              {items.map((unsyncedChat) => (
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
                        <Trans
                          id="Rn8CeS" /* This chat exceeds the sync size limit. */
                        />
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
        {matches ? (
          <ThemedButton
            data-element-id="unsynced-chats-export-button"
            onClick={handleClick}
            disabled={showLoadingSpinner || showRow}
          >
            {showLoadingSpinner ? (
              <LoadingSpinner />
            ) : (
              <ArrowUpIcon className="w-4 h-4" />
            )}
            <span>
              <Trans id="_j9Vjn" /* Export Backup */ />
            </span>
          </ThemedButton>
        ) : null}
      </DialogButtonRow>
    </AppDialog>
  );
}
