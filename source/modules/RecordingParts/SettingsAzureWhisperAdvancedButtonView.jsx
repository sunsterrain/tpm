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
import { RedSmallBlock } from "../components/common/RedSmallBlock.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Field } from "../components/ui/Field.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Button } from "../components/ui/Button.jsx";
import { RedSmallNote } from "../components/common/RedSmallNote.jsx";
import { GreenSmallBlock } from "../components/common/GreenSmallBlock.jsx";
import { TrailingLinkButton } from "../components/common/TrailingLinkButton.jsx";
import { Text } from "../components/ui/Text.jsx";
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
        <RedSmallBlock>
          <Trans id="RHJKj9" />
        </RedSmallBlock>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasAzureWhisperAPIKey && (
        <ReactJsxRuntime.Fragment>
          <Stack space="3">
            <Stack space="2">
              <FieldLabel weight="semibold" fixed>
                <span className={""}>
                  <Trans id="DPli6Z" />
                </span>
                :
              </FieldLabel>
              <Stack layout="row" align="center" justify="center" gap="2">
                <Field
                  data-element-id="settings-azure-whisper-endpoint-input"
                  type="text"
                  disabled={isDisabled}
                  placeholder="https://..."
                  variant="raised"
                  scale="field"
                  rounded="md"
                  layout="none"
                  autoComplete="off"
                  value={azureWhisperEndpoint2}
                  onChange={(event) =>
                    setAzureWhisperEndpoint2(event.target.value)
                  }
                />
              </Stack>
            </Stack>
            <Stack space="2">
              <FieldLabel weight="semibold" fixed>
                <span className={""}>
                  <Trans id="J58HQL" />
                </span>
                :
              </FieldLabel>
              <Stack layout="row" align="center" justify="center" gap="2">
                <Field
                  data-element-id="settings-azure-whisper-api-key-input"
                  type="password"
                  disabled={isDisabled}
                  placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  variant="raised"
                  scale="field"
                  rounded="md"
                  layout="none"
                  autoComplete="off"
                  value={azureWhisperAPIKey2}
                  onChange={(event) =>
                    setAzureWhisperAPIKey2(event.target.value)
                  }
                />
              </Stack>
            </Stack>
            <Stack layout="row" justify="between" align="start">
              <TextLink
                data-element-id="settings-azure-whisper-key-guide-link"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  links?.getAzureWhisperKeyAndEndpointGuide ||
                  "https://docs.typingmind.com/voice-input-(speech-to-text)#0af46adca59748d5928a9f0de6729a82"
                }
                variant="link"
                weight="medium"
              >
                <Trans id="PI4HzG" />
              </TextLink>
              <Button
                data-element-id="settings-azure-whisper-check-key-button"
                onClick={() => callback()}
                type="submit"
                disabled={isDisabled}
                variant="primary"
                rounded="md"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="sm"
                padding="md"
                className="flex-shrink-0"
              >
                <span>
                  <Trans id="hlKjs_" />
                </span>
              </Button>
            </Stack>
            {state ? <RedSmallNote>{state}</RedSmallNote> : null}
            {state2 ? (
              <GreenSmallBlock>
                <Trans id="gMX609" />
              </GreenSmallBlock>
            ) : null}
          </Stack>
          <Stack textSize="xs" className="text-gray-500" my="4">
            <Trans id="743mE0" />
          </Stack>
        </ReactJsxRuntime.Fragment>
      )}
      <TrailingLinkButton
        data-element-id="settings-azure-whisper-advanced-button"
        onClick={() => setFlag(!flag)}
      >
        {flag ? <Trans id="9aHqty" /> : <Trans id="PUO6ed" />}
      </TrailingLinkButton>
      {flag && (
        <ReactJsxRuntime.Fragment>
          <Stack space="2" pb="2">
            <FieldLabel weight="semibold" fixed>
              <Trans id="FP3F7G" />
            </FieldLabel>
            <Field
              data-element-id="settings-azure-whisper-prompt-input"
              type="text"
              placeholder={CoreI18n._({
                id: "ZMHXQC",
              })}
              variant="raised"
              scale="field"
              rounded="md"
              layout="none"
              autoComplete="off"
              value={azureWhisperPrompt2}
              onChange={(event) => setAzureWhisperPrompt2(event.target.value)}
            />
            <Text as="p" scale="xs" tone="captionGray">
              <Trans
                id="PyaHIt"
                components={{
                  0: (
                    <TextLink
                      data-element-id="settings-azure-whisper-prompt-guide-link"
                      href="https://platform.openai.com/docs/guides/speech-to-text/prompting"
                      variant="link"
                      target="_blank"
                    />
                  ),
                }}
              />
            </Text>
          </Stack>
        </ReactJsxRuntime.Fragment>
      )}
    </ReactJsxRuntime.Fragment>
  );
}
