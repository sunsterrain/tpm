import { DisclosureChevron } from "../../shared/ui/DisclosureChevron.tsx";
import { useEffect, useState } from "react";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.ts";
import { StorageDebug } from "./StorageDebug.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { Trans } from "@lingui/react";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { UnderlineButton } from "../../shared/ui/common/UnderlineButton.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { GaugeEndMark } from "./ui/GaugeEndMark.tsx";
import { StorageGaugeTrack } from "./ui/StorageGaugeTrack.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function DebugPagesSection(props: StackProps) {
  return <Stack mt="6" borderTop line="zinc" pt="4" {...props} />;
}

function StorageStatsDebugPagesButton(props: ButtonProps) {
  return (
    <Button
      layout="row"
      tone="gray"
      scale="sm"
      className="hover:text-gray-900 dark:hover:text-white"
      {...props}
    />
  );
}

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
      <Heading level={3} scale="xl" weight="bold">
        <Trans id="RlyAC4" /* Storage Stats */ />
      </Heading>
      <Stack textSize="xs" my="2">
        <Trans
          id="9jrTB-" /* All of your data is stored locally in your browser. Each browser has a different limit of... */
        />
      </Stack>
      {storageStats ? (
        <Stack my="4" textSize="xs">
          <Stack weight="semibold" textSize="sm">
            <Trans id="0ivkbP" /* Metadata & User Data: */ />{" "}
            <UnderlineButton
              data-element-id="storage-stats-report-toggle-button"
              onClick={() => {
                setShowStorageDebug((previousState) => !previousState);
              }}
            >
              <Trans id="in4V91" /* (View Report) */ />
            </UnderlineButton>
          </Stack>
          {showStorageDebug ? <StorageDebug /> : null}
          <div>
            <StorageGaugeTrack>
              <GaugeEndMark
                style={{
                  width: `${(storageStats.usedSpace / storageStats.totalSpace) * 100}%`,
                }}
              />
            </StorageGaugeTrack>
            <SplitRow>
              <div>
                <Trans id="2iTmdZ" /* Local Storage: */ />{" "}
                <b>{(storageStats.usedSpace / 1024 / 1024).toFixed(2) + " MB"}</b>
                {" ("}
                {storageStats.usagePercentage}%)
              </div>
              <div>
                <Trans id="ml4bvW" /* Limit: */ />{" "}
                <b>{(storageStats.totalSpace / 1024 / 1024).toFixed(2) + " MB"}</b>{" "}
              </div>
            </SplitRow>
          </div>
        </Stack>
      ) : null}
      {storageEstimate ? (
        <Stack my="4" textSize="xs">
          <Stack weight="semibold" textSize="sm">
            <Trans id="2tuzFd" /* Local Chat Data: */ />
          </Stack>
          <div>
            <StorageGaugeTrack>
              <GaugeEndMark
                style={{
                  width: `${(storageEstimate.usage! / storageEstimate.quota!) * 100}%`,
                }}
              />
            </StorageGaugeTrack>
            <SplitRow>
              <div>
                <Trans id="bV4ePT" /* IndexedDB: */ />{" "}
                <b>
                  {LocalizedFileSizeFormatter(
                    storageEstimate?.usageDetails?.indexedDB || storageEstimate?.usage || 0,
                  )}
                </b>{" "}
              </div>
              <div>
                <Trans id="ml4bvW" /* Limit: */ />{" "}
                <b>{LocalizedFileSizeFormatter(storageEstimate.quota || 0)}</b>{" "}
              </div>
            </SplitRow>
          </div>
        </Stack>
      ) : null}
      {chatRuntimeContext.serverHostConfig?.managed ? null : (
        <Stack textSize="xs" my="2" tone="error">
          <Trans
            id="vbl882"
            /* Please export and backup your chats regularly to avoid data lost! <0>Learn how to protect... */ components={{
              0: (
                <TextLink
                  data-element-id="storage-stats-data-loss-help-link"
                  target="_blank"
                  variant="link"
                  href="https://docs.typingmind.com/troubleshooting/your-chat-data-is-lost-causes-and-solutions"
                />
              ),
            }}
          />
        </Stack>
      )}
      <DebugPagesSection>
        <StorageStatsDebugPagesButton
          data-element-id="storage-stats-debug-pages-button"
          type="button"
          onClick={() => setIsExpanded((previousFlag) => !previousFlag)}
        >
          <DisclosureChevron width={16} height={16} me="1" expanded={isExpanded} />
          <Trans id="7lIehl" /* Debug pages */ />
        </StorageStatsDebugPagesButton>
        {isExpanded ? (
          <Stack mt="2" ms="5" textSize="sm">
            <TextLink
              data-element-id="storage-stats-debug-storage-link"
              href="/debug/storage"
              target="_blank"
              variant="link"
            >
              <Trans id="AAcIPu" /* Storage Debug */ />
            </TextLink>
          </Stack>
        ) : null}
      </DebugPagesSection>
    </div>
  );
}
