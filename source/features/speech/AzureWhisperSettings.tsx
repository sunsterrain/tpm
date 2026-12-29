import { WhisperPromptField } from "./WhisperPromptField.tsx";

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
import { useState, type ReactNode } from "react";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { TrailingLinkButton } from "./ui/TrailingLinkButton.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";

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
    <div className="space-y-2">
      <label className="font-semibold shrink-0">
        <span className={""}>{label}</span>:
      </label>
      <div className="flex items-center justify-center gap-2">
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
      </div>
    </div>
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
      setErrorMessage(CoreI18n._("Please enter the endpoint."));
      setIsSaving(false);
      return;
    }
    if (!azureWhisperEndpoint.startsWith("https://")) {
      setErrorMessage(CoreI18n._("The endpoint is invalid."));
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
        <div className="text-sm text-red-500">
          <Trans id="Please enter your API endpoint and API key to start using Azure Whisper." />
        </div>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasAzureWhisperAPIKey && (
        <>
          <div className="space-y-3">
            <AzureWhisperTextField
              elementId="settings-azure-whisper-endpoint-input"
              type="text"
              label={<Trans id="Azure Whisper API Endpoint" />}
              placeholder="https://..."
              value={azureWhisperEndpoint}
              onValueChange={setAzureWhisperEndpoint}
              disabled={isSaving}
            />
            <AzureWhisperTextField
              elementId="settings-azure-whisper-api-key-input"
              type="password"
              label={<Trans id="Azure Whisper API key" />}
              placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              value={azureWhisperAPIKey}
              onValueChange={setAzureWhisperAPIKey}
              disabled={isSaving}
            />
            <div className="flex justify-between items-start">
              <a
                data-element-id="settings-azure-whisper-key-guide-link"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  links?.getAzureWhisperKeyAndEndpointGuide ||
                  "https://docs.typingmind.com/voice-input-(speech-to-text)#0af46adca59748d5928a9f0de6729a82"
                }
                className="hover:underline text-blue-500 font-medium"
              >
                <Trans id="How to get one?" />
              </a>
              <ActionButton
                data-element-id="settings-azure-whisper-check-key-button"
                onClick={() => handleSave()}
                type="submit"
                disabled={isSaving}
                className="gap-2 flex-shrink-0"
              >
                <span>
                  <Trans id="Check Key" />
                </span>
              </ActionButton>
            </div>
            {errorMessage ? <div className="text-sm text-red-500">{errorMessage}</div> : null}
            {isTestSuccessful ? (
              <div className="text-sm text-green-500">
                <Trans id="🎉 Awesome. API Key and API Endpoint are working!" />
              </div>
            ) : null}
          </div>
          <div className="text-xs text-gray-500 my-4">
            <Trans id="Note: You pay for your own API usage directly to Azure. API requests to Azure are sent directly from your browser without any intermediate server. No one can see your chat content and audio. Enjoy your privacy!" />
          </div>
        </>
      )}
      <TrailingLinkButton
        data-element-id="settings-azure-whisper-advanced-button"
        onClick={() => setShowAdvanced(!showAdvanced)}
      >
        {showAdvanced ? <Trans id="Hide Advanced Options" /> : <Trans id="Show Advanced Options" />}
      </TrailingLinkButton>
      {showAdvanced && (
        <>
          <WhisperPromptField
            label={<Trans id="Azure Whisper Prompt:" />}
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
