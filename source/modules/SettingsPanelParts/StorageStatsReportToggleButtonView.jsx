import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import * as React from "react";
import "../SettingsPanel.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.jsx";
import { StorageDebug } from "../StorageDebug.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { SectionHeading } from "../components/text/Headings.jsx";
import { UnderlineButton } from "../components/buttons/TextButtons.jsx";
import { BlueLink } from "../components/links/Links.jsx";
import { StorageStatsDebugPagesButton } from "../components/buttons/StorageStatsDebugPagesButton.jsx";
export function StorageStatsReportToggleButtonView() {
  let [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(null),
    [state3, setState3] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    chatRuntimeContext = useChatRuntimeContext();
  React.useEffect(() => {
    (async () => {
      let state22 = await navigator?.storage?.estimate?.();
      state22 && setState2(state22);
    })();
  }, []);
  React.useEffect(() => {
    var number = 0;
    for (var key in localStorage)
      if (localStorage.hasOwnProperty(key)) {
        number += localStorage.getItem(key)?.length || 0;
        key.substring(0, 5);
      }
    var amount = 5242880 - number;
    setState({
      usagePercentage: ((number / 5242880) * 100).toFixed(2),
      usedSpace: number,
      totalSpace: 5242880,
      availableSpace: amount,
    });
  }, []);
  return (
    <div>
      <SectionHeading>
        <Trans id="RlyAC4" />
      </SectionHeading>
      <div className="text-xs my-2">
        <Trans id="9jrTB-" />
      </div>
      {state ? (
        <div className="my-4 text-xs">
          <div className="font-semibold text-sm">
            <Trans id="0ivkbP" />{" "}
            <UnderlineButton
              data-element-id="storage-stats-report-toggle-button"
              onClick={() => {
                setState3((previousState3) => !previousState3);
              }}
            >
              <Trans id="in4V91" />
            </UnderlineButton>
          </div>
          {state3 ? <StorageDebug /> : null}
          <div>
            <div className="my-2 h-4 w-full bg-green-500 rounded-lg overflow-hidden relative">
              <div
                style={{
                  width: `${(state.usedSpace / state.totalSpace) * 100}%`,
                }}
                className="h-4 w-full bg-red-500 absolute top-0 start-0 bottom-0"
              />
            </div>
            <div className="flex items-center justify-between ">
              <div>
                <Trans id="2iTmdZ" />{" "}
                <b>{(state.usedSpace / 1024 / 1024).toFixed(2) + " MB"}</b>
                {" ("}
                {state.usagePercentage}%)
              </div>
              <div>
                <Trans id="ml4bvW" />{" "}
                <b>
                  {(state.totalSpace / 1024 / 1024).toFixed(2) + " MB"}
                </b>{" "}
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {state2 ? (
        <div className="my-4 text-xs">
          <div className="font-semibold text-sm">
            <Trans id="2tuzFd" />
          </div>
          <div>
            <div className="my-2 h-4 w-full bg-green-500 rounded-lg overflow-hidden relative">
              <div
                style={{
                  width: `${(state2.usage / state2.quota) * 100}%`,
                }}
                className="h-4 w-full bg-red-500 absolute top-0 start-0 bottom-0"
              />
            </div>
            <div className="flex items-center justify-between ">
              <div>
                <Trans id="bV4ePT" />{" "}
                <b>
                  {LocalizedFileSizeFormatter(
                    state2?.usageDetails?.indexedDB || state2?.usage || 0,
                  )}
                </b>{" "}
              </div>
              <div>
                <Trans id="ml4bvW" />{" "}
                <b>{LocalizedFileSizeFormatter(state2.quota || 0)}</b>{" "}
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {chatRuntimeContext.serverHostConfig?.managed ? null : (
        <div className="text-xs my-2 text-red-500">
          <Trans
            id="vbl882"
            components={{
              0: (
                <BlueLink
                  data-element-id="storage-stats-data-loss-help-link"
                  target="_blank"
                  href="https://docs.typingmind.com/troubleshooting/your-chat-data-is-lost-causes-and-solutions"
                />
              ),
            }}
          />
        </div>
      )}
      <div className="mt-6 border-t border-gray-200 dark:border-zinc-700 pt-4">
        <StorageStatsDebugPagesButton
          type="button"
          onClick={() => setFlag((previousFlag) => !previousFlag)}
        >
          <ChevronRightIcon
            width={16}
            height={16}
            className={`me-1 transition-transform ${flag ? "rotate-90 rtl:-rotate-90" : ""}`}
          />
          <Trans id="7lIehl" />
        </StorageStatsDebugPagesButton>
        {flag ? (
          <div className="mt-2 ms-5 text-sm">
            <BlueLink
              data-element-id="storage-stats-debug-storage-link"
              href="/debug/storage"
              target="_blank"
            >
              <Trans id="AAcIPu" />
            </BlueLink>
          </div>
        ) : null}
      </div>
    </div>
  );
}
