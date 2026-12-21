import {
  useAzureWhisperAPIKey2,
  useAzureWhisperEndpoint2,
  useAzureWhisperPrompt2,
  A,
} from "../Recording.jsx";
import { dataUrlToFile } from "../attachments/AttachmentContentBuilders.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function SettingsAzureWhisperAdvancedButtonView() {
  let { i18n } = useLingui(),
    r = useChatRuntimeContext(),
    [n, d] = React.useState(false),
    [o, c] = React.useState(null),
    [u, x] = React.useState(null),
    [azureWhisperAPIKey2, setAzureWhisperAPIKey2] = useAzureWhisperAPIKey2(""),
    [azureWhisperEndpoint2, setAzureWhisperEndpoint2] =
      useAzureWhisperEndpoint2(""),
    [azureWhisperPrompt2, setAzureWhisperPrompt2] = useAzureWhisperPrompt2(""),
    [v, y] = React.useState(false),
    w = r.serverHostConfig?.links,
    k = async () => {
      d(true);
      x(false);
      c("");
      if (!azureWhisperEndpoint2) {
        c(
          CoreI18n._({
            id: "gZgzWU",
          }),
        );
        d(false);
        return;
      }
      if (!azureWhisperEndpoint2.startsWith("https://")) {
        c(
          CoreI18n._({
            id: "9pywHz",
          }),
        );
        d(false);
        return;
      }
      try {
        let { SHORT_AUDIO_BASE64_SAMPLE } = await import(
            "../NotificationSound.jsx"
          ).then((m) => m.NotificationSoundApi),
          formData = new FormData(),
          a = dataUrlToFile(SHORT_AUDIO_BASE64_SAMPLE, "input.mp3");
        formData.append("file", a, "input.mp3");
        let l = await fetch(azureWhisperEndpoint2, {
          headers: {
            "api-key": azureWhisperAPIKey2,
          },
          method: "POST",
          body: formData,
        });
        if (l.status >= 400) {
          let e = await l.json();
          c((e.error && e.error.message) || i18n._(A));
          d(false);
          return;
        }
        if (!l.ok) {
          c(i18n._(A));
          d(false);
          return;
        }
        x(true);
      } catch (error) {
        c(i18n._(A));
        console.error(error);
      }
      d(false);
    };
  return (
    <ReactJsxRuntime.Fragment>
      {azureWhisperAPIKey2 ||
      azureWhisperEndpoint2 ||
      r.serverHostConfig?.hasAzureWhisperAPIKey ? null : (
        <div className="text-sm text-red-500">
          <Trans id="RHJKj9" />
        </div>
      )}
      {!r.serverHostConfig?.hasAzureWhisperAPIKey && (
        <ReactJsxRuntime.Fragment>
          <div className="space-y-3">
            <div className="space-y-2">
              <label className="font-semibold shrink-0">
                <span className={""}>
                  <Trans id="DPli6Z" />
                </span>
                :
              </label>
              <div className="flex items-center justify-center gap-2">
                <input
                  data-element-id="settings-azure-whisper-endpoint-input"
                  type="text"
                  disabled={n}
                  placeholder="https://..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"
                  autoComplete="off"
                  value={azureWhisperEndpoint2}
                  onChange={(e) => setAzureWhisperEndpoint2(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-semibold shrink-0">
                <span className={""}>
                  <Trans id="J58HQL" />
                </span>
                :
              </label>
              <div className="flex items-center justify-center gap-2">
                <input
                  data-element-id="settings-azure-whisper-api-key-input"
                  type="password"
                  disabled={n}
                  placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"
                  autoComplete="off"
                  value={azureWhisperAPIKey2}
                  onChange={(e) => setAzureWhisperAPIKey2(e.target.value)}
                />
              </div>
            </div>
            <div className="flex justify-between items-start">
              <a
                data-element-id="settings-azure-whisper-key-guide-link"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  w?.getAzureWhisperKeyAndEndpointGuide ||
                  "https://docs.typingmind.com/voice-input-(speech-to-text)#0af46adca59748d5928a9f0de6729a82"
                }
                className="text-blue-500 hover:underline font-medium"
              >
                <Trans id="PI4HzG" />
              </a>
              <button
                data-element-id="settings-azure-whisper-check-key-button"
                onClick={() => k()}
                type="submit"
                disabled={n}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2 flex-shrink-0"
              >
                <span>
                  <Trans id="hlKjs_" />
                </span>
              </button>
            </div>
            {o ? <div className="text-red-500 text-sm">{o}</div> : null}
            {u ? (
              <div className="text-green-500 text-sm">
                <Trans id="gMX609" />
              </div>
            ) : null}
          </div>
          <div className="text-xs text-gray-500 my-4">
            <Trans id="743mE0" />
          </div>
        </ReactJsxRuntime.Fragment>
      )}
      <button
        data-element-id="settings-azure-whisper-advanced-button"
        className="text-blue-500 ms-auto block"
        onClick={() => y(!v)}
      >
        {v ? <Trans id="9aHqty" /> : <Trans id="PUO6ed" />}
      </button>
      {v && (
        <ReactJsxRuntime.Fragment>
          <div className="space-y-2 pb-2">
            <label className="font-semibold shrink-0">
              <Trans id="FP3F7G" />
            </label>
            <input
              data-element-id="settings-azure-whisper-prompt-input"
              type="text"
              placeholder={CoreI18n._({
                id: "ZMHXQC",
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"
              autoComplete="off"
              value={azureWhisperPrompt2}
              onChange={(e) => setAzureWhisperPrompt2(e.target.value)}
            />
            <p className="text-xs text-gray-500">
              <Trans
                id="PyaHIt"
                components={{
                  0: (
                    <a
                      data-element-id="settings-azure-whisper-prompt-guide-link"
                      href="https://platform.openai.com/docs/guides/speech-to-text/prompting"
                      className="text-blue-500 hover:underline"
                      target="_blank"
                    />
                  ),
                }}
              />
            </p>
          </div>
        </ReactJsxRuntime.Fragment>
      )}
    </ReactJsxRuntime.Fragment>
  );
}
