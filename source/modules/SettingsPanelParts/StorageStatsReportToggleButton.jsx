import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { useEffect, useState } from "react";
import "../SettingsPanel.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.jsx";
import { StorageDebug } from "../StorageDebug.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { Heading } from "../components/ui/Heading.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { UnderlineButton } from "../components/common/UnderlineButton.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
export function StorageStatsReportToggleButton() {
  const [state, setState] = useState(null);
  const [storageEstimate, setStorageEstimate] = useState(null);
  const [showStorageDebug, setShowStorageDebug] = useState(null);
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
    let number = 0;
    for (var key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        number += localStorage.getItem(key)?.length || 0;
        key.substring(0, 5);
      }
    }
    const amount = 5242880 - number;
    setState({
      usagePercentage: ((number / 5242880) * 100).toFixed(2),
      usedSpace: number,
      totalSpace: 5242880,
      availableSpace: amount,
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
      {state ? (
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
            <Stack
              my="2"
              className="h-4"
              fullWidth
              extraClassName="bg-green-500"
              rounded="lg"
              overflow="hidden"
              position="relative"
            >
              <Box
                style={{
                  width: `${(state.usedSpace / state.totalSpace) * 100}%`,
                }}
                edges="topStart"
                fullWidth
                position="absolute"
                fill="dot"
                insetTo="bottom"
                className="h-4"
              />
            </Stack>
            <SplitRow>
              <div>
                <Trans id="2iTmdZ" /* Local Storage: */ />{" "}
                <b>{(state.usedSpace / 1024 / 1024).toFixed(2) + " MB"}</b>
                {" ("}
                {state.usagePercentage}%)
              </div>
              <div>
                <Trans id="ml4bvW" /* Limit: */ />{" "}
                <b>
                  {(state.totalSpace / 1024 / 1024).toFixed(2) + " MB"}
                </b>{" "}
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
            <Stack
              my="2"
              className="h-4"
              fullWidth
              extraClassName="bg-green-500"
              rounded="lg"
              overflow="hidden"
              position="relative"
            >
              <Box
                style={{
                  width: `${(storageEstimate.usage / storageEstimate.quota) * 100}%`,
                }}
                edges="topStart"
                fullWidth
                position="absolute"
                fill="dot"
                insetTo="bottom"
                className="h-4"
              />
            </Stack>
            <SplitRow>
              <div>
                <Trans id="bV4ePT" /* IndexedDB: */ />{" "}
                <b>
                  {LocalizedFileSizeFormatter(
                    storageEstimate?.usageDetails?.indexedDB ||
                      storageEstimate?.usage ||
                      0,
                  )}
                </b>{" "}
              </div>
              <div>
                <Trans id="ml4bvW" /* Limit: */ />{" "}
                <b>
                  {LocalizedFileSizeFormatter(storageEstimate.quota || 0)}
                </b>{" "}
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
      <Stack mt="6" borderTop line="zinc" pt="4">
        <Button
          data-element-id="storage-stats-debug-pages-button"
          type="button"
          layout="row"
          tone="gray"
          scale="sm"
          className="hover:text-gray-900 dark:hover:text-white"
          onClick={() => setIsExpanded((previousFlag) => !previousFlag)}
        >
          <ChevronRightIcon
            width={16}
            height={16}
            className={`me-1 transition-transform ${isExpanded ? "rotate-90 rtl:-rotate-90" : ""}`}
          />
          <Trans id="7lIehl" /* Debug pages */ />
        </Button>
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
      </Stack>
    </div>
  );
}
