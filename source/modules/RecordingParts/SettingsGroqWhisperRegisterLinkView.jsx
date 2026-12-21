import {
  useGroqAPIKey2,
  useGroqWhisperModel2,
  useGroqWhisperPrompt2,
  messageFWsBTs3,
} from "../Recording.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack2 } from "../components/layout/Stack.jsx";
import { FieldLabel } from "../components/forms/Labels.jsx";
import { BlueLink } from "../components/links/Links.jsx";
import { RowCentered2 } from "../components/layout/Row.jsx";
import { DarkTextInput } from "../components/forms/Inputs.jsx";
import { SettingsGroqWhisperCheckKeyButton } from "../components/buttons/SettingsGroqWhisperCheckKeyButton.jsx";
import { SettingsGroqWhisperAdvancedButton } from "../components/buttons/SettingsGroqWhisperAdvancedButton.jsx";
import { SettingsGroqWhisperModelSelect } from "../components/forms/SettingsGroqWhisperModelSelect.jsx";
export function SettingsGroqWhisperRegisterLinkView() {
  let { i18n } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    [isDisabled, setIsDisabled] = React.useState(false),
    [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(null),
    [groqAPIKey2, setGroqAPIKey2] = useGroqAPIKey2(""),
    [groqWhisperModel2, setGroqWhisperModel2] =
      useGroqWhisperModel2("whisper-large-v3"),
    [groqWhisperPrompt2, setGroqWhisperPrompt2] = useGroqWhisperPrompt2(""),
    [flag, setFlag] = React.useState(false),
    callback = async () => {
      setIsDisabled(true);
      setState2(false);
      setState("");
      try {
        let response = await fetch(
          "https://api.groq.com/openai/v1/models/whisper-large-v3",
          {
            headers: {
              Authorization: `Bearer ${groqAPIKey2}`,
            },
            method: "GET",
          },
        );
        if (response.status >= 400) {
          let data = await response.json();
          setState(
            (data.error && data.error.message) || i18n._(messageFWsBTs3),
          );
          setIsDisabled(false);
          return;
        }
        if (!response.ok) {
          setState(i18n._(messageFWsBTs3));
          setIsDisabled(false);
          return;
        }
        setState2(true);
      } catch (error) {
        setState(i18n._(messageFWsBTs3));
        console.error(error);
      }
      setIsDisabled(false);
    };
  return (
    <ReactJsxRuntime.Fragment>
      {groqAPIKey2 ||
      chatRuntimeContext.serverHostConfig?.hasGroqAPIKey ? null : (
        <div className="text-sm text-red-500">
          <Trans id="ve-NlK" />
        </div>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasGroqAPIKey && (
        <Stack2>
          <FieldLabel>
            <span className={groqAPIKey2 ? "" : "text-red-500"}>
              <Trans id="s6va97" />
            </span>
            : (
            <BlueLink
              data-element-id="settings-groq-whisper-register-link"
              href="https://console.groq.com/keys"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Trans id="JhXfkQ" />
            </BlueLink>
            )
          </FieldLabel>
          <RowCentered2>
            <DarkTextInput
              data-element-id="settings-groq-whisper-api-key-input"
              type="password"
              disabled={isDisabled}
              placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              autoComplete="off"
              value={groqAPIKey2}
              onChange={(event) => setGroqAPIKey2(event.target.value)}
            />
            <SettingsGroqWhisperCheckKeyButton
              onClick={() => callback()}
              type="submit"
              disabled={isDisabled}
            >
              <span>
                <Trans id="hlKjs_" />
              </span>
            </SettingsGroqWhisperCheckKeyButton>
          </RowCentered2>
          {state ? <div className="text-red-500 text-sm">{state}</div> : null}
          {state2 ? (
            <div className="text-green-500 text-sm">
              <Trans id="eDPfNj" />
            </div>
          ) : null}
          <div className="text-xs text-gray-500 my-4">
            <Trans id="YCZmv6" />
          </div>
        </Stack2>
      )}
      <SettingsGroqWhisperAdvancedButton onClick={() => setFlag(!flag)}>
        {flag ? <Trans id="9aHqty" /> : <Trans id="PUO6ed" />}
      </SettingsGroqWhisperAdvancedButton>
      {flag && (
        <ReactJsxRuntime.Fragment>
          <Stack2>
            <FieldLabel>
              <Trans id="-bBKUL" />
            </FieldLabel>
            <SettingsGroqWhisperModelSelect
              id="groq-whisper-models"
              value={groqWhisperModel2}
              onChange={(event) => setGroqWhisperModel2(event.target.value)}
            >
              <option value="whisper-large-v3">Whisper large-v3</option>
              <option value="distil-whisper-large-v3-en">
                Distil-Whisper English
              </option>
            </SettingsGroqWhisperModelSelect>
          </Stack2>
          <div className="space-y-2 pb-2">
            <FieldLabel>
              <Trans id="YlQFre" />
            </FieldLabel>
            <DarkTextInput
              data-element-id="settings-groq-whisper-prompt-input"
              type="text"
              placeholder={CoreI18n._({
                id: "ZMHXQC",
              })}
              autoComplete="off"
              value={groqWhisperPrompt2}
              onChange={(event) => setGroqWhisperPrompt2(event.target.value)}
            />
            <p className="text-xs text-gray-500">
              <Trans
                id="PyaHIt"
                components={{
                  0: (
                    <BlueLink
                      data-element-id="settings-groq-whisper-prompt-guide-link"
                      href="https://console.groq.com/docs/speech-text#prompting-guidelines"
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
