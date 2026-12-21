import { ArrowUpIcon } from "../icons/ArrowUpIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { SessionApi, useLastRemindedUnsyncedChats2, ChatStorageSection17, Locale, DialogApi, Translation, LoadingSpinnerApi, ModelAndProviderIconsApi, ThemedButtonApi, ArrowUpIconApi } from "../ChatPage.jsx";
import * as React from "react";
export function UnsyncedChatsDialog({
  open,
  setOpen,
  onChatSelected,
  onExportChats
}) {
  let {
      syncDetails
    } = (0, SessionApi.S)(),
    [, i] = useLastRemindedUnsyncedChats2(0),
    [r, l] = (0, React.useState)([]),
    [o, d] = (0, React.useState)(false),
    [c, u] = (0, React.useState)(""),
    [m, x] = (0, React.useState)(false),
    p = syncDetails?.unsyncedChats,
    b = (0, React.useMemo)(() => (p || []).map(({
      chatID
    }) => chatID), [p]),
    j = (0, React.useMemo)(() => new Set((p || []).filter(({
      reason
    }) => "too_large" === reason).map(({
      chatID
    }) => chatID)), [p]);
  (0, React.useEffect)(() => {
    if (!open) return;
    let t = false;
    return d(true), u(""), l([]), (async () => {
      try {
        let e = await ChatStorageSection17.T.getChatsByIDs(b || []);
        t || l(e);
      } catch (error) {
        console.error("Unable to load unsynced chats", error), t || u(Locale.f._({
          id: "r0lCQR"
        }));
      } finally {
        t || d(false);
      }
    })(), () => {
      t = true;
    };
  }, [b, open]);
  let v = async () => {
      x(true), u("");
      try {
        await onExportChats(b), i(Date.now());
      } catch (error) {
        console.error("Unable to export unsynced chats", error), u(Locale.f._({
          id: "KJ-FME"
        }));
      } finally {
        x(false);
      }
    },
    w = r.length > 0;
  return <DialogApi.f data-element-id={"unsynced-chats-dialog"} open={open} setOpen={setOpen} showCloseButton={false}>
      {[<h2 className={"text-center text-xl font-semibold"}>
          {<Translation.O id={"VhCKOJ"} />}
        </h2>, <div className={"mt-4"}>
          {<Translation.O id={"vu7M43"} values={{
        0: b?.length || 0
      }} />}
        </div>, c ? <p className={"mt-2 text-red-500"}>{c}</p> : null, b?.length ? <div className={"mt-2"}>
            {o ? <div className={"flex justify-center"}>{<LoadingSpinner />}</div> : <div data-element-id={"unsynced-chats-list"} className={"flex flex-col max-h-[50vh] overflow-y-auto overflow-x-hidden -mx-2"}>
                {r.map(e => <button data-element-id={"unsynced-chats-chat-item"} data-element-key={e.chatID || e.id} className={"flex space-x-2 text-start group hover:bg-gray-100 dark:hover:bg-gray-600 p-2 rounded-lg"} onClick={() => {
          onChatSelected(e), setOpen(false);
        }} key={e.chatID || e.id}>
                    {[<span>
                        {<div className={"text-gray-300 h-9 w-9 flex-shrink-0"}>
                            {<ModelAndProviderIconsApi.f size={"medium"} model={e.model} defaultURL={e.modelInfo?.iconUrl} />}
                          </div>}
                      </span>, <span className={"flex flex-col w-full min-w-0"}>
                        {[<span className={"font-semibold truncate max-w-full"}>
                            {e.chatTitle || <i>{<Translation.O id={"q2-WzE"} />}</i>}
                          </span>, <span className={"text-gray-500 break-words max-w-full"}>
                            {j.has(e.chatID || e.id) ? <Translation.O id={"Rn8CeS"} /> : <Translation.O id={"sS9ydK"} />}
                          </span>]}
                      </span>]}
                  </button>)}
              </div>}
          </div> : null, <div className={"mt-5 sm:mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2"}>
          {[<ThemedButton data-element-id={"close-modal-button"} theme={"light-slate"} onClick={() => setOpen(false)}>
              {<Translation.O id={"yz7wBu"} />}
            </ThemedButton>, w ? <ThemedButton data-element-id={"unsynced-chats-export-button"} onClick={v} disabled={m || o}>
                {[m ? <LoadingSpinner /> : <ArrowUpIcon className={"w-4 h-4"} />, <span>{<Translation.O id={"_j9Vjn"} />}</span>]}
              </ThemedButton> : null]}
        </div>]}
    </DialogApi.f>;
}
