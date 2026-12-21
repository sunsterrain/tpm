import {
  useGroqAPIKey2,
  useGroqWhisperModel2,
  useGroqWhisperPrompt2,
  P,
} from "../Recording.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function SettingsGroqWhisperRegisterLinkView() {
  let { i18n } = useLingui(),
    i = useChatRuntimeContext(),
    [r, n] = React.useState(false),
    [d, o] = React.useState(null),
    [c, u] = React.useState(null),
    [groqAPIKey2, setGroqAPIKey2] = useGroqAPIKey2(""),
    [groqWhisperModel2, setGroqWhisperModel2] =
      useGroqWhisperModel2("whisper-large-v3"),
    [groqWhisperPrompt2, setGroqWhisperPrompt2] = useGroqWhisperPrompt2(""),
    [j, v] = React.useState(false),
    y = async () => {
      n(true);
      u(false);
      o("");
      try {
        let t = await fetch(
          "https://api.groq.com/openai/v1/models/whisper-large-v3",
          {
            headers: {
              Authorization: `Bearer ${groqAPIKey2}`,
            },
            method: "GET",
          },
        );
        if (t.status >= 400) {
          let s = await t.json();
          o((s.error && s.error.message) || i18n._(P));
          n(false);
          return;
        }
        if (!t.ok) {
          o(i18n._(P));
          n(false);
          return;
        }
        u(true);
      } catch (error) {
        o(i18n._(P));
        console.error(error);
      }
      n(false);
    };
  return (
    <ReactJsxRuntime.Fragment>
      {groqAPIKey2 || i.serverHostConfig?.hasGroqAPIKey ? null : (
        <div className="text-sm text-red-500">
          <Trans id="ve-NlK" />
        </div>
      )}
      {!i.serverHostConfig?.hasGroqAPIKey && (
        <div className="space-y-2">
          <label className="font-semibold shrink-0">
            <span className={groqAPIKey2 ? "" : "text-red-500"}>
              <Trans id="s6va97" />
            </span>
            : (
            <a
              data-element-id="settings-groq-whisper-register-link"
              href="https://console.groq.com/keys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              <Trans id="JhXfkQ" />
            </a>
            )
          </label>
          <div className="flex items-center justify-center gap-2">
            <input
              data-element-id="settings-groq-whisper-api-key-input"
              type="password"
              disabled={r}
              placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"
              autoComplete="off"
              value={groqAPIKey2}
              onChange={(e) => setGroqAPIKey2(e.target.value)}
            />
            <button
              data-element-id="settings-groq-whisper-check-key-button"
              onClick={() => y()}
              type="submit"
              disabled={r}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2 flex-shrink-0"
            >
              <span>
                <Trans id="hlKjs_" />
              </span>
            </button>
          </div>
          {d ? <div className="text-red-500 text-sm">{d}</div> : null}
          {c ? (
            <div className="text-green-500 text-sm">
              <Trans id="eDPfNj" />
            </div>
          ) : null}
          <div className="text-xs text-gray-500 my-4">
            <Trans id="YCZmv6" />
          </div>
        </div>
      )}
      <button
        data-element-id="settings-groq-whisper-advanced-button"
        className="text-blue-500 ms-auto block"
        onClick={() => v(!j)}
      >
        {j ? <Trans id="9aHqty" /> : <Trans id="PUO6ed" />}
      </button>
      {j && (
        <ReactJsxRuntime.Fragment>
          <div className="space-y-2">
            <label className="font-semibold shrink-0">
              <Trans id="-bBKUL" />
            </label>
            <select
              data-element-id="settings-groq-whisper-model-select"
              id="groq-whisper-models"
              className="block w-full rounded-md border-0 border-gray-300 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
              value={groqWhisperModel2}
              onChange={(e) => setGroqWhisperModel2(e.target.value)}
            >
              <option value="whisper-large-v3">Whisper large-v3</option>
              <option value="distil-whisper-large-v3-en">
                Distil-Whisper English
              </option>
            </select>
          </div>
          <div className="space-y-2 pb-2">
            <label className="font-semibold shrink-0">
              <Trans id="YlQFre" />
            </label>
            <input
              data-element-id="settings-groq-whisper-prompt-input"
              type="text"
              placeholder={CoreI18n._({
                id: "ZMHXQC",
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"
              autoComplete="off"
              value={groqWhisperPrompt2}
              onChange={(e) => setGroqWhisperPrompt2(e.target.value)}
            />
            <p className="text-xs text-gray-500">
              <Trans
                id="PyaHIt"
                components={{
                  0: (
                    <a
                      data-element-id="settings-groq-whisper-prompt-guide-link"
                      href="https://console.groq.com/docs/speech-text#prompting-guidelines"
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
