import { WhisperPromptField } from "./WhisperPromptField.tsx";
import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useProviders } from "../providers/useProviders.ts";
import { speechRecognitionProviders } from "../settings/settingsDefaults.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { VoiceRecorder } from "./VoiceRecorder.tsx";
import { WhisperRecorder } from "./WhisperRecorder.tsx";
import { AzureWhisperSettings } from "./AzureWhisperSettings.tsx";
import { GroqWhisperSettings } from "./GroqWhisperSettings.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { TrailingLinkButton } from "./ui/TrailingLinkButton.tsx";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";
import { AudioInputSection, RecordingOptionsColumn } from "./RecordingElements.tsx";
import { useVoiceAutoSend } from "../chat/chatPreferences.ts";
import { useWhisperPrompt, useTranscribeService, useAutoStartRecord } from "./speechPreferences.ts";
import type { MouseEventHandler } from "react";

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
    <Stack space="4">
      <div>
        {showTitle ? (
          <AudioInputSection>
            <Trans id="JGrfzE" /* Audio Input */ />
          </AudioInputSection>
        ) : null}
        <Stack textSize="sm" weight="semibold" my="2">
          <Trans id="MbTAbA" /* Speech-to-Text Provider: */ />
        </Stack>
        <CompactSelectField
          data-element-id="voice-input-engine-select"
          id="model"
          value={transcribeService}
          onChange={(event) => setTranscribeService(event.target.value)}
        >
          <option value={speechRecognitionProviders.BROWSER}>
            <Trans id="9kNmZU" /* Web API (Free) */ />
          </option>
          {!chatRuntimeContext.serverHostConfig?.managed ||
          isChatFeatureEnabled(
            "useOpenAIWhisper",
            chatRuntimeContext.serverHostConfig?.chatFeatures,
          ) ? (
            <option value={speechRecognitionProviders.OPENAI_WHISPER}>
              <Trans id="I3d9HX" /* OpenAI Whisper */ />
            </option>
          ) : null}
          <option value={speechRecognitionProviders.GROQ_WHISPER}>
            <Trans id="gN49jX" /* Groq Whisper */ />
          </option>
          <option value={speechRecognitionProviders.AZURE_WHISPER}>
            <Trans id="pVQ52w" /* Azure Whisper */ />
          </option>
        </CompactSelectField>
      </div>
      {transcribeService === speechRecognitionProviders.OPENAI_WHISPER && (
        <TrailingLinkButton
          data-element-id="voice-input-advanced-button"
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          {showAdvanced ? (
            <Trans id="9aHqty" /* Hide Advanced Options */ />
          ) : (
            <Trans id="PUO6ed" /* Show Advanced Options */ />
          )}
        </TrailingLinkButton>
      )}
      {transcribeService === speechRecognitionProviders.OPENAI_WHISPER && showAdvanced && (
        <WhisperPromptField
          label={<Trans id="t8fFLT" /* OpenAI Whisper Prompt: */ />}
          elementId="voice-input-prompt-input"
          guideElementId="voice-input-prompt-help-link"
          guideUrl="https://platform.openai.com/docs/guides/speech-to-text/prompting"
          value={whisperPrompt}
          onChangeValue={setWhisperPrompt}
        />
      )}
      {transcribeService === speechRecognitionProviders.GROQ_WHISPER && <GroqWhisperSettings />}
      {transcribeService === speechRecognitionProviders.AZURE_WHISPER && <AzureWhisperSettings />}
      <RecordingOptionsColumn>
        <LabeledToggleSwitch
          data-element-id="voice-input-auto-start-toggle"
          enabled={autoStartRecord}
          setEnabled={setAutoStartRecord}
          label={i18n._({
            id: "4ryaAZ" /* Auto start recording when open */,
          })}
        />
        <LabeledToggleSwitch
          data-element-id="voice-input-auto-send-toggle"
          enabled={voiceAutoSend}
          setEnabled={setVoiceAutoSend}
          label={i18n._({
            id: "bE4siw" /* Auto send the message after speaking */,
          })}
        />
      </RecordingOptionsColumn>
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
    </Stack>
  );
}
