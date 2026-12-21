import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import * as React from "react";
import "../SettingsPanel.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.jsx";
import { StorageDebug } from "../StorageDebug.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
export function StorageStatsReportToggleButtonView() {
  let [e, a] = React.useState(null),
    [l, i] = React.useState(null),
    [n, r] = React.useState(null),
    [d, o] = React.useState(false),
    c = useChatRuntimeContext();
  React.useEffect(() => {
    (async () => {
      let e = await navigator?.storage?.estimate?.();
      e && i(e);
    })();
  }, []);
  React.useEffect(() => {
    var e = 0;
    for (var t in localStorage)
      if (localStorage.hasOwnProperty(t)) {
        e += localStorage.getItem(t)?.length || 0;
        t.substring(0, 5);
      }
    var s = 5242880 - e;
    a({
      usagePercentage: ((e / 5242880) * 100).toFixed(2),
      usedSpace: e,
      totalSpace: 5242880,
      availableSpace: s,
    });
  }, []);
  return (
    <div>
      <h3 className="text-xl font-bold">
        <Trans id="RlyAC4" />
      </h3>
      <div className="text-xs my-2">
        <Trans id="9jrTB-" />
      </div>
      {e ? (
        <div className="my-4 text-xs">
          <div className="font-semibold text-sm">
            <Trans id="0ivkbP" />{" "}
            <button
              data-element-id="storage-stats-report-toggle-button"
              className="text-blue-500 hover:underline"
              onClick={() => {
                r((e) => !e);
              }}
            >
              <Trans id="in4V91" />
            </button>
          </div>
          {n ? <StorageDebug /> : null}
          <div>
            <div className="my-2 h-4 w-full bg-green-500 rounded-lg overflow-hidden relative">
              <div
                style={{
                  width: `${(e.usedSpace / e.totalSpace) * 100}%`,
                }}
                className="h-4 w-full bg-red-500 absolute top-0 start-0 bottom-0"
              />
            </div>
            <div className="flex items-center justify-between ">
              <div>
                <Trans id="2iTmdZ" />{" "}
                <b>{(e.usedSpace / 1024 / 1024).toFixed(2) + " MB"}</b>
                {" ("}
                {e.usagePercentage}%)
              </div>
              <div>
                <Trans id="ml4bvW" />{" "}
                <b>{(e.totalSpace / 1024 / 1024).toFixed(2) + " MB"}</b>{" "}
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {l ? (
        <div className="my-4 text-xs">
          <div className="font-semibold text-sm">
            <Trans id="2tuzFd" />
          </div>
          <div>
            <div className="my-2 h-4 w-full bg-green-500 rounded-lg overflow-hidden relative">
              <div
                style={{
                  width: `${(l.usage / l.quota) * 100}%`,
                }}
                className="h-4 w-full bg-red-500 absolute top-0 start-0 bottom-0"
              />
            </div>
            <div className="flex items-center justify-between ">
              <div>
                <Trans id="bV4ePT" />{" "}
                <b>
                  {LocalizedFileSizeFormatter(
                    l?.usageDetails?.indexedDB || l?.usage || 0,
                  )}
                </b>{" "}
              </div>
              <div>
                <Trans id="ml4bvW" />{" "}
                <b>{LocalizedFileSizeFormatter(l.quota || 0)}</b>{" "}
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {c.serverHostConfig?.managed ? null : (
        <div className="text-xs my-2 text-red-500">
          <Trans
            id="vbl882"
            components={{
              0: (
                <a
                  data-element-id="storage-stats-data-loss-help-link"
                  target="_blank"
                  className="text-blue-500 hover:underline"
                  href="https://docs.typingmind.com/troubleshooting/your-chat-data-is-lost-causes-and-solutions"
                />
              ),
            }}
          />
        </div>
      )}
      <div className="mt-6 border-t border-gray-200 dark:border-zinc-700 pt-4">
        <button
          data-element-id="storage-stats-debug-pages-button"
          type="button"
          className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          onClick={() => o((e) => !e)}
        >
          <ChevronRightIcon
            width={16}
            height={16}
            className={`me-1 transition-transform ${d ? "rotate-90 rtl:-rotate-90" : ""}`}
          />
          <Trans id="7lIehl" />
        </button>
        {d ? (
          <div className="mt-2 ms-5 text-sm">
            <a
              data-element-id="storage-stats-debug-storage-link"
              href="/debug/storage"
              target="_blank"
              className="text-blue-500 hover:underline"
            >
              <Trans id="AAcIPu" />
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
