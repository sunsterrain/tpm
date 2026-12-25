import { useState } from "react";
import "../AppProviders.jsx";
import { getAppStorage } from "../Storage.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { SummaryLine } from "../components/ui/SummaryLine.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
export function AppCrashReloadButton() {
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);
  const [json, setJson] = useState("");
  const handleClick = async () => {
    const entries = await getAppStorage().entries();
    setJson(
      JSON.stringify({
        localStorage: window.localStorage,
        indexedDbData: entries,
      }),
    );
  };
  const localeString = json.length.toLocaleString(i18n.locale);
  return (
    <Stack my="4" maxWidth="xl" mx="auto">
      <Stack textAlign="center">
        <ActionButton
          data-element-id="app-crash-reload-button"
          onClick={() => {
            window.location.reload();
          }}
          gap="2"
          scale="base"
        >
          <span>
            {i18n._({
              id: "smuQPD" /* Reload App */,
            })}
          </span>
        </ActionButton>
        <Stack textSize="sm" my="2">
          {i18n._({
            id: "EsvvK6" /* This will restart the app and reload all data. It should fix any temporary data corruption... */,
          })}
        </Stack>
      </Stack>
      <details
        data-element-id="app-crash-recovery-options-panel"
        className="space-y-8 text-center p-4 rounded-md border border-gray-200 my-4"
      >
        <SummaryLine
          data-element-id="app-crash-recovery-options-toggle-button"
          scale="lg"
          weight="semibold"
          my="4"
          cursor="pointer"
          underlineOnHover
        >
          {i18n._({
            id: "fkybqT" /* View Recovery Options */,
          })}
        </SummaryLine>
        <div>
          <ActionButton
            data-element-id="app-crash-dump-data-button"
            onClick={handleClick}
            gap="2"
            scale="base"
          >
            <span>
              {i18n._({
                id: "hrHC9M" /* Dump All Local Data */,
              })}
            </span>
          </ActionButton>
          <Stack textSize="sm" my="2">
            {i18n._({
              id: "Yy58V6" /* This will give you a copy of all the local data currently stored on this device. This data... */,
            })}
          </Stack>
        </div>
        {json ? (
          <Stack textAlign="start">
            <Stack textSize="sm" my="2">
              <Text weight="semibold">
                {i18n._({
                  id: "YGNHT8" /* Here is your data dump: ({dataSize} bytes) */,
                  values: {
                    dataSize: localeString,
                  },
                })}
                <br />
                {i18n._({
                  id: "wqGaSi" /* Note: This data dump contains all of your previous chat conversations, messages, prompts,... */,
                })}
              </Text>
            </Stack>
            <TextAreaField
              data-element-id="app-crash-data-dump-textarea"
              rounded="md"
              fullWidth
              bordered
              p="2"
              className="h-64 border-gray-200"
              value={json}
            />
          </Stack>
        ) : null}
        <div>
          <ActionButton
            data-element-id="app-crash-clear-data-button"
            onClick={() => {
              setIsConfirmingClear(true);
            }}
            variant="danger"
            gap="2"
            scale="base"
          >
            <span>
              {i18n._({
                id: "IMaYoT" /* Clear All Data */,
              })}
            </span>
          </ActionButton>
          <Stack textSize="sm" my="2" tone="error">
            {i18n._({
              id: "UNK4YR" /* This will return the app to its factory settings. All local data will be deleted and the a... */,
            })}
          </Stack>
          {isConfirmingClear ? (
            <Stack textSize="sm" my="2" tone="error">
              {i18n._({
                id: "hDPtsF" /* Are you sure you want to do this? This will cause data loss! */,
              })}
              <Stack my="2">
                <ActionButton
                  data-element-id="app-crash-confirm-clear-data-button"
                  onClick={() => {
                    window.localStorage.clear();
                    window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
                      "CLEAR_ALL_DATA",
                    );
                    window.location.reload();
                  }}
                  variant="danger"
                  gap="2"
                  scale="base"
                >
                  <span>
                    {i18n._({
                      id: "_InApI" /* Yes, I'm sure. Delete all of my data on this device. */,
                    })}
                  </span>
                </ActionButton>
              </Stack>
            </Stack>
          ) : null}
        </div>
      </details>
    </Stack>
  );
}
