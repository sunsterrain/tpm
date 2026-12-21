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
export function UnsyncedChatsDialog({
  open,
  setOpen,
  onChatSelected,
  onExportChats,
}) {
  let { syncDetails } = useSession(),
    [, i] = useLastRemindedUnsyncedChats2(0),
    [r, l] = React.useState([]),
    [o, d] = React.useState(false),
    [c, u] = React.useState(""),
    [m, x] = React.useState(false),
    p = syncDetails?.unsyncedChats,
    b = React.useMemo(() => (p || []).map(({ chatID }) => chatID), [p]),
    j = React.useMemo(
      () =>
        new Set(
          (p || [])
            .filter(({ reason }) => "too_large" === reason)
            .map(({ chatID }) => chatID),
        ),
      [p],
    );
  React.useEffect(() => {
    if (!open) return;
    let t = false;
    d(true);
    u("");
    l([]);
    (async () => {
      try {
        let e = await chatStorage.getChatsByIDs(b || []);
        t || l(e);
      } catch (error) {
        console.error("Unable to load unsynced chats", error);
        t ||
          u(
            i18n._({
              id: "r0lCQR",
            }),
          );
      } finally {
        t || d(false);
      }
    })();
    return () => {
      t = true;
    };
  }, [b, open]);
  let v = async () => {
      x(true);
      u("");
      try {
        await onExportChats(b);
        i(Date.now());
      } catch (error) {
        console.error("Unable to export unsynced chats", error);
        u(
          i18n._({
            id: "KJ-FME",
          }),
        );
      } finally {
        x(false);
      }
    },
    w = r.length > 0;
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
            0: b?.length || 0,
          }}
        />
      </div>
      {c ? <p className="mt-2 text-red-500">{c}</p> : null}
      {b?.length ? (
        <div className="mt-2">
          {o ? (
            <div className="flex justify-center">
              <LoadingSpinner />
            </div>
          ) : (
            <div
              data-element-id="unsynced-chats-list"
              className="flex flex-col max-h-[50vh] overflow-y-auto overflow-x-hidden -mx-2"
            >
              {r.map((e) => (
                <button
                  data-element-id="unsynced-chats-chat-item"
                  data-element-key={e.chatID || e.id}
                  className="flex space-x-2 text-start group hover:bg-gray-100 dark:hover:bg-gray-600 p-2 rounded-lg"
                  onClick={() => {
                    onChatSelected(e);
                    setOpen(false);
                  }}
                  key={e.chatID || e.id}
                >
                  <span>
                    <div className="text-gray-300 h-9 w-9 flex-shrink-0">
                      <ModelAndProviderIcons
                        size="medium"
                        model={e.model}
                        defaultURL={e.modelInfo?.iconUrl}
                      />
                    </div>
                  </span>
                  <span className="flex flex-col w-full min-w-0">
                    <span className="font-semibold truncate max-w-full">
                      {e.chatTitle || (
                        <i>
                          <Trans id="q2-WzE" />
                        </i>
                      )}
                    </span>
                    <span className="text-gray-500 break-words max-w-full">
                      {j.has(e.chatID || e.id) ? (
                        <Trans id="Rn8CeS" />
                      ) : (
                        <Trans id="sS9ydK" />
                      )}
                    </span>
                  </span>
                </button>
              ))}
            </div>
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
        {w ? (
          <ThemedButton
            data-element-id="unsynced-chats-export-button"
            onClick={v}
            disabled={m || o}
          >
            {m ? <LoadingSpinner /> : <ArrowUpIcon className="w-4 h-4" />}
            <span>
              <Trans id="_j9Vjn" />
            </span>
          </ThemedButton>
        ) : null}
      </div>
    </AppDialog>
  );
}
