import {
  useAzureWhisperAPIKey2,
  useAzureWhisperEndpoint2,
  useAzureWhisperPrompt2,
  messageFWsBTs2,
} from "../Recording.jsx";
import { dataUrlToFile } from "../attachments/AttachmentContentBuilders.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack2, Stack3 } from "../components/layout/Stack.jsx";
import { FieldLabel } from "../components/forms/Labels.jsx";
import { RowCentered2 } from "../components/layout/Row.jsx";
import { DarkTextInput } from "../components/forms/Inputs.jsx";
import { SettingsAzureWhisperKeyGuideLink } from "../components/links/SettingsAzureWhisperKeyGuideLink.jsx";
import { SettingsAzureWhisperCheckKeyButton } from "../components/buttons/SettingsAzureWhisperCheckKeyButton.jsx";
import { SettingsAzureWhisperAdvancedButton } from "../components/buttons/SettingsAzureWhisperAdvancedButton.jsx";
import { BlueLink } from "../components/links/Links.jsx";
export function SettingsAzureWhisperAdvancedButtonView() {
  let { i18n } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    [isDisabled, setIsDisabled] = React.useState(false),
    [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(null),
    [azureWhisperAPIKey2, setAzureWhisperAPIKey2] = useAzureWhisperAPIKey2(""),
    [azureWhisperEndpoint2, setAzureWhisperEndpoint2] =
      useAzureWhisperEndpoint2(""),
    [azureWhisperPrompt2, setAzureWhisperPrompt2] = useAzureWhisperPrompt2(""),
    [flag, setFlag] = React.useState(false),
    links = chatRuntimeContext.serverHostConfig?.links,
    callback = async () => {
      setIsDisabled(true);
      setState2(false);
      setState("");
      if (!azureWhisperEndpoint2) {
        setState(
          CoreI18n._({
            id: "gZgzWU",
          }),
        );
        setIsDisabled(false);
        return;
      }
      if (!azureWhisperEndpoint2.startsWith("https://")) {
        setState(
          CoreI18n._({
            id: "9pywHz",
          }),
        );
        setIsDisabled(false);
        return;
      }
      try {
        let { SHORT_AUDIO_BASE64_SAMPLE } = await import(
            "../NotificationSound.jsx"
          ).then((result) => result.NotificationSoundApi),
          formData = new FormData(),
          dataUrlToFileResult = dataUrlToFile(
            SHORT_AUDIO_BASE64_SAMPLE,
            "input.mp3",
          );
        formData.append("file", dataUrlToFileResult, "input.mp3");
        let response = await fetch(azureWhisperEndpoint2, {
          headers: {
            "api-key": azureWhisperAPIKey2,
          },
          method: "POST",
          body: formData,
        });
        if (response.status >= 400) {
          let data = await response.json();
          setState(
            (data.error && data.error.message) || i18n._(messageFWsBTs2),
          );
          setIsDisabled(false);
          return;
        }
        if (!response.ok) {
          setState(i18n._(messageFWsBTs2));
          setIsDisabled(false);
          return;
        }
        setState2(true);
      } catch (error) {
        setState(i18n._(messageFWsBTs2));
        console.error(error);
      }
      setIsDisabled(false);
    };
  return (
    <ReactJsxRuntime.Fragment>
      {azureWhisperAPIKey2 ||
      azureWhisperEndpoint2 ||
      chatRuntimeContext.serverHostConfig?.hasAzureWhisperAPIKey ? null : (
        <div className="text-sm text-red-500">
          <Trans id="RHJKj9" />
        </div>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasAzureWhisperAPIKey && (
        <ReactJsxRuntime.Fragment>
          <Stack3>
            <Stack2>
              <FieldLabel>
                <span className={""}>
                  <Trans id="DPli6Z" />
                </span>
                :
              </FieldLabel>
              <RowCentered2>
                <DarkTextInput
                  data-element-id="settings-azure-whisper-endpoint-input"
                  type="text"
                  disabled={isDisabled}
                  placeholder="https://..."
                  autoComplete="off"
                  value={azureWhisperEndpoint2}
                  onChange={(event) =>
                    setAzureWhisperEndpoint2(event.target.value)
                  }
                />
              </RowCentered2>
            </Stack2>
            <Stack2>
              <FieldLabel>
                <span className={""}>
                  <Trans id="J58HQL" />
                </span>
                :
              </FieldLabel>
              <RowCentered2>
                <DarkTextInput
                  data-element-id="settings-azure-whisper-api-key-input"
                  type="password"
                  disabled={isDisabled}
                  placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  autoComplete="off"
                  value={azureWhisperAPIKey2}
                  onChange={(event) =>
                    setAzureWhisperAPIKey2(event.target.value)
                  }
                />
              </RowCentered2>
            </Stack2>
            <div className="flex justify-between items-start">
              <SettingsAzureWhisperKeyGuideLink
                target="_blank"
                rel="noopener noreferrer"
                href={
                  links?.getAzureWhisperKeyAndEndpointGuide ||
                  "https://docs.typingmind.com/voice-input-(speech-to-text)#0af46adca59748d5928a9f0de6729a82"
                }
              >
                <Trans id="PI4HzG" />
              </SettingsAzureWhisperKeyGuideLink>
              <SettingsAzureWhisperCheckKeyButton
                onClick={() => callback()}
                type="submit"
                disabled={isDisabled}
              >
                <span>
                  <Trans id="hlKjs_" />
                </span>
              </SettingsAzureWhisperCheckKeyButton>
            </div>
            {state ? <div className="text-red-500 text-sm">{state}</div> : null}
            {state2 ? (
              <div className="text-green-500 text-sm">
                <Trans id="gMX609" />
              </div>
            ) : null}
          </Stack3>
          <div className="text-xs text-gray-500 my-4">
            <Trans id="743mE0" />
          </div>
        </ReactJsxRuntime.Fragment>
      )}
      <SettingsAzureWhisperAdvancedButton onClick={() => setFlag(!flag)}>
        {flag ? <Trans id="9aHqty" /> : <Trans id="PUO6ed" />}
      </SettingsAzureWhisperAdvancedButton>
      {flag && (
        <ReactJsxRuntime.Fragment>
          <div className="space-y-2 pb-2">
            <FieldLabel>
              <Trans id="FP3F7G" />
            </FieldLabel>
            <DarkTextInput
              data-element-id="settings-azure-whisper-prompt-input"
              type="text"
              placeholder={CoreI18n._({
                id: "ZMHXQC",
              })}
              autoComplete="off"
              value={azureWhisperPrompt2}
              onChange={(event) => setAzureWhisperPrompt2(event.target.value)}
            />
            <p className="text-xs text-gray-500">
              <Trans
                id="PyaHIt"
                components={{
                  0: (
                    <BlueLink
                      data-element-id="settings-azure-whisper-prompt-guide-link"
                      href="https://platform.openai.com/docs/guides/speech-to-text/prompting"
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
