import { DisclosureChevron } from "../../shared/ui/DisclosureChevron.tsx";
import { useEffect, useState } from "react";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";
import { StorageDebug } from "./StorageDebug.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { Trans } from "@lingui/react";

import { UnderlineButton } from "../../shared/ui/common/UnderlineButton.tsx";
import { GaugeEndMark } from "./ui/GaugeEndMark.tsx";
import { StorageGaugeTrack } from "./ui/StorageGaugeTrack.tsx";
import { Button } from "../../shared/ui/Button.tsx";

export function StorageStats() {
  const [storageStats, setStorageStats] = useState<{
    usagePercentage: string;
    usedSpace: number;
    totalSpace: number;
    availableSpace: number;
  } | null>(null);
  const [storageEstimate, setStorageEstimate] = useState<any>(null);
  const [showStorageDebug, setShowStorageDebug] = useState<boolean | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  useEffect(() => {
    (async () => {
      const estimateResult = await navigator?.storage?.estimate?.();
      if (estimateResult) {
        setStorageEstimate(estimateResult);
      }
    })();
  }, []);
  useEffect(() => {
    let usedSpace = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        usedSpace += localStorage.getItem(key)?.length || 0;
        key.substring(0, 5);
      }
    }
    const availableSpace = 5242880 - usedSpace;
    setStorageStats({
      usagePercentage: ((usedSpace / 5242880) * 100).toFixed(2),
      usedSpace,
      totalSpace: 5242880,
      availableSpace,
    });
  }, []);
  return (
    <div>
      <h3 className="text-xl font-bold">
        <Trans id="Storage Stats" />
      </h3>
      <div className="text-xs my-2">
        <Trans id="All of your data is stored locally in your browser. Each browser has a different limit of how much data you can store. If you are running out of space, you can delete some of your old chats." />
      </div>
      {storageStats ? (
        <div className="my-4 text-xs">
          <div className="font-semibold text-sm">
            <Trans id={"Metadata & User Data:"} />{" "}
            <UnderlineButton
              data-element-id="storage-stats-report-toggle-button"
              onClick={() => {
                setShowStorageDebug((previousState) => !previousState);
              }}
            >
              <Trans id="(View Report)" />
            </UnderlineButton>
          </div>
          {showStorageDebug ? <StorageDebug /> : null}
          <div>
            <StorageGaugeTrack>
              <GaugeEndMark
                style={{
                  width: `${(storageStats.usedSpace / storageStats.totalSpace) * 100}%`,
                }}
              />
            </StorageGaugeTrack>
            <div className="flex justify-between items-center">
              <div>
                <Trans id="Local Storage:" />{" "}
                <b>{(storageStats.usedSpace / 1024 / 1024).toFixed(2) + " MB"}</b>
                {" ("}
                {storageStats.usagePercentage}%)
              </div>
              <div>
                <Trans id="Limit:" />{" "}
                <b>{(storageStats.totalSpace / 1024 / 1024).toFixed(2) + " MB"}</b>{" "}
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {storageEstimate ? (
        <div className="my-4 text-xs">
          <div className="font-semibold text-sm">
            <Trans id="Local Chat Data:" />
          </div>
          <div>
            <StorageGaugeTrack>
              <GaugeEndMark
                style={{
                  width: `${(storageEstimate.usage! / storageEstimate.quota!) * 100}%`,
                }}
              />
            </StorageGaugeTrack>
            <div className="flex justify-between items-center">
              <div>
                <Trans id="IndexedDB:" />{" "}
                <b>
                  {LocalizedFileSizeFormatter(
                    storageEstimate?.usageDetails?.indexedDB || storageEstimate?.usage || 0,
                  )}
                </b>{" "}
              </div>
              <div>
                <Trans id="Limit:" />{" "}
                <b>{LocalizedFileSizeFormatter(storageEstimate.quota || 0)}</b>{" "}
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {chatRuntimeContext.serverHostConfig?.managed ? null : (
        <div className="text-xs my-2 text-red-500">
          <Trans
            id="Please export and backup your chats regularly to avoid data lost! <0>Learn how to protect your data.</0>"
            components={{
              0: (
                <a
                  data-element-id="storage-stats-data-loss-help-link"
                  target="_blank"
                  className="hover:underline text-blue-500"
                  href="https://docs.typingmind.com/troubleshooting/your-chat-data-is-lost-causes-and-solutions"
                />
              ),
            }}
          />
        </div>
      )}
      <div className="mt-6 border-t border-gray-200 dark:border-zinc-700 pt-4">
        <Button
          className="flex items-center text-gray-600 dark:text-gray-400 text-sm hover:text-gray-900 dark:hover:text-white"
          data-element-id="storage-stats-debug-pages-button"
          type="button"
          onClick={() => setIsExpanded((previousFlag) => !previousFlag)}
        >
          <DisclosureChevron width={16} height={16} className="me-1" expanded={isExpanded} />
          <Trans id="Debug pages" />
        </Button>
        {isExpanded ? (
          <div className="mt-2 ms-5 text-sm">
            <a
              data-element-id="storage-stats-debug-storage-link"
              href="/debug/storage"
              target="_blank"
              className="hover:underline text-blue-500"
            >
              <Trans id="Storage Debug" />
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
