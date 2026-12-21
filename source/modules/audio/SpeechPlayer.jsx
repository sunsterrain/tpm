import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { PlayIcon } from "../icons/PlayIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { LocalState_f } from "../LocalState.jsx";
import "../icons/ReactIconsLargeSolidPack.jsx";
import { f as AsyncPriorityQueue_f } from "../state/AsyncPriorityQueue.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "../chat/ChatRuntimeContext.jsx";
import { ChatRuntimeContext_s } from "../chat/ChatRuntimeContext.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ChatStorageSection4 as ChatStorageSection4Import } from "../ChatStorage.jsx";
import { FeatureUpgradeNotice_f } from "../account/FeatureUpgradeNotice.jsx";
import "../providers/ProviderSettingsHook.jsx";
let i = new AsyncPriorityQueue_f({
  concurrency: 1
});
let useSpeechVolume = LocalState_f("useSpeechVolume");
function u() {
  let e,
    [speechVolume, setSpeechVolume] = useSpeechVolume(1);
  return [Number.isFinite(e = Number(speechVolume)) ? Math.min(1, Math.max(0, e)) : 1, setSpeechVolume];
}
const SpeechPlayer_Z = 1;
let useBrowserVoice = LocalState_f("useBrowserVoice");
let useBrowserVoiceRate = LocalState_f("useBrowserVoiceRate");
let useBrowserVoicePitch = LocalState_f("useBrowserVoicePitch");
import { SpeechPlayerPauseButtonView } from "./SpeechPlayerParts/SpeechPlayerPauseButtonView.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
let x = {
  id: "fWsBTs"
};
import "./SpeechPlayerParts/FetchedAudioPlayer.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var ChatStorageSection4 = ChatStorageSection4Import;
let useElevenStability = LocalState_f("useElevenStability");
let useElevenClarity = LocalState_f("useElevenClarity");
let useElevenVoice = LocalState_f("useElevenVoice");
let useElevenAPIKey = LocalState_f("useElevenAPIKey");
let useElevenModelID = LocalState_f("useElevenModelID");
import { ElevenLabsSpeechPlayer } from "./SpeechPlayerParts/ElevenLabsSpeechPlayer.jsx";
let useOpenAISpeechVoice = LocalState_f("useOpenAISpeechVoice");
let useOpenAISpeechModel = LocalState_f("useOpenAISpeechModel");
let useOpenAISpeechSpeed = LocalState_f("useOpenAISpeechSpeed");
import { OpenAISpeechPlayer } from "./SpeechPlayerParts/OpenAISpeechPlayer.jsx";
let useSpeechSource = LocalState_f("useSpeechSource");
let useElevenAPIKey2 = LocalState_f("useElevenAPIKey");
let useOpenAISpeechVoice2 = LocalState_f("useOpenAISpeechVoice");
let useOpenAISpeechModel2 = LocalState_f("useOpenAISpeechModel");
let useOpenAISpeechSpeed2 = LocalState_f("useOpenAISpeechSpeed");
let useElevenStability2 = LocalState_f("useElevenStability");
let $ = LocalState_f("useElevenClarity");
let useElevenVoice2 = LocalState_f("useElevenVoice");
let useElevenModelID2 = LocalState_f("useElevenModelID");
let U = React.forwardRef(function ({
  content,
  onSettingClick,
  playOnMount,
  speechSettings,
  isOrgAdmin
}, u) {
  let {
      _: d
    } = useLingui(),
    c = React.useMemo(() => (e => {
      if ("string" != typeof e) return e;
      let t = e.replace(/^#+\s(.*)/gm, "$1");
      return (t = (t = (t = (t = (t = (t = (t = (t = t.replace(/\*\*(.*)\*\*/g, "$1")).replace(/__(.*)__/g, "$1")).replace(/\*(.*?)\*/g, "$1")).replace(/_(.*?)_/g, "$1")).replace(/~~(.*?)~~/g, "$1")).replace(/^[ \t]*>+(\s>+)*\s?/gm, "")).replace(/^[ \t]*[*\-+]\s+/gm, "")).replace(/^[ \t]*(\d+)\.\s+/gm, "$1 ")).replace(/`(.+?)`/g, "$1");
    })(content), [content]),
    [speechSource, setSpeechSource] = useSpeechSource("disabled"),
    [x, w] = React.useState(false),
    [g, v] = React.useState(null),
    [elevenAPIKey2] = useElevenAPIKey2(""),
    [elevenStability2] = useElevenStability2(),
    [k] = $(),
    [elevenVoice2] = useElevenVoice2(),
    [elevenModelID2] = useElevenModelID2(),
    [openAISpeechVoice2] = useOpenAISpeechVoice2(),
    [openAISpeechModel2] = useOpenAISpeechModel2(),
    [openAISpeechSpeed2] = useOpenAISpeechSpeed2(),
    T = ChatRuntimeContext_s(),
    U = speechSettings?.speechSource ?? speechSource;
  MountEffectHook(() => {
    playOnMount && !x && K(), "browser" === U && window.speechSynthesis && window.speechSynthesis.getVoices();
  }), React.useEffect(() => {
    w(false);
  }, [U, openAISpeechVoice2, openAISpeechModel2, openAISpeechSpeed2, elevenVoice2, elevenStability2, k, elevenModelID2, speechSettings]);
  let D = e => {
      w(false), v(e);
    },
    K = async () => {
      if (v(null), !T.userCanUse("textToSpeech")) return void v(<FeatureUpgradeNotice_f name={"Text-to-Speech"} />);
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
  return React.useImperativeHandle(u, () => ({
    play: K
  })), <div className={"flex items-center justify-start gap-2 flex-wrap w-full group"}>
          {[x ? null : <button data-element-id={"in-message-play-button"} onClick={K} type={"submit"} className={"dark:border-slate-600 dark:text-white dark:hover:bg-white/5 dark:active:bg-white/10 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-4 focus-visible:outline-slate-500 text-slate-900 tts-play-button ps-2.5 pe-3.5 h-9 rounded-lg border border-slate-400 text-center text-sm font-semibold leading-5 flex items-center justify-center gap-x-1.5 transition-all"}>
                {[<PlayIcon className={"w-[18px] h-[18px] shrink-0"} />, <span>{<Trans id={"T91vKp"} />}</span>]}
              </button>, "browser" === U ? x ? <SpeechPlayerPauseButtonView content={c} onStopped={() => {
      w(false);
    }} playOnMount={true} speechSettings={speechSettings} /> : null : "openai-text-to-speech" === U ? x ? <OpenAISpeechPlayer content={c} onStopped={() => {
      w(false);
    }} onRefused={D} speechSettings={speechSettings} useOrgEndpoint={isOrgAdmin} /> : null : x ? <ElevenLabsSpeechPlayer content={c} onCancelled={() => {
      w(false);
    }} onRefused={D} speechSettings={speechSettings} useOrgEndpoint={isOrgAdmin} /> : null, g ? <div className={"text-red-500"}>{g}</div> : null, onSettingClick ? <button data-element-id={"audio-control-settings-button"} onClick={onSettingClick} className={"dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-4 focus-visible:outline-slate-500 text-slate-900 w-9 h-9 rounded-lg inline-flex group-hover:inline-flex items-center justify-center sm:hidden"}>
                {[<span className={"sr-only"}>{<Trans id={"Tz0i8g"} />}</span>, <SettingsGearIcon className={"w-5 h-5"} />]}
              </button> : null]}
        </div>;
});
export { useBrowserVoice, useBrowserVoiceRate, useBrowserVoicePitch, u, i, x, LoadingSpinnerApi, useElevenStability, useElevenClarity, useElevenVoice, useElevenModelID, ChatStorageSection4, useElevenAPIKey, ChatRuntimeContextApi, ChatUtilitiesApi, useOpenAISpeechVoice, useOpenAISpeechModel, useOpenAISpeechSpeed };
export { u as U, SpeechPlayer_Z };
export { U as f };
