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
import { useState } from "react";
import { RedSmallBlock } from "../components/common/RedSmallBlock.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Field } from "../components/ui/Field.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { RedSmallNote } from "../components/common/RedSmallNote.jsx";
import { GreenSmallBlock } from "../components/common/GreenSmallBlock.jsx";
import { TrailingLinkButton } from "../components/common/TrailingLinkButton.jsx";
import { HintedField } from "../components/blocks/HintedField.jsx";
export function SettingsAzureWhisperAdvancedButton() {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isDisabled, setIsDisabled] = useState(false);
  const [state, setState] = useState(null);
  const [isTestSuccessful, setIsTestSuccessful] = useState(null);
  const [azureWhisperAPIKey, setAzureWhisperAPIKey] =
    useAzureWhisperAPIKey2("");
  const [azureWhisperEndpoint, setAzureWhisperEndpoint] =
    useAzureWhisperEndpoint2("");
  const [azureWhisperPrompt, setAzureWhisperPrompt] =
    useAzureWhisperPrompt2("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const links = chatRuntimeContext.serverHostConfig?.links;
  const handleSave = async () => {
    setIsDisabled(true);
    setIsTestSuccessful(false);
    setState("");
    if (!azureWhisperEndpoint) {
      setState(
        CoreI18n._({
          id: "gZgzWU" /* Please enter the endpoint. */,
        }),
      );
      setIsDisabled(false);
      return;
    }
    if (!azureWhisperEndpoint.startsWith("https://")) {
      setState(
        CoreI18n._({
          id: "9pywHz" /* The endpoint is invalid. */,
        }),
      );
      setIsDisabled(false);
      return;
    }
    try {
      const { SHORT_AUDIO_BASE64_SAMPLE } = await import(
        "../NotificationSound.jsx"
      ).then((result) => result.NotificationSoundApi);
      const formData = new FormData();
      const dataUrlToFileResult = dataUrlToFile(
        SHORT_AUDIO_BASE64_SAMPLE,
        "input.mp3",
      );
      formData.append("file", dataUrlToFileResult, "input.mp3");
      const response = await fetch(azureWhisperEndpoint, {
        headers: {
          "api-key": azureWhisperAPIKey,
        },
        method: "POST",
        body: formData,
      });
      if (response.status >= 400) {
        const data = await response.json();
        setState((data.error && data.error.message) || i18n._(messageFWsBTs2));
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setState(i18n._(messageFWsBTs2));
        setIsDisabled(false);
        return;
      }
      setIsTestSuccessful(true);
    } catch (error) {
      setState(i18n._(messageFWsBTs2));
      console.error(error);
    }
    setIsDisabled(false);
  };
  return (
    <>
      {azureWhisperAPIKey ||
      azureWhisperEndpoint ||
      chatRuntimeContext.serverHostConfig?.hasAzureWhisperAPIKey ? null : (
        <RedSmallBlock>
          <Trans
            id="RHJKj9" /* Please enter your API endpoint and API key to start using Azure Whisper. */
          />
        </RedSmallBlock>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasAzureWhisperAPIKey && (
        <>
          <Stack space="3">
            <Stack space="2">
              <FieldLabel weight="semibold" fixed>
                <span className={""}>
                  <Trans id="DPli6Z" /* Azure Whisper API Endpoint */ />
                </span>
                :
              </FieldLabel>
              <CenteredRow gap="2">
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
                  value={azureWhisperEndpoint}
                  onChange={(event) =>
                    setAzureWhisperEndpoint(event.target.value)
                  }
                />
              </CenteredRow>
            </Stack>
            <Stack space="2">
              <FieldLabel weight="semibold" fixed>
                <span className={""}>
                  <Trans id="J58HQL" /* Azure Whisper API key */ />
                </span>
                :
              </FieldLabel>
              <CenteredRow gap="2">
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
                  value={azureWhisperAPIKey}
                  onChange={(event) =>
                    setAzureWhisperAPIKey(event.target.value)
                  }
                />
              </CenteredRow>
            </Stack>
            <SplitRow align="start">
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
                <Trans id="PI4HzG" /* How to get one? */ />
              </TextLink>
              <ActionButton
                data-element-id="settings-azure-whisper-check-key-button"
                onClick={() => handleSave()}
                type="submit"
                disabled={isDisabled}
                gap="2"
                className="flex-shrink-0"
              >
                <span>
                  <Trans id="hlKjs_" /* Check Key */ />
                </span>
              </ActionButton>
            </SplitRow>
            {state ? <RedSmallNote>{state}</RedSmallNote> : null}
            {isTestSuccessful ? (
              <GreenSmallBlock>
                <Trans
                  id="gMX609" /* 🎉 Awesome. API Key and API Endpoint are working! */
                />
              </GreenSmallBlock>
            ) : null}
          </Stack>
          <Stack textSize="xs" className="text-gray-500" my="4">
            <Trans
              id="743mE0" /* Note: You pay for your own API usage directly to Azure. API requests to Azure are sent dir... */
            />
          </Stack>
        </>
      )}
      <TrailingLinkButton
        data-element-id="settings-azure-whisper-advanced-button"
        onClick={() => setShowAdvanced(!showAdvanced)}
      >
        {showAdvanced ? (
          <Trans id="9aHqty" /* Hide Advanced Options */ />
        ) : (
          <Trans id="PUO6ed" /* Show Advanced Options */ />
        )}
      </TrailingLinkButton>
      {showAdvanced && (
        <>
          <HintedField
            label={<Trans id="FP3F7G" /* Azure Whisper Prompt: */ />}
            data-element-id="settings-azure-whisper-prompt-input"
            placeholder={CoreI18n._({
              id: "ZMHXQC" /* Enter your prompt here... */,
            })}
            value={azureWhisperPrompt}
            onChange={(event) => setAzureWhisperPrompt(event.target.value)}
          >
            <Trans
              id="PyaHIt"
              /* * Find more information about the prompt <0>here</0> */ components={{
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
          </HintedField>
        </>
      )}
    </>
  );
}
