import { LabeledToggleSwitch } from "./ui/LabeledToggleSwitch.jsx";
import { useMountEffect } from "./ui/MountEffectHook.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useEffect, useState } from "react";
import { createPersistedState } from "./LocalState.jsx";
import "./icons/ReactIconsLargeSolidPack.jsx";
import "./icons/LoadingSpinner.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
import { useProviders } from "./providers/ProviderSettingsHook.jsx";
import "./Dialog.jsx";
import {
  speechRecognitionProviders,
  isChatFeatureEnabled,
} from "./ChatUtilities.jsx";
import "./attachments/AttachmentContentBuilders.jsx";
const useVoiceLanguage = createPersistedState("useVoiceLanguage");
const VoiceLanguageSelectView = () => {
  const [voiceLanguage, setVoiceLanguage] = useVoiceLanguage("en-US");
  return (
    <SelectField
      data-element-id="voice-language-select"
      variant="ringGrayPlain"
      scale="selectCompact"
      rounded="md"
      noBorder
      className="focus:ring-2"
      value={voiceLanguage}
      onChange={(event) => setVoiceLanguage(event.target.value)}
    >
      {speechLocales.map((speechLocale) => (
        <option
          value={speechLocale.value}
          className="text-ellipsis"
          key={speechLocale.value}
        >
          {speechLocale.label}
        </option>
      ))}
    </SelectField>
  );
};
import { createSpeechLocales } from "./RecordingParts/speechLocales.jsx";
const speechLocales = createSpeechLocales();
const useVoiceLanguage2 = createPersistedState("useVoiceLanguage");
import { VoiceRecordingIconIndicatorView } from "./RecordingParts/VoiceRecordingIconIndicatorView.jsx";
const messageFWsBTs = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
const useWhisperPrompt = createPersistedState("useWhisperPrompt");
const useGroqWhisperModel = createPersistedState("useGroqWhisperModel");
const useGroqWhisperPrompt = createPersistedState("useGroqWhisperPrompt");
const useGroqAPIKey = createPersistedState("useGroqAPIKey");
const useAzureWhisperAPIKey = createPersistedState("useAzureWhisperAPIKey");
const useAzureWhisperEndpoint = createPersistedState("useAzureWhisperEndpoint");
const useAzureWhisperPrompt = createPersistedState("useAzureWhisperPrompt");
const RecordingView = () => {
  const [count, setCount] = useState(120);
  useEffect(() => {
    if (count === 0) return;
    const setIntervalResult = setInterval(() => {
      setCount((previousCount) => previousCount - 1);
    }, 1e3);
    return () => {
      clearInterval(setIntervalResult);
    };
  }, [count]);
  return (
    <Paragraph
      style={{
        fontVariantNumeric: "tabular-nums",
      }}
      layout="center"
    >
      {parseInt(count / 60)
        .toString()
        .padStart(2, "0")}
      :{(count % 60).toString().padStart(2, "0")}
    </Paragraph>
  );
};
import { WhisperRecorderDownloadLink } from "./RecordingParts/WhisperRecorderDownloadLink.jsx";
const messageFWsBTs2 = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
const useAzureWhisperAPIKey2 = createPersistedState("useAzureWhisperAPIKey");
const useAzureWhisperEndpoint2 = createPersistedState(
  "useAzureWhisperEndpoint",
);
const useAzureWhisperPrompt2 = createPersistedState("useAzureWhisperPrompt");
import { SettingsAzureWhisperAdvancedButton } from "./RecordingParts/SettingsAzureWhisperAdvancedButton.jsx";
const messageFWsBTs3 = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
const useGroqAPIKey2 = createPersistedState("useGroqAPIKey");
const useGroqWhisperModel2 = createPersistedState("useGroqWhisperModel");
const useGroqWhisperPrompt2 = createPersistedState("useGroqWhisperPrompt");
import { SettingsGroqWhisperRegisterLink } from "./RecordingParts/SettingsGroqWhisperRegisterLink.jsx";
import { SelectField } from "./components/ui/SelectField.jsx";
import { Paragraph } from "./components/ui/Paragraph.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Column } from "./components/ui/Column.jsx";
import { TrailingLinkButton } from "./components/common/TrailingLinkButton.jsx";
import { TextLink } from "./components/ui/TextLink.jsx";
import { HintedField } from "./components/blocks/HintedField.jsx";
const useTranscribeService = createPersistedState("useTranscribeService");
const useVoiceAutoSend = createPersistedState("useVoiceAutoSend");
const useAutoStartRecord = createPersistedState("useAutoStartRecord");
const useWhisperPrompt2 = createPersistedState("useWhisperPrompt");
function Recording({
  onTextAvailable,
  onCancel,
  showRecord = true,
  showTitle = true,
}) {
  const { getProviderSettingsByID } = useProviders();
  const apiKey = getProviderSettingsByID("openai")?.apiKey;
  const [transcribeService, setTranscribeService] = useTranscribeService(
    speechRecognitionProviders.BROWSER,
  );
  const [voiceAutoSend, setVoiceAutoSend] = useVoiceAutoSend(false);
  const [autoStartRecord, setAutoStartRecord] = useAutoStartRecord(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [whisperPrompt, setWhisperPrompt] = useWhisperPrompt2("");
  useMountEffect(() => {
    if (
      transcribeService === speechRecognitionProviders.OPENAI_WHISPER &&
      chatRuntimeContext.serverHostConfig?.managed &&
      !isChatFeatureEnabled(
        "useOpenAIWhisper",
        chatRuntimeContext.serverHostConfig?.chatFeatures,
      )
    ) {
      setTranscribeService(speechRecognitionProviders.BROWSER);
    }
  });
  return (
    <Stack space="4">
      <div>
        {showTitle ? (
          <Stack textSize="xl" weight="bold" textAlign="center" mb="2">
            <Trans id="JGrfzE" /* Audio Input */ />
          </Stack>
        ) : null}
        <Stack textSize="sm" weight="semibold" my="2">
          <Trans id="MbTAbA" /* Speech-to-Text Provider: */ />
        </Stack>
        <SelectField
          data-element-id="voice-input-engine-select"
          id="model"
          variant="ringGray"
          scale="selectCompact"
          rounded="md"
          layout="borderless"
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
        </SelectField>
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
      {transcribeService === speechRecognitionProviders.OPENAI_WHISPER &&
        showAdvanced && (
          <HintedField
            label={<Trans id="t8fFLT" /* OpenAI Whisper Prompt: */ />}
            data-element-id="voice-input-prompt-input"
            placeholder={i18n._({
              id: "ZMHXQC" /* Enter your prompt here... */,
            })}
            value={whisperPrompt}
            onChange={(event) => setWhisperPrompt(event.target.value)}
          >
            <Trans
              id="PyaHIt"
              /* * Find more information about the prompt <0>here</0> */ components={{
                0: (
                  <TextLink
                    data-element-id="voice-input-prompt-help-link"
                    href="https://platform.openai.com/docs/guides/speech-to-text/prompting"
                    variant="link"
                    target="_blank"
                  />
                ),
              }}
            />
          </HintedField>
        )}
      {transcribeService === speechRecognitionProviders.GROQ_WHISPER && (
        <SettingsGroqWhisperRegisterLink />
      )}
      {transcribeService === speechRecognitionProviders.AZURE_WHISPER && (
        <SettingsAzureWhisperAdvancedButton />
      )}
      <Column align="start" justify="center" gap="2" my="4">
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
      </Column>
      {showRecord ? (
        <>
          {[
            speechRecognitionProviders.OPENAI_WHISPER,
            speechRecognitionProviders.GROQ_WHISPER,
            speechRecognitionProviders.AZURE_WHISPER,
          ].includes(transcribeService) ? (
            <WhisperRecorderDownloadLink
              openAIAPIKey={apiKey}
              onTextAvailable={onTextAvailable}
              startRecordOnMount={autoStartRecord}
              onCancel={onCancel}
              transcribeService={transcribeService}
            />
          ) : transcribeService === speechRecognitionProviders.BROWSER ? (
            <VoiceRecordingIconIndicatorView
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
export {
  useVoiceLanguage2,
  VoiceLanguageSelectView,
  useGroqAPIKey,
  useWhisperPrompt,
  useGroqWhisperPrompt,
  useGroqWhisperModel,
  useAzureWhisperAPIKey,
  useAzureWhisperEndpoint,
  useAzureWhisperPrompt,
  messageFWsBTs,
  RecordingView,
  useAzureWhisperAPIKey2,
  useAzureWhisperEndpoint2,
  useAzureWhisperPrompt2,
  messageFWsBTs2,
  useGroqAPIKey2,
  useGroqWhisperModel2,
  useGroqWhisperPrompt2,
  messageFWsBTs3,
};
export { Recording };
