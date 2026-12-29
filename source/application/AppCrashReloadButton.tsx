import { useState } from "react";
import { getAppStorage } from "../services/storage/Storage.ts";
import { i18n } from "@lingui/core";
import { Stack } from "../shared/ui/Stack.tsx";
import { ActionButton } from "../shared/ui/ActionButton.tsx";
import { Text } from "../shared/ui/Text.tsx";
import { SummaryLine } from "../shared/ui/SummaryLine.tsx";
import { TextAreaField } from "../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../shared/ui/Field.tsx";
import type { TextProps } from "../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function AppCrashRecoveryOptionsPanelDetails(props: ComponentProps<"details">) {
  return (
    <details
      className="space-y-8 text-center p-4 rounded-md border border-gray-200 my-4"
      {...props}
    />
  );
}

function AppCrashRecoveryOptionsToggle(props: TextProps) {
  return (
    <SummaryLine scale="lg" weight="semibold" my="4" cursor="pointer" underlineOnHover {...props} />
  );
}

function AppCrashDataDumpText(props: FieldProps) {
  return (
    <TextAreaField
      rounded="md"
      fullWidth
      bordered
      p="2"
      className="h-64 border-gray-200"
      {...props}
    />
  );
}

export function AppCrashReloadButton() {
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);
  const [json, setJson] = useState("");
  const exportDataAndReload = async () => {
    const indexedDbData = await getAppStorage().entries();
    setJson(
      JSON.stringify({
        localStorage: window.localStorage,
        indexedDbData,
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
      <AppCrashRecoveryOptionsPanelDetails data-element-id="app-crash-recovery-options-panel">
        <AppCrashRecoveryOptionsToggle data-element-id="app-crash-recovery-options-toggle-button">
          {i18n._({
            id: "fkybqT" /* View Recovery Options */,
          })}
        </AppCrashRecoveryOptionsToggle>
        <div>
          <ActionButton
            data-element-id="app-crash-dump-data-button"
            onClick={exportDataAndReload}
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
            <AppCrashDataDumpText data-element-id="app-crash-data-dump-textarea" value={json} />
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
                    window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage("CLEAR_ALL_DATA");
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
      </AppCrashRecoveryOptionsPanelDetails>
    </Stack>
  );
}
