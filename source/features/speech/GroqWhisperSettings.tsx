import { SpeechApiKeyField } from "./SpeechApiKeyField.tsx";
import { WhisperPromptField } from "./WhisperPromptField.tsx";

import { useGroqWhisperModel, useGroqWhisperPrompt, useGroqAPIKey } from "./speechPreferences.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";

import { TrailingLinkButton } from "./ui/TrailingLinkButton.tsx";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";

export function GroqWhisperSettings() {
  const { i18n }: any = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isTestSuccessful, setIsTestSuccessful] = useState<boolean | null>(null);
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
        <div className="text-sm text-red-500">
          <Trans id="Please enter your Groq API key to start using Groq Whisper." />
        </div>
      )}
      {!chatRuntimeContext.serverHostConfig?.hasGroqAPIKey && (
        <SpeechApiKeyField
          className="space-y-2"
          title={<Trans id="Groq API Key" />}
          elementIdPrefix="settings-groq-whisper"
          registerUrl="https://console.groq.com/keys"
          apiKey={groqAPIKey}
          onChangeApiKey={setGroqAPIKey}
          onCheckKey={handleSave}
          isDisabled={isSaving}
          errorMessage={errorMessage}
          isTestSuccessful={isTestSuccessful}
          billingNote={
            <Trans id="Note: You pay for your own API usage directly to Groq. API requests to Groq are sent directly from your browser without any intermediate server. No one can see your chat content and audio. Enjoy your privacy!" />
          }
        />
      )}
      <TrailingLinkButton
        data-element-id="settings-groq-whisper-advanced-button"
        onClick={() => setShowAdvanced(!showAdvanced)}
      >
        {showAdvanced ? <Trans id="Hide Advanced Options" /> : <Trans id="Show Advanced Options" />}
      </TrailingLinkButton>
      {showAdvanced && (
        <>
          <div className="space-y-2">
            <label className="font-semibold shrink-0">
              <Trans id="Whisper Model:" />
            </label>
            <CompactSelectField
              data-element-id="settings-groq-whisper-model-select"
              id="groq-whisper-models"
              className="border-gray-300"
              value={groqWhisperModel}
              onChange={(event) => setGroqWhisperModel(event.target.value)}
            >
              <option value="whisper-large-v3">Whisper large-v3</option>
              <option value="distil-whisper-large-v3-en">Distil-Whisper English</option>
            </CompactSelectField>
          </div>
          <WhisperPromptField
            label={<Trans id="Groq Whisper Prompt:" />}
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
