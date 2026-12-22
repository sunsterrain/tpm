import { LabeledToggleSwitch } from "./ui/LabeledToggleSwitch.jsx";
import { MountEffectHook } from "./ui/MountEffectHook.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { LocalState } from "./LocalState.jsx";
import "./icons/ReactIconsLargeSolidPack.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
import { ProviderSettingsHook } from "./providers/ProviderSettingsHook.jsx";
import "./Dialog.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import {
  speechRecognitionProviders,
  isChatFeatureEnabled,
} from "./ChatUtilities.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./attachments/AttachmentContentBuilders.jsx";
let useVoiceLanguage = LocalState("useVoiceLanguage");
let VoiceLanguageSelectView = () => {
  let [voiceLanguage, setVoiceLanguage] = useVoiceLanguage("en-US");
  return (
    <select
      data-element-id="voice-language-select"
      className="w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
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
    </select>
  );
};
import { createSpeechLocales } from "./RecordingParts/speechLocales.jsx";
let speechLocales = createSpeechLocales();
let useVoiceLanguage2 = LocalState("useVoiceLanguage");
import { VoiceRecordingIconIndicatorView } from "./RecordingParts/VoiceRecordingIconIndicatorView.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let messageFWsBTs = {
  id: "fWsBTs",
};
let useWhisperPrompt = LocalState("useWhisperPrompt");
let useGroqWhisperModel = LocalState("useGroqWhisperModel");
let useGroqWhisperPrompt = LocalState("useGroqWhisperPrompt");
let useGroqAPIKey = LocalState("useGroqAPIKey");
let useAzureWhisperAPIKey = LocalState("useAzureWhisperAPIKey");
let useAzureWhisperEndpoint = LocalState("useAzureWhisperEndpoint");
let useAzureWhisperPrompt = LocalState("useAzureWhisperPrompt");
let RecordingView = () => {
  let [count, setCount] = React.useState(120);
  React.useEffect(() => {
    if (0 === count) return;
    let setIntervalResult = setInterval(() => {
      setCount((previousCount) => previousCount - 1);
    }, 1e3);
    return () => {
      clearInterval(setIntervalResult);
    };
  }, [count]);
  return (
    <Text
      as="p"
      style={{
        fontVariantNumeric: "tabular-nums",
      }}
      layout="center"
    >
      {parseInt(count / 60)
        .toString()
        .padStart(2, "0")}
      :{(count % 60).toString().padStart(2, "0")}
    </Text>
  );
};
import { WhisperRecorderDownloadLinkView } from "./RecordingParts/WhisperRecorderDownloadLinkView.jsx";
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
let messageFWsBTs2 = {
  id: "fWsBTs",
};
let useAzureWhisperAPIKey2 = LocalState("useAzureWhisperAPIKey");
let useAzureWhisperEndpoint2 = LocalState("useAzureWhisperEndpoint");
let useAzureWhisperPrompt2 = LocalState("useAzureWhisperPrompt");
import { SettingsAzureWhisperAdvancedButtonView } from "./RecordingParts/SettingsAzureWhisperAdvancedButtonView.jsx";
let messageFWsBTs3 = {
  id: "fWsBTs",
};
let useGroqAPIKey2 = LocalState("useGroqAPIKey");
let useGroqWhisperModel2 = LocalState("useGroqWhisperModel");
let useGroqWhisperPrompt2 = LocalState("useGroqWhisperPrompt");
import { SettingsGroqWhisperRegisterLinkView } from "./RecordingParts/SettingsGroqWhisperRegisterLinkView.jsx";
import { Text } from "./components/ui/Text.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { InsetRingSelectLight } from "./components/common/InsetRingSelectLight.jsx";
import { TrailingLinkButton } from "./components/common/TrailingLinkButton.jsx";
import { FieldLabel } from "./components/ui/FieldLabel.jsx";
import { DarkTextInput } from "./components/common/DarkTextInput.jsx";
import { TextLink } from "./components/ui/TextLink.jsx";
let useTranscribeService = LocalState("useTranscribeService");
let useVoiceAutoSend = LocalState("useVoiceAutoSend");
let useAutoStartRecord = LocalState("useAutoStartRecord");
let useWhisperPrompt2 = LocalState("useWhisperPrompt");
function Recording({
  onTextAvailable,
  onCancel,
  showRecord = true,
  showTitle = true,
}) {
  let { getProviderSettingsByID } = ProviderSettingsHook(),
    apiKey = getProviderSettingsByID("openai")?.apiKey,
    [transcribeService, setTranscribeService] = useTranscribeService(
      speechRecognitionProviders.BROWSER,
    ),
    [voiceAutoSend, setVoiceAutoSend] = useVoiceAutoSend(false),
    [autoStartRecord, setAutoStartRecord] = useAutoStartRecord(false),
    chatRuntimeContext = useChatRuntimeContext(),
    [flag, setFlag] = React.useState(false),
    [whisperPrompt2, setWhisperPrompt2] = useWhisperPrompt2("");
  MountEffectHook(() => {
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
        <InsetRingSelectLight
          data-element-id="voice-input-engine-select"
          id="model"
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
        </InsetRingSelectLight>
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
          <Stack space="2" pb="2">
            <FieldLabel weight="semibold" fixed>
              <Trans id="t8fFLT" />
            </FieldLabel>
            <DarkTextInput
              data-element-id="voice-input-prompt-input"
              type="text"
              placeholder={i18n._({
                id: "ZMHXQC",
              })}
              autoComplete="off"
              value={whisperPrompt2}
              onChange={(event) => setWhisperPrompt2(event.target.value)}
            />
            <Text as="p" scale="xs" tone="captionGray">
              <Trans
                id="PyaHIt"
                components={{
                  0: (
                    <TextLink
                      data-element-id="voice-input-prompt-help-link"
                      href="https://platform.openai.com/docs/guides/speech-to-text/prompting"
                      className="text-blue-500"
                      variant="hoverUnderline"
                      target="_blank"
                    />
                  ),
                }}
              />
            </Text>
          </Stack>
        )}
      {transcribeService === speechRecognitionProviders.GROQ_WHISPER && (
        <SettingsGroqWhisperRegisterLinkView />
      )}
      {transcribeService === speechRecognitionProviders.AZURE_WHISPER && (
        <SettingsAzureWhisperAdvancedButtonView />
      )}
      <Stack
        my="4"
        layout="row"
        align="start"
        justify="center"
        className="flex-col"
        gap="2"
      >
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
      </Stack>
      {showRecord ? (
        <ReactJsxRuntime.Fragment>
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
        </ReactJsxRuntime.Fragment>
      ) : null}
    </Stack>
  );
}
export {
  useVoiceLanguage2,
  VoiceLanguageSelectView,
  ChatRuntimeContextApi,
  useGroqAPIKey,
  useWhisperPrompt,
  useGroqWhisperPrompt,
  useGroqWhisperModel,
  useAzureWhisperAPIKey,
  useAzureWhisperEndpoint,
  useAzureWhisperPrompt,
  ChatUtilitiesApi,
  messageFWsBTs,
  RecordingView,
  LoadingSpinnerApi,
  useAzureWhisperAPIKey2,
  useAzureWhisperEndpoint2,
  useAzureWhisperPrompt2,
  AttachmentContentBuildersApi,
  messageFWsBTs2,
  useGroqAPIKey2,
  useGroqWhisperModel2,
  useGroqWhisperPrompt2,
  messageFWsBTs3,
};
export { Recording };
