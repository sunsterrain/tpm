import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import { JsCookie, ToolboxSection3, ChatUtilitiesApi, SnapshotErrorTranslationsApi, Locale, ar, DialogApi, Translation, ThemedButtonApi, ChatStorageSection12, CloseIconApi, LoadingSpinnerApi } from "../ChatPage.jsx";
import { CharacterSummary } from "./CharacterSummary.jsx";
export function ChatSnapshotViewerDialogView({
  open,
  setOpen,
  chatID,
  snapshotID,
  onRestore
}) {
  let [i, r] = (0, React.useState)(false),
    [l, o] = (0, React.useState)(null),
    [d, c] = (0, React.useState)(null);
  (0, React.useEffect)(() => {
    open && chatID && snapshotID && (async () => {
      try {
        r(true), o(""), c(null);
        let e = JsCookie.f.get("typingmindcloud_token"),
          t = (0, ToolboxSection3.V)() ? "" : (0, ChatUtilitiesApi.resolveApiOrigin)(),
          n = await fetch(t + `/api/sync-v2/chats/${chatID}/snapshots/${snapshotID}`, {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + e
            }
          });
        if (n.status >= 400) {
          let e = await n.json(),
            t = (0, SnapshotErrorTranslationsApi.f)(e.error);
          if (t) return void o(Locale.f._(t));
          o(e.userMessage || Locale.f._(ar));
          return;
        }
        if (!n.ok) return void o(Locale.f._(ar));
        let i = await n.json();
        c(i.snapshot);
      } catch (error) {
        o(Locale.f._(ar)), console.error(error);
      } finally {
        r(false);
      }
    })();
  }, [open, chatID, snapshotID]);
  let u = d?.data,
    m = d?.createdAt ? new Date(d.createdAt).toLocaleString() : "";
  return <DialogApi.f data-element-id={"chat-snapshot-viewer-dialog"} open={open} setOpen={setOpen} max={true} position={"top"} showCloseButton={false}>
      {<div className={"flex flex-col h-[80vh]"}>
          {[<div className={"flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10"}>
              {[<div className={"min-w-0"}>
                  {[<h2 className={"text-lg font-semibold"}>
                      {<Translation.O id={"VQlqd2"} />}
                    </h2>, m ? <p className={"text-sm text-slate-500 dark:text-slate-400"}>
                        {m}
                      </p> : null]}
                </div>, <div className={"flex items-center gap-2 shrink-0"}>
                  {[<ThemedButton data-element-id={"chat-snapshot-viewer-clone-button"} theme={"slate"} onClick={() => {
            setOpen(false), setTimeout(() => {
              onRestore(u);
            }, 300);
          }} disabled={!u}>
                      {[<ChatStorageSection12.f className={"w-4 h-4"} />, <span className={"hidden sm:inline"}>
                          {<Translation.O id={"EHhaDa"} />}
                        </span>, <span className={"sm:hidden"}>
                          {<Translation.O id={"9UQ730"} />}
                        </span>]}
                    </ThemedButton>, <ThemedButton data-element-id={"chat-snapshot-viewer-close-button"} theme={"transparent"} onClick={() => setOpen(false)}>
                      {[<CloseIcon className={"w-4 h-4"} />, <Translation.O id={"yz7wBu"} />]}
                    </ThemedButton>]}
                </div>]}
            </div>, <div className={"flex-1 overflow-y-auto mt-4"}>
              {i ? <div className={"flex items-center justify-center py-16"}>
                  {<LoadingSpinner className={"w-6 h-6 text-slate-500"} />}
                </div> : l ? <div className={"flex flex-col items-center justify-center gap-2 py-16 text-center"}>
                  {<p className={"text-sm text-red-500"}>{l}</p>}
                </div> : u ? <CharacterSummary chat={u} showThinkingBlock={true} /> : null}
            </div>]}
        </div>}
    </DialogApi.f>;
}
