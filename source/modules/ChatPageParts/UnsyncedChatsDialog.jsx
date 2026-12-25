import { ArrowUpIcon } from "../icons/ArrowUpIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useLastRemindedUnsyncedChats2 } from "../ChatPage.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { AppDialog } from "../Dialog.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { useSession } from "../Session.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import { Text } from "../components/ui/Text.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
export function UnsyncedChatsDialog({
  open,
  setOpen,
  onChatSelected,
  onExportChats,
}) {
  const { syncDetails } = useSession();
  const [, setLastRemindedUnsyncedChats] = useLastRemindedUnsyncedChats2(0);
  const [items, setItems] = useState([]);
  const [showRow, setShowRow] = useState(false);
  const [text, setText] = useState("");
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(false);
  const unsyncedChats = syncDetails?.unsyncedChats;
  const list = useMemo(
    () => (unsyncedChats || []).map(({ chatID }) => chatID),
    [unsyncedChats],
  );
  const getChatIDSet = useMemo(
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
    setText("");
    setItems([]);
    (async () => {
      try {
        const chats = await chatStorage.getChatsByIDs(list || []);
        if (!isCancelled) {
          setItems(chats);
        }
      } catch (error) {
        console.error("Unable to load unsynced chats", error);
        if (!isCancelled) {
          setText(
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
    setText("");
    try {
      await onExportChats(list);
      setLastRemindedUnsyncedChats(Date.now());
    } catch (error) {
      console.error("Unable to export unsynced chats", error);
      setText(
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
      {text ? (
        <Paragraph mt="2" tone="error">
          {text}
        </Paragraph>
      ) : null}
      {list?.length ? (
        <Stack mt="2">
          {showRow ? (
            <Row justify="center" align="none">
              <LoadingSpinner />
            </Row>
          ) : (
            <Stack
              data-element-id="unsynced-chats-list"
              layout="column"
              overflow="yAuto"
              className="max-h-[50vh] overflow-x-hidden -mx-2"
            >
              {items.map((item) => (
                <Button
                  data-element-id="unsynced-chats-chat-item"
                  data-element-key={item.chatID || item.id}
                  rounded="lg"
                  layout="plainRow"
                  padding="iconMd"
                  align="start"
                  group
                  spaceX="2"
                  className="hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => {
                    onChatSelected(item);
                    setOpen(false);
                  }}
                  key={item.chatID || item.id}
                >
                  <span>
                    <Box box="9" shrinkNone tone="grayPale">
                      <ModelAndProviderIcons
                        size="medium"
                        model={item.model}
                        defaultURL={item.modelInfo?.iconUrl}
                      />
                    </Box>
                  </span>
                  <Text flex column fullWidth minZero>
                    <Text weight="semibold" truncate maxWidth="full">
                      {item.chatTitle || (
                        <i>
                          <Trans id="q2-WzE" /* New Chat */ />
                        </i>
                      )}
                    </Text>
                    <Text tone="captionGray" breakWords maxWidth="full">
                      {getChatIDSet.has(item.chatID || item.id) ? (
                        <Trans
                          id="Rn8CeS" /* This chat exceeds the sync size limit. */
                        />
                      ) : (
                        <Trans
                          id="sS9ydK" /* This chat contains data that cannot be saved to the cloud. Export a backup to keep a copy. */
                        />
                      )}
                    </Text>
                  </Text>
                </Button>
              ))}
            </Stack>
          )}
        </Stack>
      ) : null}
      <Row
        mt="5"
        mtSm="6"
        className="flex-col-reverse"
        responsiveRow
        extraClassName="sm:justify-end"
        gap="2"
        align="none"
      >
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
      </Row>
    </AppDialog>
  );
}
