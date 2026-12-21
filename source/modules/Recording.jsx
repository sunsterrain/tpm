import { LabeledToggleSwitch } from "./ui/LabeledToggleSwitch.jsx";
import { MountEffectHook } from "./ui/MountEffectHook.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "./LocalState.jsx";
import { MountEffectHookApi as MountEffectHookApiImport } from "./ui/MountEffectHook.jsx";
import { ReactIconsLargeSolidPackApi as ReactIconsLargeSolidPackApiImport } from "./icons/ReactIconsLargeSolidPack.jsx";
import { LabeledToggleSwitchApi as LabeledToggleSwitchApiImport } from "./ui/LabeledToggleSwitch.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "./chat/ChatRuntimeContext.jsx";
import { ProviderSettingsHookApi as ProviderSettingsHookApiImport } from "./providers/ProviderSettingsHook.jsx";
import { DialogSection1 as DialogSection1Import } from "./Dialog.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "./attachments/AttachmentContentBuilders.jsx";
let RecordingApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var React = ReactImport;
var LocalStateApi = LocalStateApiImport;
let useVoiceLanguage = (0, LocalStateApi.f)("useVoiceLanguage");
let VoiceLanguageSelectView = () => {
  let [voiceLanguage, setVoiceLanguage] = useVoiceLanguage("en-US");
  return <select data-element-id={"voice-language-select"} className={"w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"} value={voiceLanguage} onChange={e => setVoiceLanguage(e.target.value)}>
        {speechLocales.map(e => <option value={e.value} className={"text-ellipsis"} key={e.value}>
            {e.label}
          </option>)}
      </select>;
};
import { createSpeechLocales } from "./RecordingParts/speechLocales.jsx";
let speechLocales = createSpeechLocales();
var MountEffectHookApi = MountEffectHookApiImport;
var ReactIconsLargeSolidPackApi = ReactIconsLargeSolidPackApiImport;
let useVoiceLanguage2 = (0, LocalStateApi.f)("useVoiceLanguage");
import { VoiceRecordingIconIndicatorView } from "./RecordingParts/VoiceRecordingIconIndicatorView.jsx";
var LabeledToggleSwitchApi = LabeledToggleSwitchApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
var ProviderSettingsHookApi = ProviderSettingsHookApiImport;
var DialogSection1 = DialogSection1Import;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let j = {
  id: "fWsBTs"
};
let useWhisperPrompt = (0, LocalStateApi.f)("useWhisperPrompt");
let useGroqWhisperModel = (0, LocalStateApi.f)("useGroqWhisperModel");
let useGroqWhisperPrompt = (0, LocalStateApi.f)("useGroqWhisperPrompt");
let useGroqAPIKey = (0, LocalStateApi.f)("useGroqAPIKey");
let useAzureWhisperAPIKey = (0, LocalStateApi.f)("useAzureWhisperAPIKey");
let useAzureWhisperEndpoint = (0, LocalStateApi.f)("useAzureWhisperEndpoint");
let useAzureWhisperPrompt = (0, LocalStateApi.f)("useAzureWhisperPrompt");
let RecordingView = () => {
  let [e, s] = (0, React.useState)(120);
  return (0, React.useEffect)(() => {
    if (0 === e) return;
    let t = setInterval(() => {
      s(e => e - 1);
    }, 1e3);
    return () => {
      clearInterval(t);
    };
  }, [e]), <p style={{
    fontVariantNumeric: "tabular-nums"
  }} className={"text-center"}>
          {[parseInt(e / 60).toString().padStart(2, "0"), ":", (e % 60).toString().padStart(2, "0")]}
        </p>;
};
import { WhisperRecorderDownloadLinkView } from "./RecordingParts/WhisperRecorderDownloadLinkView.jsx";
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
let A = {
  id: "fWsBTs"
};
let useAzureWhisperAPIKey2 = (0, LocalStateApi.f)("useAzureWhisperAPIKey");
let useAzureWhisperEndpoint2 = (0, LocalStateApi.f)("useAzureWhisperEndpoint");
let useAzureWhisperPrompt2 = (0, LocalStateApi.f)("useAzureWhisperPrompt");
import { SettingsAzureWhisperAdvancedButtonView } from "./RecordingParts/SettingsAzureWhisperAdvancedButtonView.jsx";
let P = {
  id: "fWsBTs"
};
let useGroqAPIKey2 = (0, LocalStateApi.f)("useGroqAPIKey");
let useGroqWhisperModel2 = (0, LocalStateApi.f)("useGroqWhisperModel");
let useGroqWhisperPrompt2 = (0, LocalStateApi.f)("useGroqWhisperPrompt");
import { SettingsGroqWhisperRegisterLinkView } from "./RecordingParts/SettingsGroqWhisperRegisterLinkView.jsx";
let useTranscribeService = (0, LocalStateApi.f)("useTranscribeService");
let useVoiceAutoSend = (0, LocalStateApi.f)("useVoiceAutoSend");
let useAutoStartRecord = (0, LocalStateApi.f)("useAutoStartRecord");
let useWhisperPrompt2 = (0, LocalStateApi.f)("useWhisperPrompt");
RecordingApi = {
  f: function ({
    onTextAvailable,
    onCancel,
    showRecord = true,
    showTitle = true
  }) {
    let {
        getProviderSettingsByID
      } = (0, ProviderSettingsHookApi.f)(),
      c = getProviderSettingsByID("openai")?.apiKey,
      [transcribeService, setTranscribeService] = useTranscribeService(ChatUtilitiesApi.speechRecognitionProviders.BROWSER),
      [voiceAutoSend, setVoiceAutoSend] = useVoiceAutoSend(false),
      [autoStartRecord, setAutoStartRecord] = useAutoStartRecord(false),
      w = (0, ChatRuntimeContextApi.s)(),
      [k, N] = (0, React.useState)(false),
      [whisperPrompt2, setWhisperPrompt2] = useWhisperPrompt2("");
    return (0, MountEffectHook)(() => {
      transcribeService === ChatUtilitiesApi.speechRecognitionProviders.OPENAI_WHISPER && w.serverHostConfig?.managed && !(0, ChatUtilitiesApi.isChatFeatureEnabled)("useOpenAIWhisper", w.serverHostConfig?.chatFeatures) && setTranscribeService(ChatUtilitiesApi.speechRecognitionProviders.BROWSER);
    }), <div className={"space-y-4"}>
          {[<div>
              {[showTitle ? <div className={"text-xl font-bold text-center mb-2"}>
                    {<LinguiReact.O id={"JGrfzE"} />}
                  </div> : null, <div className={"text-sm font-semibold my-2"}>
                  {<LinguiReact.O id={"MbTAbA"} />}
                </div>, <select data-element-id={"voice-input-engine-select"} id={"model"} className={"block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"} value={transcribeService} onChange={e => setTranscribeService(e.target.value)}>
                  {[<option value={ChatUtilitiesApi.speechRecognitionProviders.BROWSER}>
                      {<LinguiReact.O id={"9kNmZU"} />}
                    </option>, !w.serverHostConfig?.managed || (0, ChatUtilitiesApi.isChatFeatureEnabled)("useOpenAIWhisper", w.serverHostConfig?.chatFeatures) ? <option value={ChatUtilitiesApi.speechRecognitionProviders.OPENAI_WHISPER}>
                        {<LinguiReact.O id={"I3d9HX"} />}
                      </option> : null, <option value={ChatUtilitiesApi.speechRecognitionProviders.GROQ_WHISPER}>
                      {<LinguiReact.O id={"gN49jX"} />}
                    </option>, <option value={ChatUtilitiesApi.speechRecognitionProviders.AZURE_WHISPER}>
                      {<LinguiReact.O id={"pVQ52w"} />}
                    </option>]}
                </select>]}
            </div>, transcribeService === ChatUtilitiesApi.speechRecognitionProviders.OPENAI_WHISPER && <button data-element-id={"voice-input-advanced-button"} className={"text-blue-500 ms-auto block"} onClick={() => N(!k)}>
                {k ? <LinguiReact.O id={"9aHqty"} /> : <LinguiReact.O id={"PUO6ed"} />}
              </button>, transcribeService === ChatUtilitiesApi.speechRecognitionProviders.OPENAI_WHISPER && k && <div className={"space-y-2 pb-2"}>
                {[<label className={"font-semibold shrink-0"}>
                    {<LinguiReact.O id={"t8fFLT"} />}
                  </label>, <input data-element-id={"voice-input-prompt-input"} type={"text"} placeholder={LinguiCore.f._({
          id: "ZMHXQC"
        })} className={"w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"} autoComplete={"off"} value={whisperPrompt2} onChange={e => setWhisperPrompt2(e.target.value)} />, <p className={"text-xs text-gray-500"}>
                    {<LinguiReact.O id={"PyaHIt"} components={{
            0: <a data-element-id={"voice-input-prompt-help-link"} href={"https://platform.openai.com/docs/guides/speech-to-text/prompting"} className={"text-blue-500 hover:underline"} target={"_blank"} />
          }} />}
                  </p>]}
              </div>, transcribeService === ChatUtilitiesApi.speechRecognitionProviders.GROQ_WHISPER && <SettingsGroqWhisperRegisterLinkView />, transcribeService === ChatUtilitiesApi.speechRecognitionProviders.AZURE_WHISPER && <SettingsAzureWhisperAdvancedButtonView />, <div className={"my-4 flex items-start justify-center flex-col gap-2"}>
              {[<LabeledToggleSwitch data-element-id={"voice-input-auto-start-toggle"} enabled={autoStartRecord} setEnabled={setAutoStartRecord} label={LinguiCore.f._({
          id: "4ryaAZ"
        })} />, <LabeledToggleSwitch data-element-id={"voice-input-auto-send-toggle"} enabled={voiceAutoSend} setEnabled={setVoiceAutoSend} label={LinguiCore.f._({
          id: "bE4siw"
        })} />]}
            </div>, showRecord ? <ReactJsxRuntime.Fragment>
                {[ChatUtilitiesApi.speechRecognitionProviders.OPENAI_WHISPER, ChatUtilitiesApi.speechRecognitionProviders.GROQ_WHISPER, ChatUtilitiesApi.speechRecognitionProviders.AZURE_WHISPER].includes(transcribeService) ? <WhisperRecorderDownloadLinkView openAIAPIKey={c} onTextAvailable={onTextAvailable} startRecordOnMount={autoStartRecord} onCancel={onCancel} transcribeService={transcribeService} /> : transcribeService === ChatUtilitiesApi.speechRecognitionProviders.BROWSER ? <VoiceRecordingIconIndicatorView onTextAvailable={onTextAvailable} startRecordOnMount={autoStartRecord} onCancel={onCancel} /> : null}
              </ReactJsxRuntime.Fragment> : null]}
        </div>;
  }
};
export { RecordingApi };
export { useVoiceLanguage2, LinguiCore, MountEffectHookApi, ReactIconsLargeSolidPackApi, LinguiReact, VoiceLanguageSelectView, ChatRuntimeContextApi, ProviderSettingsHookApi, useGroqAPIKey, useWhisperPrompt, useGroqWhisperPrompt, useGroqWhisperModel, useAzureWhisperAPIKey, useAzureWhisperEndpoint, useAzureWhisperPrompt, ChatUtilitiesApi, j, RecordingView, LoadingSpinnerApi, DialogSection1, useAzureWhisperAPIKey2, useAzureWhisperEndpoint2, useAzureWhisperPrompt2, AttachmentContentBuildersApi, A, useGroqAPIKey2, useGroqWhisperModel2, useGroqWhisperPrompt2, P };
