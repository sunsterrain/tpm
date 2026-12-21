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
      onChange={(e) => setVoiceLanguage(e.target.value)}
    >
      {speechLocales.map((e) => (
        <option value={e.value} className="text-ellipsis" key={e.value}>
          {e.label}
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
let j = {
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
  let [e, s] = React.useState(120);
  React.useEffect(() => {
    if (0 === e) return;
    let t = setInterval(() => {
      s((e) => e - 1);
    }, 1e3);
    return () => {
      clearInterval(t);
    };
  }, [e]);
  return (
    <p
      style={{
        fontVariantNumeric: "tabular-nums",
      }}
      className="text-center"
    >
      {parseInt(e / 60)
        .toString()
        .padStart(2, "0")}
      :{(e % 60).toString().padStart(2, "0")}
    </p>
  );
};
import { WhisperRecorderDownloadLinkView } from "./RecordingParts/WhisperRecorderDownloadLinkView.jsx";
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
let A = {
  id: "fWsBTs",
};
let useAzureWhisperAPIKey2 = LocalState("useAzureWhisperAPIKey");
let useAzureWhisperEndpoint2 = LocalState("useAzureWhisperEndpoint");
let useAzureWhisperPrompt2 = LocalState("useAzureWhisperPrompt");
import { SettingsAzureWhisperAdvancedButtonView } from "./RecordingParts/SettingsAzureWhisperAdvancedButtonView.jsx";
let P = {
  id: "fWsBTs",
};
let useGroqAPIKey2 = LocalState("useGroqAPIKey");
let useGroqWhisperModel2 = LocalState("useGroqWhisperModel");
let useGroqWhisperPrompt2 = LocalState("useGroqWhisperPrompt");
import { SettingsGroqWhisperRegisterLinkView } from "./RecordingParts/SettingsGroqWhisperRegisterLinkView.jsx";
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
    c = getProviderSettingsByID("openai")?.apiKey,
    [transcribeService, setTranscribeService] = useTranscribeService(
      speechRecognitionProviders.BROWSER,
    ),
    [voiceAutoSend, setVoiceAutoSend] = useVoiceAutoSend(false),
    [autoStartRecord, setAutoStartRecord] = useAutoStartRecord(false),
    w = useChatRuntimeContext(),
    [k, N] = React.useState(false),
    [whisperPrompt2, setWhisperPrompt2] = useWhisperPrompt2("");
  MountEffectHook(() => {
    transcribeService === speechRecognitionProviders.OPENAI_WHISPER &&
      w.serverHostConfig?.managed &&
      !isChatFeatureEnabled(
        "useOpenAIWhisper",
        w.serverHostConfig?.chatFeatures,
      ) &&
      setTranscribeService(speechRecognitionProviders.BROWSER);
  });
  return (
    <div className="space-y-4">
      <div>
        {showTitle ? (
          <div className="text-xl font-bold text-center mb-2">
            <Trans id="JGrfzE" />
          </div>
        ) : null}
        <div className="text-sm font-semibold my-2">
          <Trans id="MbTAbA" />
        </div>
        <select
          data-element-id="voice-input-engine-select"
          id="model"
          className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
          value={transcribeService}
          onChange={(e) => setTranscribeService(e.target.value)}
        >
          <option value={speechRecognitionProviders.BROWSER}>
            <Trans id="9kNmZU" />
          </option>
          {!w.serverHostConfig?.managed ||
          isChatFeatureEnabled(
            "useOpenAIWhisper",
            w.serverHostConfig?.chatFeatures,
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
        </select>
      </div>
      {transcribeService === speechRecognitionProviders.OPENAI_WHISPER && (
        <button
          data-element-id="voice-input-advanced-button"
          className="text-blue-500 ms-auto block"
          onClick={() => N(!k)}
        >
          {k ? <Trans id="9aHqty" /> : <Trans id="PUO6ed" />}
        </button>
      )}
      {transcribeService === speechRecognitionProviders.OPENAI_WHISPER && k && (
        <div className="space-y-2 pb-2">
          <label className="font-semibold shrink-0">
            <Trans id="t8fFLT" />
          </label>
          <input
            data-element-id="voice-input-prompt-input"
            type="text"
            placeholder={i18n._({
              id: "ZMHXQC",
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"
            autoComplete="off"
            value={whisperPrompt2}
            onChange={(e) => setWhisperPrompt2(e.target.value)}
          />
          <p className="text-xs text-gray-500">
            <Trans
              id="PyaHIt"
              components={{
                0: (
                  <a
                    data-element-id="voice-input-prompt-help-link"
                    href="https://platform.openai.com/docs/guides/speech-to-text/prompting"
                    className="text-blue-500 hover:underline"
                    target="_blank"
                  />
                ),
              }}
            />
          </p>
        </div>
      )}
      {transcribeService === speechRecognitionProviders.GROQ_WHISPER && (
        <SettingsGroqWhisperRegisterLinkView />
      )}
      {transcribeService === speechRecognitionProviders.AZURE_WHISPER && (
        <SettingsAzureWhisperAdvancedButtonView />
      )}
      <div className="my-4 flex items-start justify-center flex-col gap-2">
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
      </div>
      {showRecord ? (
        <ReactJsxRuntime.Fragment>
          {[
            speechRecognitionProviders.OPENAI_WHISPER,
            speechRecognitionProviders.GROQ_WHISPER,
            speechRecognitionProviders.AZURE_WHISPER,
          ].includes(transcribeService) ? (
            <WhisperRecorderDownloadLinkView
              openAIAPIKey={c}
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
    </div>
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
  j,
  RecordingView,
  LoadingSpinnerApi,
  useAzureWhisperAPIKey2,
  useAzureWhisperEndpoint2,
  useAzureWhisperPrompt2,
  AttachmentContentBuildersApi,
  A,
  useGroqAPIKey2,
  useGroqWhisperModel2,
  useGroqWhisperPrompt2,
  P,
};
export { Recording };
