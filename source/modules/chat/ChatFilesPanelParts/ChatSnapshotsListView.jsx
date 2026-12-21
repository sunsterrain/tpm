import { CloudFilledIcon } from "../../icons/CloudFilledIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import * as React from "react";
import { U } from "../ChatFilesPanel.jsx";
import { SnapshotErrorTranslations } from "../../i18n/SnapshotErrorTranslations.jsx";
import { resolveApiOrigin, formatBytes } from "../../ChatUtilities.jsx";
import { isAnonymousCloudUser } from "../../Toolbox.jsx";
import { useHostedUser } from "../../account/HostedUserProvider.jsx";
import JsCookieJsCookie from "js-cookie";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
export function ChatSnapshotsListView({
  chatID,
  onRequestCloudLogin,
  onViewSnapshot,
}) {
  let [d, r] = React.useState(false),
    [c, x] = React.useState(null),
    [h, f] = React.useState([]),
    { cloudTokenPayload } = useHostedUser(),
    p = !!cloudTokenPayload;
  return (React.useEffect(() => {
    p &&
      chatID &&
      (async () => {
        try {
          let t;
          r(true);
          x("");
          let a = JsCookieJsCookie.get("typingmindcloud_token"),
            l = isAnonymousCloudUser() ? "" : resolveApiOrigin();
          try {
            t = await fetch(l + `/api/sync-v2/chats/${chatID}/snapshots`, {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + a,
              },
            });
          } catch (error) {
            f([]);
            return;
          }
          if (404 === t.status) return void f([]);
          if (t.status >= 400) {
            let e = await t.json(),
              a = SnapshotErrorTranslations(e.error);
            if (a) return void x(i18n._(a));
            x(e.userMessage || i18n._(U));
            return;
          }
          if (!t.ok) return void x(i18n._(U));
          let i = await t.json();
          f(i.snapshots || []);
        } catch (error) {
          x(i18n._(U));
          console.error(error);
        } finally {
          r(false);
        }
      })();
  }, [chatID, p]),
  p) ? (
    d ? (
      <div className="flex items-center justify-center py-8">
        <LoadingSpinner className="w-6 h-6 text-slate-500" />
      </div>
    ) : c ? (
      <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
        <p className="text-sm text-red-500">{c}</p>
      </div>
    ) : 0 === h.length ? (
      <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          <Trans id="GPB6W-" />
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          <Trans id="S1f7ll" />
        </p>
      </div>
    ) : (
      <div className="space-y-2">
        <div className="text-sm text-slate-500 dark:text-slate-400 px-2">
          <Trans
            id="GsuenF"
            values={{
              0: h.length,
            }}
          />
        </div>
        <div
          data-element-id="chat-snapshots-list"
          className="flex flex-col divide-y divide-slate-900/5 dark:divide-white/5 max-h-[300px] overflow-y-auto"
        >
          {h.map((e) => (
            <div
              data-element-id="chat-snapshots-item"
              data-element-key={e.id}
              className="py-2 px-2 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg transition-colors"
              key={e.id}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0 flex-1 text-sm">
                <span className="text-slate-900 dark:text-white shrink-0">
                  {new Date(e.createdAt).toLocaleString()}
                </span>
                <span className="text-slate-400 dark:text-slate-500">•</span>
                <span className="text-slate-500 dark:text-slate-400">
                  <Trans
                    id="7dDfMK"
                    values={{
                      0: e.messagesCount || 0,
                    }}
                  />
                </span>
                <span className="text-slate-400 dark:text-slate-500">•</span>
                <span className="text-slate-500 dark:text-slate-400">
                  {formatBytes(e.size || 0)}
                </span>
              </div>
              <button
                data-element-id="chat-snapshots-view-button"
                type="button"
                onClick={() => onViewSnapshot?.(e.id)}
                className="shrink-0 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                <Trans id="jpctdh" />
              </button>
            </div>
          ))}
        </div>
      </div>
    )
  ) : (
    <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
      <div className="p-4 rounded-full bg-slate-100 dark:bg-white/10">
        <CloudFilledIcon className="w-8 h-8 text-slate-400 dark:text-slate-500" />
      </div>
      <div className="space-y-2">
        <p className="font-medium text-slate-900 dark:text-white">
          <Trans id="j1yyns" />
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
          <Trans id="-sVqkY" />
        </p>
      </div>
      {onRequestCloudLogin ? (
        <button
          data-element-id="chat-snapshots-cloud-login-button"
          type="button"
          onClick={onRequestCloudLogin}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          <Trans id="c8Vv2J" />
        </button>
      ) : null}
    </div>
  );
}
