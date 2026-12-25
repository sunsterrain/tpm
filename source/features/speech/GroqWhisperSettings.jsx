import { SpeechApiKeyField } from "./SpeechApiKeyField.jsx";
import { WhisperPromptField } from "./WhisperPromptField.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { useGroqWhisperModel, useGroqWhisperPrompt, useGroqAPIKey } from "./speechPreferences.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { TrailingLinkButton } from "./ui/TrailingLinkButton.jsx";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.jsx";

export function GroqWhisperSettings() {
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isTestSuccessful, setIsTestSuccessful] = useState(null);
  const [groqAPIKey, setGroqAPIKey] = useGroqAPIKey("");
  const [groqWhisperModel, setGroqWhisperModel] = useGroqWhisperModel("whisper-large-v3");
  const [groqWhisperPrompt, setGroqWhisperPrompt] = useGroqWhisperPrompt("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const handleSave = async () => {
    setIsSaving(true);
    setIsTestSuccessful(false);
    setErrorMessage("");
    try {
      const response = await fetch("https://api.groq.com/openai/v1/models/whisper-large-v3", {
        headers: {
          Authorization: `Bearer ${groqAPIKey}`,
        },
        method: "GET",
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
      {groqAPIKey || chatRuntimeContext.serverHostConfig?.hasGroqAPIKey ? null : (
        <Text as="div" scale="sm" tone="error">
          <Trans id="ve-NlK" /* Please enter your Groq API key to start using Groq Whisper. */ />
        </Text>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasGroqAPIKey && (
        <SpeechApiKeyField
          space="2"
          title={<Trans id="s6va97" /* Groq API Key */ />}
          elementIdPrefix="settings-groq-whisper"
          registerUrl="https://console.groq.com/keys"
          apiKey={groqAPIKey}
          onChangeApiKey={setGroqAPIKey}
          onCheckKey={handleSave}
          isDisabled={isSaving}
          errorMessage={errorMessage}
          isTestSuccessful={isTestSuccessful}
          billingNote={
            <Trans
              id="YCZmv6" /* Note: You pay for your own API usage directly to Groq. API requests to Groq are sent direc... */
            />
          }
        />
      )}
      <TrailingLinkButton
        data-element-id="settings-groq-whisper-advanced-button"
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
          <Stack space="2">
            <FieldLabel weight="semibold" fixed>
              <Trans id="-bBKUL" /* Whisper Model: */ />
            </FieldLabel>
            <CompactSelectField
              data-element-id="settings-groq-whisper-model-select"
              id="groq-whisper-models"
              lineColor="gray300"
              value={groqWhisperModel}
              onChange={(event) => setGroqWhisperModel(event.target.value)}
            >
              <option value="whisper-large-v3">Whisper large-v3</option>
              <option value="distil-whisper-large-v3-en">Distil-Whisper English</option>
            </CompactSelectField>
          </Stack>
          <WhisperPromptField
            label={<Trans id="YlQFre" /* Groq Whisper Prompt: */ />}
            elementId="settings-groq-whisper-prompt-input"
            guideElementId="settings-groq-whisper-prompt-guide-link"
            guideUrl="https://console.groq.com/docs/speech-text#prompting-guidelines"
            value={groqWhisperPrompt}
            onChangeValue={setGroqWhisperPrompt}
          />
        </>
      )}
    </>
  );
}
