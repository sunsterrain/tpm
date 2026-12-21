import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import { ar } from "../ChatPage.jsx";
import { RefreshIcon } from "../ChatStorage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { SnapshotErrorTranslations } from "../i18n/SnapshotErrorTranslations.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { isAnonymousCloudUser } from "../Toolbox.jsx";
import JsCookieJsCookie from "js-cookie";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { CharacterSummary } from "./CharacterSummary.jsx";
export function ChatSnapshotViewerDialogView({
  open,
  setOpen,
  chatID,
  snapshotID,
  onRestore,
}) {
  let [i, r] = React.useState(false),
    [l, o] = React.useState(null),
    [d, c] = React.useState(null);
  React.useEffect(() => {
    open &&
      chatID &&
      snapshotID &&
      (async () => {
        try {
          r(true);
          o("");
          c(null);
          let e = JsCookieJsCookie.get("typingmindcloud_token"),
            t = isAnonymousCloudUser() ? "" : resolveApiOrigin(),
            n = await fetch(
              t + `/api/sync-v2/chats/${chatID}/snapshots/${snapshotID}`,
              {
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + e,
                },
              },
            );
          if (n.status >= 400) {
            let e = await n.json(),
              t = SnapshotErrorTranslations(e.error);
            if (t) return void o(i18n._(t));
            o(e.userMessage || i18n._(ar));
            return;
          }
          if (!n.ok) return void o(i18n._(ar));
          let i = await n.json();
          c(i.snapshot);
        } catch (error) {
          o(i18n._(ar));
          console.error(error);
        } finally {
          r(false);
        }
      })();
  }, [open, chatID, snapshotID]);
  let u = d?.data,
    m = d?.createdAt ? new Date(d.createdAt).toLocaleString() : "";
  return (
    <AppDialog
      data-element-id="chat-snapshot-viewer-dialog"
      open={open}
      setOpen={setOpen}
      max={true}
      position="top"
      showCloseButton={false}
    >
      <div className="flex flex-col h-[80vh]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold">
              <Trans id="VQlqd2" />
            </h2>
            {m ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">{m}</p>
            ) : null}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <ThemedButton
              data-element-id="chat-snapshot-viewer-clone-button"
              theme="slate"
              onClick={() => {
                setOpen(false);
                setTimeout(() => {
                  onRestore(u);
                }, 300);
              }}
              disabled={!u}
            >
              <RefreshIcon className="w-4 h-4" />
              <span className="hidden sm:inline">
                <Trans id="EHhaDa" />
              </span>
              <span className="sm:hidden">
                <Trans id="9UQ730" />
              </span>
            </ThemedButton>
            <ThemedButton
              data-element-id="chat-snapshot-viewer-close-button"
              theme="transparent"
              onClick={() => setOpen(false)}
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="yz7wBu" />
            </ThemedButton>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto mt-4">
          {i ? (
            <div className="flex items-center justify-center py-16">
              <LoadingSpinner className="w-6 h-6 text-slate-500" />
            </div>
          ) : l ? (
            <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
              <p className="text-sm text-red-500">{l}</p>
            </div>
          ) : u ? (
            <CharacterSummary chat={u} showThinkingBlock={true} />
          ) : null}
        </div>
      </div>
    </AppDialog>
  );
}
