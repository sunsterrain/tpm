import * as React from "react";
import "../AppProviders.jsx";
import { getAppStorage } from "../Storage.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
export function AppCrashReloadButtonView() {
  let [flag, setFlag] = React.useState(false),
    [value, setValue] = React.useState(""),
    handleClick = async () => {
      let entries = await getAppStorage().entries();
      setValue(
        JSON.stringify({
          localStorage: window.localStorage,
          indexedDbData: entries,
        }),
      );
    },
    value2 = value.length.toLocaleString(i18n.locale);
  return (
    <Stack my="4" className="max-w-xl" mx="auto">
      <Stack textAlign="center">
        <Button
          data-element-id="app-crash-reload-button"
          onClick={() => {
            window.location.reload();
          }}
          variant="primary"
          rounded="md"
          weight="medium"
          layout="inlineRow"
          gap="2"
          focusRing
          scale="base"
          padding="md"
        >
          <span>
            {i18n._({
              id: "smuQPD",
            })}
          </span>
        </Button>
        <Stack textSize="sm" my="2">
          {i18n._({
            id: "EsvvK6",
          })}
        </Stack>
      </Stack>
      <details
        data-element-id="app-crash-recovery-options-panel"
        className="space-y-8 text-center p-4 rounded-md border border-gray-200 my-4"
      >
        <summary
          data-element-id="app-crash-recovery-options-toggle-button"
          className="my-4 text-lg font-semibold cursor-pointer hover:underline"
        >
          {i18n._({
            id: "fkybqT",
          })}
        </summary>
        <div>
          <Button
            data-element-id="app-crash-dump-data-button"
            onClick={handleClick}
            variant="primary"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="2"
            focusRing
            scale="base"
            padding="md"
          >
            <span>
              {i18n._({
                id: "hrHC9M",
              })}
            </span>
          </Button>
          <Stack textSize="sm" my="2">
            {i18n._({
              id: "Yy58V6",
            })}
          </Stack>
        </div>
        {value ? (
          <Stack textAlign="start">
            <Stack textSize="sm" my="2">
              <Text weight="semibold">
                {i18n._({
                  id: "YGNHT8",
                  values: {
                    dataSize: value2,
                  },
                })}
                <br />
                {i18n._({
                  id: "wqGaSi",
                })}
              </Text>
            </Stack>
            <textarea
              data-element-id="app-crash-data-dump-textarea"
              className="w-full h-64 p-2 border border-gray-200 rounded-md"
              value={value}
            />
          </Stack>
        ) : null}
        <div>
          <Button
            data-element-id="app-crash-clear-data-button"
            onClick={() => {
              setFlag(true);
            }}
            variant="danger"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="2"
            focusRing
            scale="base"
            padding="md"
          >
            <span>
              {i18n._({
                id: "IMaYoT",
              })}
            </span>
          </Button>
          <Stack textSize="sm" my="2" className="text-red-500">
            {i18n._({
              id: "UNK4YR",
            })}
          </Stack>
          {flag ? (
            <Stack textSize="sm" my="2" className="text-red-500">
              {i18n._({
                id: "hDPtsF",
              })}
              <Stack my="2">
                <Button
                  data-element-id="app-crash-confirm-clear-data-button"
                  onClick={() => {
                    window.localStorage.clear();
                    window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
                      "CLEAR_ALL_DATA",
                    );
                    window.location.reload();
                  }}
                  variant="danger"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="2"
                  focusRing
                  scale="base"
                  padding="md"
                >
                  <span>
                    {i18n._({
                      id: "_InApI",
                    })}
                  </span>
                </Button>
              </Stack>
            </Stack>
          ) : null}
        </div>
      </details>
    </Stack>
  );
}
