import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { PlayIcon } from "../icons/PlayIcon.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import { createPersistedState } from "../LocalState.jsx";
import "../icons/ReactIconsLargeSolidPack.jsx";
import PQueue from "p-queue";
import "../icons/LoadingSpinner.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import "../ChatUtilities.jsx";
import "../ChatStorage.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import "../providers/ProviderSettingsHook.jsx";
const speechRequestQueue = new PQueue({
  concurrency: 1,
});
const useSpeechVolume = createPersistedState("useSpeechVolume");
function useClampedSpeechVolume() {
  const [speechVolume, setSpeechVolume] = useSpeechVolume(1);
  const NumberResult = Number(speechVolume);
  return [
    Number.isFinite(NumberResult) ? Math.min(1, Math.max(0, NumberResult)) : 1,
    setSpeechVolume,
  ];
}
const DEFAULT_SPEECH_VOLUME = 1;
const useBrowserVoice = createPersistedState("useBrowserVoice");
const useBrowserVoiceRate = createPersistedState("useBrowserVoiceRate");
const useBrowserVoicePitch = createPersistedState("useBrowserVoicePitch");
import { SpeechPlayerPauseButton } from "./SpeechPlayerParts/SpeechPlayerPauseButton.jsx";
const messageFWsBTs = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
import "./SpeechPlayerParts/FetchedAudioPlayer.jsx";
const useElevenStability = createPersistedState("useElevenStability");
const useElevenClarity = createPersistedState("useElevenClarity");
const useElevenVoice = createPersistedState("useElevenVoice");
const useElevenAPIKey = createPersistedState("useElevenAPIKey");
const useElevenModelID = createPersistedState("useElevenModelID");
import { ElevenLabsSpeechPlayer } from "./SpeechPlayerParts/ElevenLabsSpeechPlayer.jsx";
const useOpenAISpeechVoice = createPersistedState("useOpenAISpeechVoice");
const useOpenAISpeechModel = createPersistedState("useOpenAISpeechModel");
const useOpenAISpeechSpeed = createPersistedState("useOpenAISpeechSpeed");
import { OpenAISpeechPlayer } from "./SpeechPlayerParts/OpenAISpeechPlayer.jsx";
import { Row } from "../components/ui/Row.jsx";
import { RedBlock } from "../components/common/RedBlock.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
const useSpeechSource = createPersistedState("useSpeechSource");
const useElevenAPIKey2 = createPersistedState("useElevenAPIKey");
const useOpenAISpeechVoice2 = createPersistedState("useOpenAISpeechVoice");
const useOpenAISpeechModel2 = createPersistedState("useOpenAISpeechModel");
const useOpenAISpeechSpeed2 = createPersistedState("useOpenAISpeechSpeed");
const useElevenStability2 = createPersistedState("useElevenStability");
const persistedState = createPersistedState("useElevenClarity");
const useElevenVoice2 = createPersistedState("useElevenVoice");
const useElevenModelID2 = createPersistedState("useElevenModelID");
const SpeechPlayer = forwardRef(function (
  { content, onSettingClick, playOnMount, speechSettings, isOrgAdmin },
  forwardedRef,
) {
  const { _ } = useLingui();
  const content2 = useMemo(
    () =>
      ((text) => {
        if (typeof text != "string") return text;
        let replaced = text.replace(/^#+\s(.*)/gm, "$1");
        replaced = (replaced = (replaced = (replaced = (replaced = (replaced =
          (replaced = (replaced = replaced.replace(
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
        );
        return replaced.replace(/`(.+?)`/g, "$1");
      })(content),
    [content],
  );
  const [speechSource, setSpeechSource] = useSpeechSource("disabled");
  const [isPlaying, setIsPlaying] = useState(false);
  const [state, setState] = useState(null);
  const [elevenAPIKey] = useElevenAPIKey2("");
  const [elevenStability] = useElevenStability2();
  const [elevenClarity] = persistedState();
  const [elevenVoice] = useElevenVoice2();
  const [elevenModelID] = useElevenModelID2();
  const [openAISpeechVoice] = useOpenAISpeechVoice2();
  const [openAISpeechModel] = useOpenAISpeechModel2();
  const [openAISpeechSpeed] = useOpenAISpeechSpeed2();
  const chatRuntimeContext = useChatRuntimeContext();
  const speechSource2 = speechSettings?.speechSource ?? speechSource;
  useMountEffect(() => {
    if (playOnMount && !isPlaying) {
      handleClick();
    }
    if (speechSource2 === "browser" && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  });
  useEffect(() => {
    setIsPlaying(false);
  }, [
    speechSource2,
    openAISpeechVoice,
    openAISpeechModel,
    openAISpeechSpeed,
    elevenVoice,
    elevenStability,
    elevenClarity,
    elevenModelID,
    speechSettings,
  ]);
  const handleRefused = (refusalMessage) => {
    setIsPlaying(false);
    setState(refusalMessage);
  };
  const handleClick = async () => {
    setState(null);
    if (!chatRuntimeContext.userCanUse("textToSpeech")) {
      setState(<FeatureUpgradeNotice name="Text-to-Speech" />);
      return;
    }
    if (!speechSource2 || speechSource2 === "disabled") {
      if (onSettingClick) {
        onSettingClick();
      }
      return;
    }
    if (speechSource2 !== "browser" || window.speechSynthesis) {
      if (
        speechSource2 !== "elevenlabs" ||
        elevenAPIKey ||
        chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey ||
        isOrgAdmin
      ) {
        setIsPlaying(true);
      } else if (speechSettings) {
        setState(
          _({
            id: "u2ugP9" /* ElevenLabs requires an ElevenLabs API Key. Please enter an ElevenLabs API Key to the app a... */,
          }),
        );
      } else if (onSettingClick) {
        onSettingClick();
      }
    } else {
      setState(
        _({
          id: "Wzyks2" /* Your browser does not support speech synthesis. */,
        }),
      );
    }
  };
  useImperativeHandle(forwardedRef, () => ({
    play: handleClick,
  }));
  return (
    <Row justify="start" gap="2" wrapItems fullWidth group>
      {isPlaying ? null : (
        <Button
          data-element-id="in-message-play-button"
          onClick={handleClick}
          type="submit"
          layout="rowCenter"
          tone="strong"
          line="slateDeep"
          slateOutline
          rounded="lg"
          weight="semibold"
          transition="all"
          scale="sm"
          align="center"
          border
          gapX="1.5"
          ps="2.5"
          h="9"
          leading="5"
          className="dark:hover:bg-white/5 dark:active:bg-white/10 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-4 tts-play-button pe-3.5"
        >
          <PlayIcon className="w-[18px] h-[18px] shrink-0" />
          <span>
            <Trans id="T91vKp" /* Play */ />
          </span>
        </Button>
      )}
      {speechSource2 === "browser" ? (
        isPlaying ? (
          <SpeechPlayerPauseButton
            content={content2}
            onStopped={() => {
              setIsPlaying(false);
            }}
            playOnMount={true}
            speechSettings={speechSettings}
          />
        ) : null
      ) : speechSource2 === "openai-text-to-speech" ? (
        isPlaying ? (
          <OpenAISpeechPlayer
            content={content2}
            onStopped={() => {
              setIsPlaying(false);
            }}
            onRefused={handleRefused}
            speechSettings={speechSettings}
            useOrgEndpoint={isOrgAdmin}
          />
        ) : null
      ) : isPlaying ? (
        <ElevenLabsSpeechPlayer
          content={content2}
          onCancelled={() => {
            setIsPlaying(false);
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
            <Trans id="Tz0i8g" /* Settings */ />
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
