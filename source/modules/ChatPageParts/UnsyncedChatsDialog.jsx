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
import * as React from "react";
import { UnsyncedChatsList } from "../components/layout/UnsyncedChatsList.jsx";
import { UnsyncedChatsChatItem } from "../components/buttons/UnsyncedChatsChatItem.jsx";
export function UnsyncedChatsDialog({
  open,
  setOpen,
  onChatSelected,
  onExportChats,
}) {
  let { syncDetails } = useSession(),
    [, callback] = useLastRemindedUnsyncedChats2(0),
    [items, setItems] = React.useState([]),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [flag2, setFlag2] = React.useState(false),
    unsyncedChats = syncDetails?.unsyncedChats,
    list = React.useMemo(
      () => (unsyncedChats || []).map(({ chatID }) => chatID),
      [unsyncedChats],
    ),
    value = React.useMemo(
      () =>
        new Set(
          (unsyncedChats || [])
            .filter(({ reason }) => "too_large" === reason)
            .map(({ chatID }) => chatID),
        ),
      [unsyncedChats],
    );
  React.useEffect(() => {
    if (!open) return;
    let flag3 = false;
    setFlag(true);
    setText("");
    setItems([]);
    (async () => {
      try {
        let items2 = await chatStorage.getChatsByIDs(list || []);
        flag3 || setItems(items2);
      } catch (error) {
        console.error("Unable to load unsynced chats", error);
        flag3 ||
          setText(
            i18n._({
              id: "r0lCQR",
            }),
          );
      } finally {
        flag3 || setFlag(false);
      }
    })();
    return () => {
      flag3 = true;
    };
  }, [list, open]);
  let handleClick = async () => {
      setFlag2(true);
      setText("");
      try {
        await onExportChats(list);
        callback(Date.now());
      } catch (error) {
        console.error("Unable to export unsynced chats", error);
        setText(
          i18n._({
            id: "KJ-FME",
          }),
        );
      } finally {
        setFlag2(false);
      }
    },
    matches = items.length > 0;
  return (
    <AppDialog
      data-element-id="unsynced-chats-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <h2 className="text-center text-xl font-semibold">
        <Trans id="VhCKOJ" />
      </h2>
      <div className="mt-4">
        <Trans
          id="vu7M43"
          values={{
            0: list?.length || 0,
          }}
        />
      </div>
      {text ? <p className="mt-2 text-red-500">{text}</p> : null}
      {list?.length ? (
        <div className="mt-2">
          {flag ? (
            <div className="flex justify-center">
              <LoadingSpinner />
            </div>
          ) : (
            <UnsyncedChatsList>
              {items.map((item) => (
                <UnsyncedChatsChatItem
                  data-element-key={item.chatID || item.id}
                  onClick={() => {
                    onChatSelected(item);
                    setOpen(false);
                  }}
                  key={item.chatID || item.id}
                >
                  <span>
                    <div className="text-gray-300 h-9 w-9 flex-shrink-0">
                      <ModelAndProviderIcons
                        size="medium"
                        model={item.model}
                        defaultURL={item.modelInfo?.iconUrl}
                      />
                    </div>
                  </span>
                  <span className="flex flex-col w-full min-w-0">
                    <span className="font-semibold truncate max-w-full">
                      {item.chatTitle || (
                        <i>
                          <Trans id="q2-WzE" />
                        </i>
                      )}
                    </span>
                    <span className="text-gray-500 break-words max-w-full">
                      {value.has(item.chatID || item.id) ? (
                        <Trans id="Rn8CeS" />
                      ) : (
                        <Trans id="sS9ydK" />
                      )}
                    </span>
                  </span>
                </UnsyncedChatsChatItem>
              ))}
            </UnsyncedChatsList>
          )}
        </div>
      ) : null}
      <div className="mt-5 sm:mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
        <ThemedButton
          data-element-id="close-modal-button"
          theme="light-slate"
          onClick={() => setOpen(false)}
        >
          <Trans id="yz7wBu" />
        </ThemedButton>
        {matches ? (
          <ThemedButton
            data-element-id="unsynced-chats-export-button"
            onClick={handleClick}
            disabled={flag2 || flag}
          >
            {flag2 ? <LoadingSpinner /> : <ArrowUpIcon className="w-4 h-4" />}
            <span>
              <Trans id="_j9Vjn" />
            </span>
          </ThemedButton>
        ) : null}
      </div>
    </AppDialog>
  );
}
