import { useState } from "react";
import { getAppStorage } from "../services/storage/Storage.ts";
import { i18n } from "@lingui/core";

import { ActionButton } from "../shared/ui/ActionButton.tsx";

import { TextAreaField } from "../shared/ui/TextAreaField.tsx";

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
    <div className="my-4 max-w-xl mx-auto">
      <div className="text-center">
        <ActionButton
          data-element-id="app-crash-reload-button"
          onClick={() => {
            window.location.reload();
          }}
          className="gap-2"
          scale="base"
        >
          <span>{i18n._("Reload App")}</span>
        </ActionButton>
        <div className="text-sm my-2">
          {i18n._(
            "This will restart the app and reload all data. It should fix any temporary data corruption with no data loss but you will lose any unsaved changes.",
          )}
        </div>
      </div>
      <details
        className="space-y-8 text-center p-4 rounded-md border border-gray-200 my-4"
        data-element-id="app-crash-recovery-options-panel"
      >
        <summary
          className="text-lg font-semibold my-4 cursor-pointer hover:underline"
          data-element-id="app-crash-recovery-options-toggle-button"
        >
          {i18n._("View Recovery Options")}
        </summary>
        <div>
          <ActionButton
            data-element-id="app-crash-dump-data-button"
            onClick={exportDataAndReload}
            className="gap-2"
            scale="base"
          >
            <span>{i18n._("Dump All Local Data")}</span>
          </ActionButton>
          <div className="text-sm my-2">
            {i18n._(
              "This will give you a copy of all the local data currently stored on this device. This data can be inspected by the developer to figure out what went wrong.",
            )}
          </div>
        </div>
        {json ? (
          <div className="text-start">
            <div className="text-sm my-2">
              <span className="font-semibold">
                {i18n._("Here is your data dump: ({dataSize} bytes)", {
                  dataSize: localeString,
                })}
                <br />
                {i18n._(
                  "Note: This data dump contains all of your previous chat conversations, messages, prompts, custom characters, bookmarks, etc.",
                )}
              </span>
            </div>
            <TextAreaField
              className="rounded-md w-full border p-2 h-64 border-gray-200"
              data-element-id="app-crash-data-dump-textarea"
              value={json}
            />
          </div>
        ) : null}
        <div>
          <ActionButton
            data-element-id="app-crash-clear-data-button"
            onClick={() => {
              setIsConfirmingClear(true);
            }}
            variant="danger"
            className="gap-2"
            scale="base"
          >
            <span>{i18n._("Clear All Data")}</span>
          </ActionButton>
          <div className="text-sm my-2 text-red-500">
            {i18n._(
              "This will return the app to its factory settings. All local data will be deleted and the app will be reset to its initial state. This will cause data loss!",
            )}
          </div>
          {isConfirmingClear ? (
            <div className="text-sm my-2 text-red-500">
              {i18n._("Are you sure you want to do this? This will cause data loss!")}
              <div className="my-2">
                <ActionButton
                  data-element-id="app-crash-confirm-clear-data-button"
                  onClick={() => {
                    window.localStorage.clear();
                    window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage("CLEAR_ALL_DATA");
                    window.location.reload();
                  }}
                  variant="danger"
                  className="gap-2"
                  scale="base"
                >
                  <span>{i18n._("Yes, I'm sure. Delete all of my data on this device.")}</span>
                </ActionButton>
              </div>
            </div>
          ) : null}
        </div>
      </details>
    </div>
  );
}
