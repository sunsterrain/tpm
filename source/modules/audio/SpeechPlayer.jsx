import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { PlayIcon } from "../icons/PlayIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { LocalState } from "../LocalState.jsx";
import "../icons/ReactIconsLargeSolidPack.jsx";
import { AsyncPriorityQueue } from "../state/AsyncPriorityQueue.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { ChatRuntimeContextApi as ChatRuntimeContextApiImport } from "../chat/ChatRuntimeContext.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { ChatStorageSection4 as ChatStorageSection4Import } from "../ChatStorage.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import "../providers/ProviderSettingsHook.jsx";
let speechRequestQueue = new AsyncPriorityQueue({
  concurrency: 1,
});
let useSpeechVolume = LocalState("useSpeechVolume");
function useClampedSpeechVolume() {
  let NumberResult,
    [speechVolume, setSpeechVolume] = useSpeechVolume(1);
  return [
    Number.isFinite((NumberResult = Number(speechVolume)))
      ? Math.min(1, Math.max(0, NumberResult))
      : 1,
    setSpeechVolume,
  ];
}
const DEFAULT_SPEECH_VOLUME = 1;
let useBrowserVoice = LocalState("useBrowserVoice");
let useBrowserVoiceRate = LocalState("useBrowserVoiceRate");
let useBrowserVoicePitch = LocalState("useBrowserVoicePitch");
import { SpeechPlayerPauseButtonView } from "./SpeechPlayerParts/SpeechPlayerPauseButtonView.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatRuntimeContextApi = ChatRuntimeContextApiImport;
let messageFWsBTs = {
  id: "fWsBTs",
};
import "./SpeechPlayerParts/FetchedAudioPlayer.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var ChatStorageSection4 = ChatStorageSection4Import;
let useElevenStability = LocalState("useElevenStability");
let useElevenClarity = LocalState("useElevenClarity");
let useElevenVoice = LocalState("useElevenVoice");
let useElevenAPIKey = LocalState("useElevenAPIKey");
let useElevenModelID = LocalState("useElevenModelID");
import { ElevenLabsSpeechPlayer } from "./SpeechPlayerParts/ElevenLabsSpeechPlayer.jsx";
let useOpenAISpeechVoice = LocalState("useOpenAISpeechVoice");
let useOpenAISpeechModel = LocalState("useOpenAISpeechModel");
let useOpenAISpeechSpeed = LocalState("useOpenAISpeechSpeed");
import { OpenAISpeechPlayer } from "./SpeechPlayerParts/OpenAISpeechPlayer.jsx";
import { InMessagePlayButton } from "../components/buttons/InMessagePlayButton.jsx";
import { AudioControlSettingsButton } from "../components/buttons/AudioControlSettingsButton.jsx";
import { ScreenReaderOnly } from "../components/text/Text.jsx";
let useSpeechSource = LocalState("useSpeechSource");
let useElevenAPIKey2 = LocalState("useElevenAPIKey");
let useOpenAISpeechVoice2 = LocalState("useOpenAISpeechVoice");
let useOpenAISpeechModel2 = LocalState("useOpenAISpeechModel");
let useOpenAISpeechSpeed2 = LocalState("useOpenAISpeechSpeed");
let useElevenStability2 = LocalState("useElevenStability");
let callback = LocalState("useElevenClarity");
let useElevenVoice2 = LocalState("useElevenVoice");
let useElevenModelID2 = LocalState("useElevenModelID");
let SpeechPlayer = React.forwardRef(function (
  { content, onSettingClick, playOnMount, speechSettings, isOrgAdmin },
  value,
) {
  let { _: _ } = useLingui(),
    content2 = React.useMemo(
      () =>
        ((text) => {
          if ("string" != typeof text) return text;
          let replaced = text.replace(/^#+\s(.*)/gm, "$1");
          return (replaced = (replaced = (replaced = (replaced = (replaced =
            (replaced = (replaced = (replaced = replaced.replace(
              /\*\*(.*)\*\*/g,
              "$1",
            )).replace(/__(.*)__/g, "$1")).replace(/\*(.*?)\*/g, "$1")).replace(
              /_(.*?)_/g,
              "$1",
            )).replace(/~~(.*?)~~/g, "$1")).replace(
            /^[ \t]*>+(\s>+)*\s?/gm,
            "",
          )).replace(/^[ \t]*[*\-+]\s+/gm, "")).replace(
            /^[ \t]*(\d+)\.\s+/gm,
            "$1 ",
          )).replace(/`(.+?)`/g, "$1");
        })(content),
      [content],
    ),
    [speechSource, setSpeechSource] = useSpeechSource("disabled"),
    [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(null),
    [elevenAPIKey2] = useElevenAPIKey2(""),
    [elevenStability2] = useElevenStability2(),
    [value2] = callback(),
    [elevenVoice2] = useElevenVoice2(),
    [elevenModelID2] = useElevenModelID2(),
    [openAISpeechVoice2] = useOpenAISpeechVoice2(),
    [openAISpeechModel2] = useOpenAISpeechModel2(),
    [openAISpeechSpeed2] = useOpenAISpeechSpeed2(),
    chatRuntimeContext = useChatRuntimeContext(),
    speechSource2 = speechSettings?.speechSource ?? speechSource;
  MountEffectHook(() => {
    playOnMount && !flag && handleClick();
    "browser" === speechSource2 &&
      window.speechSynthesis &&
      window.speechSynthesis.getVoices();
  });
  React.useEffect(() => {
    setFlag(false);
  }, [
    speechSource2,
    openAISpeechVoice2,
    openAISpeechModel2,
    openAISpeechSpeed2,
    elevenVoice2,
    elevenStability2,
    value2,
    elevenModelID2,
    speechSettings,
  ]);
  let handleRefused = (state2) => {
      setFlag(false);
      setState(state2);
    },
    handleClick = async () => {
      setState(null);
      if (!chatRuntimeContext.userCanUse("textToSpeech"))
        return void setState(<FeatureUpgradeNotice name="Text-to-Speech" />);
      if (!speechSource2 || "disabled" === speechSource2) {
        onSettingClick && onSettingClick();
        return;
      }
      "browser" !== speechSource2 || window.speechSynthesis
        ? "elevenlabs" !== speechSource2 ||
          elevenAPIKey2 ||
          chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey ||
          isOrgAdmin
          ? setFlag(true)
          : speechSettings
            ? setState(
                _({
                  id: "u2ugP9",
                }),
              )
            : onSettingClick && onSettingClick()
        : setState(
            _({
              id: "Wzyks2",
            }),
          );
    };
  React.useImperativeHandle(value, () => ({
    play: handleClick,
  }));
  return (
    <div className="flex items-center justify-start gap-2 flex-wrap w-full group">
      {flag ? null : (
        <InMessagePlayButton onClick={handleClick} type="submit">
          <PlayIcon className="w-[18px] h-[18px] shrink-0" />
          <span>
            <Trans id="T91vKp" />
          </span>
        </InMessagePlayButton>
      )}
      {"browser" === speechSource2 ? (
        flag ? (
          <SpeechPlayerPauseButtonView
            content={content2}
            onStopped={() => {
              setFlag(false);
            }}
            playOnMount={true}
            speechSettings={speechSettings}
          />
        ) : null
      ) : "openai-text-to-speech" === speechSource2 ? (
        flag ? (
          <OpenAISpeechPlayer
            content={content2}
            onStopped={() => {
              setFlag(false);
            }}
            onRefused={handleRefused}
            speechSettings={speechSettings}
            useOrgEndpoint={isOrgAdmin}
          />
        ) : null
      ) : flag ? (
        <ElevenLabsSpeechPlayer
          content={content2}
          onCancelled={() => {
            setFlag(false);
          }}
          onRefused={handleRefused}
          speechSettings={speechSettings}
          useOrgEndpoint={isOrgAdmin}
        />
      ) : null}
      {state ? <div className="text-red-500">{state}</div> : null}
      {onSettingClick ? (
        <AudioControlSettingsButton onClick={onSettingClick}>
          <ScreenReaderOnly>
            <Trans id="Tz0i8g" />
          </ScreenReaderOnly>
          <SettingsGearIcon className="w-5 h-5" />
        </AudioControlSettingsButton>
      ) : null}
    </div>
  );
});
export {
  useBrowserVoice,
  useBrowserVoiceRate,
  useBrowserVoicePitch,
  useClampedSpeechVolume as u,
  speechRequestQueue,
  messageFWsBTs,
  LoadingSpinnerApi,
  useElevenStability,
  useElevenClarity,
  useElevenVoice,
  useElevenModelID,
  ChatStorageSection4,
  useElevenAPIKey,
  ChatRuntimeContextApi,
  ChatUtilitiesApi,
  useOpenAISpeechVoice,
  useOpenAISpeechModel,
  useOpenAISpeechSpeed,
};
export { useClampedSpeechVolume, DEFAULT_SPEECH_VOLUME };
export { SpeechPlayer };
