import * as React from "react";
import "../AppProviders.jsx";
import { getAppStorage } from "../Storage.jsx";
import { i18n } from "@lingui/core";
import {
  DangerButtonLarge,
  PrimaryButtonLarge,
} from "../components/buttons/PrimaryButtons.jsx";
import { AppCrashRecoveryOptionsPanel } from "../components/layout/AppCrashRecoveryOptionsPanel.jsx";
import { AppCrashRecoveryOptionsToggleButton } from "../components/layout/AppCrashRecoveryOptionsToggleButton.jsx";
import { SemiboldText } from "../components/text/Text.jsx";
import { AppCrashDataDumpTextarea } from "../components/forms/AppCrashDataDumpTextarea.jsx";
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
    <div className="my-4 max-w-xl mx-auto">
      <div className="text-center">
        <PrimaryButtonLarge
          data-element-id="app-crash-reload-button"
          onClick={() => {
            window.location.reload();
          }}
        >
          <span>
            {i18n._({
              id: "smuQPD",
            })}
          </span>
        </PrimaryButtonLarge>
        <div className="text-sm my-2">
          {i18n._({
            id: "EsvvK6",
          })}
        </div>
      </div>
      <AppCrashRecoveryOptionsPanel>
        <AppCrashRecoveryOptionsToggleButton>
          {i18n._({
            id: "fkybqT",
          })}
        </AppCrashRecoveryOptionsToggleButton>
        <div>
          <PrimaryButtonLarge
            data-element-id="app-crash-dump-data-button"
            onClick={handleClick}
          >
            <span>
              {i18n._({
                id: "hrHC9M",
              })}
            </span>
          </PrimaryButtonLarge>
          <div className="text-sm my-2">
            {i18n._({
              id: "Yy58V6",
            })}
          </div>
        </div>
        {value ? (
          <div className="text-start">
            <div className="text-sm my-2">
              <SemiboldText>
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
              </SemiboldText>
            </div>
            <AppCrashDataDumpTextarea value={value} />
          </div>
        ) : null}
        <div>
          <DangerButtonLarge
            data-element-id="app-crash-clear-data-button"
            onClick={() => {
              setFlag(true);
            }}
          >
            <span>
              {i18n._({
                id: "IMaYoT",
              })}
            </span>
          </DangerButtonLarge>
          <div className="text-sm my-2 text-red-500">
            {i18n._({
              id: "UNK4YR",
            })}
          </div>
          {flag ? (
            <div className="text-sm my-2 text-red-500">
              {i18n._({
                id: "hDPtsF",
              })}
              <div className="my-2">
                <DangerButtonLarge
                  data-element-id="app-crash-confirm-clear-data-button"
                  onClick={() => {
                    window.localStorage.clear();
                    window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
                      "CLEAR_ALL_DATA",
                    );
                    window.location.reload();
                  }}
                >
                  <span>
                    {i18n._({
                      id: "_InApI",
                    })}
                  </span>
                </DangerButtonLarge>
              </div>
            </div>
          ) : null}
        </div>
      </AppCrashRecoveryOptionsPanel>
    </div>
  );
}
