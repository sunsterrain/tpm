import { LabeledToggleSwitch } from "./ui/LabeledToggleSwitch.jsx";
import { useMountEffect } from "./ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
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
let useVoiceLanguage = createPersistedState("useVoiceLanguage");
let VoiceLanguageSelectView = () => {
  let [voiceLanguage, setVoiceLanguage] = useVoiceLanguage("en-US");
  return (
    <SelectField
      data-element-id="voice-language-select"
      variant="ringGrayPlain"
      scale="selectCompact"
      rounded="md"
      className="border-0 focus:ring-2"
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
let speechLocales = createSpeechLocales();
let useVoiceLanguage2 = createPersistedState("useVoiceLanguage");
import { VoiceRecordingIconIndicatorView } from "./RecordingParts/VoiceRecordingIconIndicatorView.jsx";
let messageFWsBTs = {
  id: "fWsBTs",
};
let useWhisperPrompt = createPersistedState("useWhisperPrompt");
let useGroqWhisperModel = createPersistedState("useGroqWhisperModel");
let useGroqWhisperPrompt = createPersistedState("useGroqWhisperPrompt");
let useGroqAPIKey = createPersistedState("useGroqAPIKey");
let useAzureWhisperAPIKey = createPersistedState("useAzureWhisperAPIKey");
let useAzureWhisperEndpoint = createPersistedState("useAzureWhisperEndpoint");
let useAzureWhisperPrompt = createPersistedState("useAzureWhisperPrompt");
let RecordingView = () => {
  let [count, setCount] = React.useState(120);
  React.useEffect(() => {
    if (count === 0) return;
    let setIntervalResult = setInterval(() => {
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
import { WhisperRecorderDownloadLinkView } from "./RecordingParts/WhisperRecorderDownloadLinkView.jsx";
let messageFWsBTs2 = {
  id: "fWsBTs",
};
let useAzureWhisperAPIKey2 = createPersistedState("useAzureWhisperAPIKey");
let useAzureWhisperEndpoint2 = createPersistedState("useAzureWhisperEndpoint");
let useAzureWhisperPrompt2 = createPersistedState("useAzureWhisperPrompt");
import { SettingsAzureWhisperAdvancedButtonView } from "./RecordingParts/SettingsAzureWhisperAdvancedButtonView.jsx";
let messageFWsBTs3 = {
  id: "fWsBTs",
};
let useGroqAPIKey2 = createPersistedState("useGroqAPIKey");
let useGroqWhisperModel2 = createPersistedState("useGroqWhisperModel");
let useGroqWhisperPrompt2 = createPersistedState("useGroqWhisperPrompt");
import { SettingsGroqWhisperRegisterLinkView } from "./RecordingParts/SettingsGroqWhisperRegisterLinkView.jsx";
import { SelectField } from "./components/ui/SelectField.jsx";
import { Paragraph } from "./components/ui/Paragraph.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Column } from "./components/ui/Column.jsx";
import { TrailingLinkButton } from "./components/common/TrailingLinkButton.jsx";
import { TextLink } from "./components/ui/TextLink.jsx";
import { HintedField } from "./components/blocks/HintedField.jsx";
let useTranscribeService = createPersistedState("useTranscribeService");
let useVoiceAutoSend = createPersistedState("useVoiceAutoSend");
let useAutoStartRecord = createPersistedState("useAutoStartRecord");
let useWhisperPrompt2 = createPersistedState("useWhisperPrompt");
function Recording({
  onTextAvailable,
  onCancel,
  showRecord = true,
  showTitle = true,
}) {
  let { getProviderSettingsByID } = useProviders(),
    apiKey = getProviderSettingsByID("openai")?.apiKey,
    [transcribeService, setTranscribeService] = useTranscribeService(
      speechRecognitionProviders.BROWSER,
    ),
    [voiceAutoSend, setVoiceAutoSend] = useVoiceAutoSend(false),
    [autoStartRecord, setAutoStartRecord] = useAutoStartRecord(false),
    chatRuntimeContext = useChatRuntimeContext(),
    [flag, setFlag] = React.useState(false),
    [whisperPrompt2, setWhisperPrompt2] = useWhisperPrompt2("");
  useMountEffect(() => {
    transcribeService === speechRecognitionProviders.OPENAI_WHISPER &&
      chatRuntimeContext.serverHostConfig?.managed &&
      !isChatFeatureEnabled(
        "useOpenAIWhisper",
        chatRuntimeContext.serverHostConfig?.chatFeatures,
      ) &&
      setTranscribeService(speechRecognitionProviders.BROWSER);
  });
  return (
    <Stack space="4">
      <div>
        {showTitle ? (
          <Stack textSize="xl" weight="bold" textAlign="center" mb="2">
            <Trans id="JGrfzE" />
          </Stack>
        ) : null}
        <Stack textSize="sm" weight="semibold" my="2">
          <Trans id="MbTAbA" />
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
            <Trans id="9kNmZU" />
          </option>
          {!chatRuntimeContext.serverHostConfig?.managed ||
          isChatFeatureEnabled(
            "useOpenAIWhisper",
            chatRuntimeContext.serverHostConfig?.chatFeatures,
          ) ? (
            <option value={speechRecognitionProviders.OPENAI_WHISPER}>
              <Trans id="I3d9HX" />
            </option>
          ) : null}
          <option value={speechRecognitionProviders.GROQ_WHISPER}>
            <Trans id="gN49jX" />
          </option>
          <option value={speechRecognitionProviders.AZURE_WHISPER}>
            <Trans id="pVQ52w" />
          </option>
        </SelectField>
      </div>
      {transcribeService === speechRecognitionProviders.OPENAI_WHISPER && (
        <TrailingLinkButton
          data-element-id="voice-input-advanced-button"
          onClick={() => setFlag(!flag)}
        >
          {flag ? <Trans id="9aHqty" /> : <Trans id="PUO6ed" />}
        </TrailingLinkButton>
      )}
      {transcribeService === speechRecognitionProviders.OPENAI_WHISPER &&
        flag && (
          <HintedField
            label={<Trans id="t8fFLT" />}
            data-element-id="voice-input-prompt-input"
            placeholder={i18n._({
              id: "ZMHXQC",
            })}
            value={whisperPrompt2}
            onChange={(event) => setWhisperPrompt2(event.target.value)}
          >
            <Trans
              id="PyaHIt"
              components={{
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
        <SettingsGroqWhisperRegisterLinkView />
      )}
      {transcribeService === speechRecognitionProviders.AZURE_WHISPER && (
        <SettingsAzureWhisperAdvancedButtonView />
      )}
      <Column align="start" justify="center" gap="2" my="4">
        <LabeledToggleSwitch
          data-element-id="voice-input-auto-start-toggle"
          enabled={autoStartRecord}
          setEnabled={setAutoStartRecord}
          label={i18n._({
            id: "4ryaAZ",
          })}
        />
        <LabeledToggleSwitch
          data-element-id="voice-input-auto-send-toggle"
          enabled={voiceAutoSend}
          setEnabled={setVoiceAutoSend}
          label={i18n._({
            id: "bE4siw",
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
            <WhisperRecorderDownloadLinkView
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
