import { WhisperPromptField } from "./WhisperPromptField.tsx";
import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState, type MouseEventHandler } from "react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useProviders } from "../providers/useProviders.ts";
import { speechRecognitionProviders } from "../settings/settingsDefaults.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { VoiceRecorder } from "./VoiceRecorder.tsx";
import { WhisperRecorder } from "./WhisperRecorder.tsx";
import { AzureWhisperSettings } from "./AzureWhisperSettings.tsx";
import { GroqWhisperSettings } from "./GroqWhisperSettings.tsx";

import { TrailingLinkButton } from "./ui/TrailingLinkButton.tsx";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";

import { useVoiceAutoSend } from "../chat/chatPreferences.ts";
import { useWhisperPrompt, useTranscribeService, useAutoStartRecord } from "./speechPreferences.ts";

interface RecordingProps {
  onTextAvailable?: (event: string | any[], options?: any) => void;
  onCancel?: MouseEventHandler<HTMLButtonElement>;
  showRecord?: boolean;
  showTitle?: boolean;
}

export function Recording({
  onTextAvailable,
  onCancel,
  showRecord = true,
  showTitle = true,
}: RecordingProps) {
  const { getProviderSettingsByID } = useProviders();
  const apiKey = getProviderSettingsByID("openai")?.apiKey;
  const [transcribeService, setTranscribeService] = useTranscribeService(
    speechRecognitionProviders.BROWSER,
  );
  const [voiceAutoSend, setVoiceAutoSend] = useVoiceAutoSend(false);
  const [autoStartRecord, setAutoStartRecord] = useAutoStartRecord(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [whisperPrompt, setWhisperPrompt] = useWhisperPrompt("");
  useMountEffect(() => {
    if (
      transcribeService === speechRecognitionProviders.OPENAI_WHISPER &&
      chatRuntimeContext.serverHostConfig?.managed &&
      !isChatFeatureEnabled("useOpenAIWhisper", chatRuntimeContext.serverHostConfig?.chatFeatures)
    ) {
      setTranscribeService(speechRecognitionProviders.BROWSER);
    }
  });
  return (
    <div className="space-y-4">
      <div>
        {showTitle ? (
          <div className="text-xl font-bold text-center mb-2">
            <Trans id="Audio Input" />
          </div>
        ) : null}
        <div className="text-sm font-semibold my-2">
          <Trans id="Speech-to-Text Provider:" />
        </div>
        <CompactSelectField
          data-element-id="voice-input-engine-select"
          id="model"
          value={transcribeService}
          onChange={(event) => setTranscribeService(event.target.value)}
        >
          <option value={speechRecognitionProviders.BROWSER}>
            <Trans id="Web API (Free)" />
          </option>
          {!chatRuntimeContext.serverHostConfig?.managed ||
          isChatFeatureEnabled(
            "useOpenAIWhisper",
            chatRuntimeContext.serverHostConfig?.chatFeatures,
          ) ? (
            <option value={speechRecognitionProviders.OPENAI_WHISPER}>
              <Trans id="OpenAI Whisper" />
            </option>
          ) : null}
          <option value={speechRecognitionProviders.GROQ_WHISPER}>
            <Trans id="Groq Whisper" />
          </option>
          <option value={speechRecognitionProviders.AZURE_WHISPER}>
            <Trans id="Azure Whisper" />
          </option>
        </CompactSelectField>
      </div>
      {transcribeService === speechRecognitionProviders.OPENAI_WHISPER && (
        <TrailingLinkButton
          data-element-id="voice-input-advanced-button"
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          {showAdvanced ? (
            <Trans id="Hide Advanced Options" />
          ) : (
            <Trans id="Show Advanced Options" />
          )}
        </TrailingLinkButton>
      )}
      {transcribeService === speechRecognitionProviders.OPENAI_WHISPER && showAdvanced && (
        <WhisperPromptField
          label={<Trans id="OpenAI Whisper Prompt:" />}
          elementId="voice-input-prompt-input"
          guideElementId="voice-input-prompt-help-link"
          guideUrl="https://platform.openai.com/docs/guides/speech-to-text/prompting"
          value={whisperPrompt}
          onChangeValue={setWhisperPrompt}
        />
      )}
      {transcribeService === speechRecognitionProviders.GROQ_WHISPER && <GroqWhisperSettings />}
      {transcribeService === speechRecognitionProviders.AZURE_WHISPER && <AzureWhisperSettings />}
      <div className="flex flex-col items-start justify-center gap-2 my-4">
        <LabeledToggleSwitch
          data-element-id="voice-input-auto-start-toggle"
          enabled={autoStartRecord}
          setEnabled={setAutoStartRecord}
          label={i18n._("Auto start recording when open")}
        />
        <LabeledToggleSwitch
          data-element-id="voice-input-auto-send-toggle"
          enabled={voiceAutoSend}
          setEnabled={setVoiceAutoSend}
          label={i18n._("Auto send the message after speaking")}
        />
      </div>
      {showRecord ? (
        <>
          {[
            speechRecognitionProviders.OPENAI_WHISPER,
            speechRecognitionProviders.GROQ_WHISPER,
            speechRecognitionProviders.AZURE_WHISPER,
          ].includes(transcribeService) ? (
            <WhisperRecorder
              openAIAPIKey={apiKey}
              onTextAvailable={onTextAvailable}
              startRecordOnMount={autoStartRecord}
              onCancel={onCancel}
              transcribeService={transcribeService}
            />
          ) : transcribeService === speechRecognitionProviders.BROWSER ? (
            <VoiceRecorder
              onTextAvailable={onTextAvailable}
              startRecordOnMount={autoStartRecord}
              onCancel={onCancel}
            />
          ) : null}
        </>
      ) : null}
    </div>
  );
}
