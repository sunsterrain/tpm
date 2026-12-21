import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { PlayIcon } from "../icons/PlayIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { ReactIconsLargeSolidPackApi as ReactIconsLargeSolidPackApiImport } from "../icons/ReactIconsLargeSolidPack.jsx";
import { AsyncPriorityQueueApi as AsyncPriorityQueueApiImport } from "../state/AsyncPriorityQueue.jsx";
import { MountEffectHookApi as MountEffectHookApiImport } from "../ui/MountEffectHook.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "../chat/ChatRuntimeContext.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ChatStorageSection4 as ChatStorageSection4Import } from "../ChatStorage.jsx";
import { FeatureUpgradeNoticeApi as FeatureUpgradeNoticeApiImport } from "../account/FeatureUpgradeNotice.jsx";
import { SettingsGearIconApi as SettingsGearIconApiImport } from "../icons/SettingsGearIcon.jsx";
import { PlayIconApi as PlayIconApiImport } from "../icons/PlayIcon.jsx";
import { ProviderSettingsHookApi as ProviderSettingsHookApiImport } from "../providers/ProviderSettingsHook.jsx";
let SpeechPlayerSection1;
let SpeechPlayerApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var React = ReactImport;
var LocalStateApi = LocalStateApiImport;
var ReactIconsLargeSolidPackApi = ReactIconsLargeSolidPackApiImport;
let i = new AsyncPriorityQueueApiImport.f({
  concurrency: 1
});
var MountEffectHookApi = MountEffectHookApiImport;
let useSpeechVolume = (0, LocalStateApi.f)("useSpeechVolume");
function u() {
  let e,
    [speechVolume, setSpeechVolume] = useSpeechVolume(1);
  return [Number.isFinite(e = Number(speechVolume)) ? Math.min(1, Math.max(0, e)) : 1, setSpeechVolume];
}
SpeechPlayerSection1 = {
  Z: 1,
  U: u
};
let useBrowserVoice = (0, LocalStateApi.f)("useBrowserVoice");
let useBrowserVoiceRate = (0, LocalStateApi.f)("useBrowserVoiceRate");
let useBrowserVoicePitch = (0, LocalStateApi.f)("useBrowserVoicePitch");
import { SpeechPlayerPauseButtonView } from "./SpeechPlayerParts/SpeechPlayerPauseButtonView.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
let x = {
  id: "fWsBTs"
};
import { OpenAISpeechPlayer } from "./SpeechPlayerParts/OpenAISpeechPlayer.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var ChatStorageSection4 = ChatStorageSection4Import;
let useElevenStability = (0, LocalStateApi.f)("useElevenStability");
let useElevenClarity = (0, LocalStateApi.f)("useElevenClarity");
let useElevenVoice = (0, LocalStateApi.f)("useElevenVoice");
let useElevenAPIKey = (0, LocalStateApi.f)("useElevenAPIKey");
let useElevenModelID = (0, LocalStateApi.f)("useElevenModelID");
import { ElevenLabsSpeechPlayer } from "./SpeechPlayerParts/ElevenLabsSpeechPlayer.jsx";
var FeatureUpgradeNoticeApi = FeatureUpgradeNoticeApiImport;
var SettingsGearIconApi = SettingsGearIconApiImport;
var PlayIconApi = PlayIconApiImport;
var ProviderSettingsHookApi = ProviderSettingsHookApiImport;
let useOpenAISpeechVoice = (0, LocalStateApi.f)("useOpenAISpeechVoice");
let useOpenAISpeechModel = (0, LocalStateApi.f)("useOpenAISpeechModel");
let useOpenAISpeechSpeed = (0, LocalStateApi.f)("useOpenAISpeechSpeed");
import { OpenAISpeechPlayer2 } from "./SpeechPlayerParts/OpenAISpeechPlayer2.jsx";
let useSpeechSource = (0, LocalStateApi.f)("useSpeechSource");
let useElevenAPIKey2 = (0, LocalStateApi.f)("useElevenAPIKey");
let useOpenAISpeechVoice2 = (0, LocalStateApi.f)("useOpenAISpeechVoice");
let useOpenAISpeechModel2 = (0, LocalStateApi.f)("useOpenAISpeechModel");
let useOpenAISpeechSpeed2 = (0, LocalStateApi.f)("useOpenAISpeechSpeed");
let useElevenStability2 = (0, LocalStateApi.f)("useElevenStability");
let $ = (0, LocalStateApi.f)("useElevenClarity");
let useElevenVoice2 = (0, LocalStateApi.f)("useElevenVoice");
let useElevenModelID2 = (0, LocalStateApi.f)("useElevenModelID");
let U = (0, React.forwardRef)(function ({
  content,
  onSettingClick,
  playOnMount,
  speechSettings,
  isOrgAdmin
}, u) {
  let {
      _: d
    } = (0, LinguiReact.z)(),
    c = (0, React.useMemo)(() => (e => {
      if ("string" != typeof e) return e;
      let t = e.replace(/^#+\s(.*)/gm, "$1");
      return (t = (t = (t = (t = (t = (t = (t = (t = t.replace(/\*\*(.*)\*\*/g, "$1")).replace(/__(.*)__/g, "$1")).replace(/\*(.*?)\*/g, "$1")).replace(/_(.*?)_/g, "$1")).replace(/~~(.*?)~~/g, "$1")).replace(/^[ \t]*>+(\s>+)*\s?/gm, "")).replace(/^[ \t]*[*\-+]\s+/gm, "")).replace(/^[ \t]*(\d+)\.\s+/gm, "$1 ")).replace(/`(.+?)`/g, "$1");
    })(content), [content]),
    [speechSource, setSpeechSource] = useSpeechSource("disabled"),
    [x, w] = (0, React.useState)(false),
    [g, v] = (0, React.useState)(null),
    [elevenAPIKey2] = useElevenAPIKey2(""),
    [elevenStability2] = useElevenStability2(),
    [k] = $(),
    [elevenVoice2] = useElevenVoice2(),
    [elevenModelID2] = useElevenModelID2(),
    [openAISpeechVoice2] = useOpenAISpeechVoice2(),
    [openAISpeechModel2] = useOpenAISpeechModel2(),
    [openAISpeechSpeed2] = useOpenAISpeechSpeed2(),
    T = (0, ChatRuntimeContextApi.s)(),
    U = speechSettings?.speechSource ?? speechSource;
  (0, MountEffectHook)(() => {
    playOnMount && !x && K(), "browser" === U && window.speechSynthesis && window.speechSynthesis.getVoices();
  }), (0, React.useEffect)(() => {
    w(false);
  }, [U, openAISpeechVoice2, openAISpeechModel2, openAISpeechSpeed2, elevenVoice2, elevenStability2, k, elevenModelID2, speechSettings]);
  let D = e => {
      w(false), v(e);
    },
    K = async () => {
      if (v(null), !T.userCanUse("textToSpeech")) return void v(<FeatureUpgradeNoticeApi.f name={"Text-to-Speech"} />);
      if (!U || "disabled" === U) {
        onSettingClick && onSettingClick();
        return;
      }
      "browser" !== U || window.speechSynthesis ? "elevenlabs" !== U || elevenAPIKey2 || T.serverHostConfig?.hasElevenLabsAPIKey || isOrgAdmin ? w(true) : speechSettings ? v(d({
        id: "u2ugP9"
      })) : onSettingClick && onSettingClick() : v(d({
        id: "Wzyks2"
      }));
    };
  return (0, React.useImperativeHandle)(u, () => ({
    play: K
  })), <div className={"flex items-center justify-start gap-2 flex-wrap w-full group"}>
          {[x ? null : <button data-element-id={"in-message-play-button"} onClick={K} type={"submit"} className={"dark:border-slate-600 dark:text-white dark:hover:bg-white/5 dark:active:bg-white/10 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-4 focus-visible:outline-slate-500 text-slate-900 tts-play-button ps-2.5 pe-3.5 h-9 rounded-lg border border-slate-400 text-center text-sm font-semibold leading-5 flex items-center justify-center gap-x-1.5 transition-all"}>
                {[<PlayIcon className={"w-[18px] h-[18px] shrink-0"} />, <span>{<LinguiReact.O id={"T91vKp"} />}</span>]}
              </button>, "browser" === U ? x ? <SpeechPlayerPauseButtonView content={c} onStopped={() => {
      w(false);
    }} playOnMount={true} speechSettings={speechSettings} /> : null : "openai-text-to-speech" === U ? x ? <OpenAISpeechPlayer2 content={c} onStopped={() => {
      w(false);
    }} onRefused={D} speechSettings={speechSettings} useOrgEndpoint={isOrgAdmin} /> : null : x ? <ElevenLabsSpeechPlayer content={c} onCancelled={() => {
      w(false);
    }} onRefused={D} speechSettings={speechSettings} useOrgEndpoint={isOrgAdmin} /> : null, g ? <div className={"text-red-500"}>{g}</div> : null, onSettingClick ? <button data-element-id={"audio-control-settings-button"} onClick={onSettingClick} className={"dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-4 focus-visible:outline-slate-500 text-slate-900 w-9 h-9 rounded-lg inline-flex group-hover:inline-flex items-center justify-center sm:hidden"}>
                {[<span className={"sr-only"}>{<LinguiReact.O id={"Tz0i8g"} />}</span>, <SettingsGearIcon className={"w-5 h-5"} />]}
              </button> : null]}
        </div>;
});
SpeechPlayerApi = {
  f: U
};
export { SpeechPlayerApi, SpeechPlayerSection1 };
export { useBrowserVoice, useBrowserVoiceRate, useBrowserVoicePitch, u, MountEffectHookApi, ReactIconsLargeSolidPackApi, LinguiReact, i, x, LoadingSpinnerApi, useElevenStability, useElevenClarity, useElevenVoice, useElevenModelID, ChatStorageSection4, useElevenAPIKey, ChatRuntimeContextApi, ChatUtilitiesApi, useOpenAISpeechVoice, useOpenAISpeechModel, useOpenAISpeechSpeed, ProviderSettingsHookApi };
