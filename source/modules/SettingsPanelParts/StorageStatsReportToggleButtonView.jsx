import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import * as React from "react";
import "../SettingsPanel.jsx";
import { LocalizedFileSizeFormatter } from "../attachments/LocalizedFileSizeFormatter.jsx";
import { StorageDebug } from "../StorageDebug.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { UnderlineButton } from "../components/common/UnderlineButton.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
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
      <Text as="h3" scale="xl" weight="bold">
        <Trans id="RlyAC4" />
      </Text>
      <Stack textSize="xs" my="2">
        <Trans id="9jrTB-" />
      </Stack>
      {state ? (
        <Stack my="4" textSize="xs">
          <Stack weight="semibold" textSize="sm">
            <Trans id="0ivkbP" />{" "}
            <UnderlineButton
              data-element-id="storage-stats-report-toggle-button"
              onClick={() => {
                setState3((previousState3) => !previousState3);
              }}
            >
              <Trans id="in4V91" />
            </UnderlineButton>
          </Stack>
          {state3 ? <StorageDebug /> : null}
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
              <div
                style={{
                  width: `${(state.usedSpace / state.totalSpace) * 100}%`,
                }}
                className="h-4 w-full bg-red-500 absolute top-0 start-0 bottom-0"
              />
            </Stack>
            <Stack layout="row" align="center" justify="between">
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
            </Stack>
          </div>
        </Stack>
      ) : null}
      {state2 ? (
        <Stack my="4" textSize="xs">
          <Stack weight="semibold" textSize="sm">
            <Trans id="2tuzFd" />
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
              <div
                style={{
                  width: `${(state2.usage / state2.quota) * 100}%`,
                }}
                className="h-4 w-full bg-red-500 absolute top-0 start-0 bottom-0"
              />
            </Stack>
            <Stack layout="row" align="center" justify="between">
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
            </Stack>
          </div>
        </Stack>
      ) : null}
      {chatRuntimeContext.serverHostConfig?.managed ? null : (
        <Stack textSize="xs" my="2" className="text-red-500">
          <Trans
            id="vbl882"
            components={{
              0: (
                <TextLink
                  data-element-id="storage-stats-data-loss-help-link"
                  target="_blank"
                  className="text-blue-500"
                  variant="hoverUnderline"
                  href="https://docs.typingmind.com/troubleshooting/your-chat-data-is-lost-causes-and-solutions"
                />
              ),
            }}
          />
        </Stack>
      )}
      <Stack
        mt="6"
        borderTop
        className="border-gray-200 dark:border-zinc-700"
        pt="4"
      >
        <button
          data-element-id="storage-stats-debug-pages-button"
          type="button"
          className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          onClick={() => setFlag((previousFlag) => !previousFlag)}
        >
          <ChevronRightIcon
            width={16}
            height={16}
            className={`me-1 transition-transform ${flag ? "rotate-90 rtl:-rotate-90" : ""}`}
          />
          <Trans id="7lIehl" />
        </button>
        {flag ? (
          <Stack mt="2" className="ms-5" textSize="sm">
            <TextLink
              data-element-id="storage-stats-debug-storage-link"
              href="/debug/storage"
              target="_blank"
              className="text-blue-500"
              variant="hoverUnderline"
            >
              <Trans id="AAcIPu" />
            </TextLink>
          </Stack>
        ) : null}
      </Stack>
    </div>
  );
}
