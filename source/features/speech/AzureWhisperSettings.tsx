import { WhisperPromptField } from "./WhisperPromptField.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import {
  useAzureWhisperAPIKey,
  useAzureWhisperEndpoint,
  useAzureWhisperPrompt,
} from "./speechPreferences.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { dataUrlToFile } from "../attachments/AttachmentContentBuilders.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { TrailingLinkButton } from "./ui/TrailingLinkButton.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";
import type { ReactNode } from "react";

interface AzureWhisperTextFieldProps {
  elementId: string;
  type: string;
  label: ReactNode;
  placeholder: string;
  value: string | number | string[];
  onValueChange: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
  disabled: boolean;
}

function AzureWhisperTextField({
  elementId,
  type,
  label,
  placeholder,
  value,
  onValueChange,
  disabled,
}: AzureWhisperTextFieldProps) {
  return (
    <Stack space="2">
      <FieldLabel weight="semibold" fixed>
        <span className={""}>{label}</span>:
      </FieldLabel>
      <CenteredRow gap="2">
        <RaisedTextField
          data-element-id={elementId}
          type={type}
          disabled={disabled}
          placeholder={placeholder}
          variant="raised"
          autoComplete="off"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
        />
      </CenteredRow>
    </Stack>
  );
}

export function AzureWhisperSettings() {
  const { i18n }: any = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isTestSuccessful, setIsTestSuccessful] = useState<boolean | null>(null);
  const [azureWhisperAPIKey, setAzureWhisperAPIKey] = useAzureWhisperAPIKey("");
  const [azureWhisperEndpoint, setAzureWhisperEndpoint] = useAzureWhisperEndpoint("");
  const [azureWhisperPrompt, setAzureWhisperPrompt] = useAzureWhisperPrompt("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const links = chatRuntimeContext.serverHostConfig?.links;
  const handleSave = async () => {
    setIsSaving(true);
    setIsTestSuccessful(false);
    setErrorMessage("");
    if (!azureWhisperEndpoint) {
      setErrorMessage(
        CoreI18n._({
          id: "gZgzWU" /* Please enter the endpoint. */,
        }),
      );
      setIsSaving(false);
      return;
    }
    if (!azureWhisperEndpoint.startsWith("https://")) {
      setErrorMessage(
        CoreI18n._({
          id: "9pywHz" /* The endpoint is invalid. */,
        }),
      );
      setIsSaving(false);
      return;
    }
    try {
      const { SHORT_AUDIO_BASE64_SAMPLE } = await import("./NotificationSound.ts").then(
        (module) => module.NotificationSoundApi,
      );
      const formData = new FormData();
      const file = dataUrlToFile(SHORT_AUDIO_BASE64_SAMPLE, "input.mp3");
      formData.append("file", file, "input.mp3");
      const response = await fetch(azureWhisperEndpoint, {
        headers: {
          "api-key": azureWhisperAPIKey,
        },
        method: "POST",
        body: formData,
      });
      if (response.status >= 400) {
        const json = await response.json();
        setErrorMessage((json.error && json.error.message) || i18n._(somethingWentWrongMessage));
        setIsSaving(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsSaving(false);
        return;
      }
      setIsTestSuccessful(true);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsSaving(false);
  };
  return (
    <>
      {azureWhisperAPIKey ||
      azureWhisperEndpoint ||
      chatRuntimeContext.serverHostConfig?.hasAzureWhisperAPIKey ? null : (
        <Text as="div" scale="sm" tone="error">
          <Trans
            id="RHJKj9" /* Please enter your API endpoint and API key to start using Azure Whisper. */
          />
        </Text>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasAzureWhisperAPIKey && (
        <>
          <Stack space="3">
            <AzureWhisperTextField
              elementId="settings-azure-whisper-endpoint-input"
              type="text"
              label={<Trans id="DPli6Z" /* Azure Whisper API Endpoint */ />}
              placeholder="https://..."
              value={azureWhisperEndpoint}
              onValueChange={setAzureWhisperEndpoint}
              disabled={isSaving}
            />
            <AzureWhisperTextField
              elementId="settings-azure-whisper-api-key-input"
              type="password"
              label={<Trans id="J58HQL" /* Azure Whisper API key */ />}
              placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              value={azureWhisperAPIKey}
              onValueChange={setAzureWhisperAPIKey}
              disabled={isSaving}
            />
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
                disabled={isSaving}
                gap="2"
                shrinkNone
              >
                <span>
                  <Trans id="hlKjs_" /* Check Key */ />
                </span>
              </ActionButton>
            </SplitRow>
            {errorMessage ? (
              <Text as="div" scale="sm" tone="error">
                {errorMessage}
              </Text>
            ) : null}
            {isTestSuccessful ? (
              <Text as="div" scale="sm" tone="successLight">
                <Trans id="gMX609" /* 🎉 Awesome. API Key and API Endpoint are working! */ />
              </Text>
            ) : null}
          </Stack>
          <Stack textSize="xs" tone="captionGray" my="4">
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
          <WhisperPromptField
            label={<Trans id="FP3F7G" /* Azure Whisper Prompt: */ />}
            elementId="settings-azure-whisper-prompt-input"
            guideElementId="settings-azure-whisper-prompt-guide-link"
            guideUrl="https://platform.openai.com/docs/guides/speech-to-text/prompting"
            value={azureWhisperPrompt}
            onChangeValue={setAzureWhisperPrompt}
          />
        </>
      )}
    </>
  );
}
