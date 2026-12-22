import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { PlayIcon } from "../icons/PlayIcon.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { createPersistedState } from "../LocalState.jsx";
import "../icons/ReactIconsLargeSolidPack.jsx";
import PQueue from "p-queue";
import "../icons/LoadingSpinner.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import "../ChatUtilities.jsx";
import "../ChatStorage.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import "../providers/ProviderSettingsHook.jsx";
let speechRequestQueue = new PQueue({
  concurrency: 1,
});
let useSpeechVolume = createPersistedState("useSpeechVolume");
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
let useBrowserVoice = createPersistedState("useBrowserVoice");
let useBrowserVoiceRate = createPersistedState("useBrowserVoiceRate");
let useBrowserVoicePitch = createPersistedState("useBrowserVoicePitch");
import { SpeechPlayerPauseButtonView } from "./SpeechPlayerParts/SpeechPlayerPauseButtonView.jsx";
let messageFWsBTs = {
  id: "fWsBTs",
};
import "./SpeechPlayerParts/FetchedAudioPlayer.jsx";
let useElevenStability = createPersistedState("useElevenStability");
let useElevenClarity = createPersistedState("useElevenClarity");
let useElevenVoice = createPersistedState("useElevenVoice");
let useElevenAPIKey = createPersistedState("useElevenAPIKey");
let useElevenModelID = createPersistedState("useElevenModelID");
import { ElevenLabsSpeechPlayer } from "./SpeechPlayerParts/ElevenLabsSpeechPlayer.jsx";
let useOpenAISpeechVoice = createPersistedState("useOpenAISpeechVoice");
let useOpenAISpeechModel = createPersistedState("useOpenAISpeechModel");
let useOpenAISpeechSpeed = createPersistedState("useOpenAISpeechSpeed");
import { OpenAISpeechPlayer } from "./SpeechPlayerParts/OpenAISpeechPlayer.jsx";
import { Row } from "../components/ui/Row.jsx";
import { RedBlock } from "../components/common/RedBlock.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
let useSpeechSource = createPersistedState("useSpeechSource");
let useElevenAPIKey2 = createPersistedState("useElevenAPIKey");
let useOpenAISpeechVoice2 = createPersistedState("useOpenAISpeechVoice");
let useOpenAISpeechModel2 = createPersistedState("useOpenAISpeechModel");
let useOpenAISpeechSpeed2 = createPersistedState("useOpenAISpeechSpeed");
let useElevenStability2 = createPersistedState("useElevenStability");
let callback = createPersistedState("useElevenClarity");
let useElevenVoice2 = createPersistedState("useElevenVoice");
let useElevenModelID2 = createPersistedState("useElevenModelID");
let SpeechPlayer = React.forwardRef(function (
  { content, onSettingClick, playOnMount, speechSettings, isOrgAdmin },
  value,
) {
  let { _: _ } = useLingui(),
    content2 = React.useMemo(
      () =>
        ((text) => {
          if (typeof text != "string") return text;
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
  useMountEffect(() => {
    playOnMount && !flag && handleClick();
    speechSource2 === "browser" &&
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
      if (!speechSource2 || speechSource2 === "disabled") {
        onSettingClick && onSettingClick();
        return;
      }
      speechSource2 !== "browser" || window.speechSynthesis
        ? speechSource2 !== "elevenlabs" ||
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
    <Row justify="start" gap="2" wrapItems fullWidth group>
      {flag ? null : (
        <button
          data-element-id="in-message-play-button"
          onClick={handleClick}
          type="submit"
          className="dark:border-slate-600 dark:text-white dark:hover:bg-white/5 dark:active:bg-white/10 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-4 focus-visible:outline-slate-500 text-slate-900 tts-play-button ps-2.5 pe-3.5 h-9 rounded-lg border border-slate-400 text-center text-sm font-semibold leading-5 flex items-center justify-center gap-x-1.5 transition-all"
        >
          <PlayIcon className="w-[18px] h-[18px] shrink-0" />
          <span>
            <Trans id="T91vKp" />
          </span>
        </button>
      )}
      {speechSource2 === "browser" ? (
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
      ) : speechSource2 === "openai-text-to-speech" ? (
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
      {state ? <RedBlock>{state}</RedBlock> : null}
      {onSettingClick ? (
        <Button
          data-element-id="audio-control-settings-button"
          onClick={onSettingClick}
          variant="menu"
          slateOutline
          rounded="lg"
          layout="inlineCenter"
          box="9"
          className="focus-visible:outline-offset-4 group-hover:inline-flex sm:hidden"
        >
          <ScreenReaderText>
            <Trans id="Tz0i8g" />
          </ScreenReaderText>
          <SettingsGearIcon className="w-5 h-5" />
        </Button>
      ) : null}
    </Row>
  );
});
export {
  useBrowserVoice,
  useBrowserVoiceRate,
  useBrowserVoicePitch,
  useClampedSpeechVolume as u,
  speechRequestQueue,
  messageFWsBTs,
  useElevenStability,
  useElevenClarity,
  useElevenVoice,
  useElevenModelID,
  useElevenAPIKey,
  useOpenAISpeechVoice,
  useOpenAISpeechModel,
  useOpenAISpeechSpeed,
};
export { useClampedSpeechVolume, DEFAULT_SPEECH_VOLUME };
export { SpeechPlayer };
