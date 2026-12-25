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
const somethingWentWrongMessage = {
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

import { RedBlock } from "../components/common/RedBlock.jsx";

import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import {
  AudioControlSettingsButton,
  InMessagePlayButton,
  PlayRow,
} from "./SpeechPlayerElements.jsx";
const useSpeechSource = createPersistedState("useSpeechSource");
const useStoredElevenAPIKey = createPersistedState("useElevenAPIKey");
const useStoredOpenAISpeechVoice = createPersistedState("useOpenAISpeechVoice");
const useStoredOpenAISpeechModel = createPersistedState("useOpenAISpeechModel");
const useStoredOpenAISpeechSpeed = createPersistedState("useOpenAISpeechSpeed");
const useStoredElevenStability = createPersistedState("useElevenStability");
const persistedState = createPersistedState("useElevenClarity");
const useStoredElevenVoice = createPersistedState("useElevenVoice");
const useStoredElevenModelID = createPersistedState("useElevenModelID");
function stripMarkdown(text) {
  if (typeof text != "string") return text;
  let replaced = text.replace(/^#+\s(.*)/gm, "$1");
  replaced = replaced.replace(/\*\*(.*)\*\*/g, "$1");
  replaced = replaced.replace(/__(.*)__/g, "$1");
  replaced = replaced.replace(/\*(.*?)\*/g, "$1");
  replaced = replaced.replace(/_(.*?)_/g, "$1");
  replaced = replaced.replace(/~~(.*?)~~/g, "$1");
  replaced = replaced.replace(/^[ \t]*>+(\s>+)*\s?/gm, "");
  replaced = replaced.replace(/^[ \t]*[*\-+]\s+/gm, "");
  replaced = replaced.replace(/^[ \t]*(\d+)\.\s+/gm, "$1 ");
  return replaced.replace(/`(.+?)`/g, "$1");
}

const SpeechPlayer = forwardRef(function (
  { content, onSettingClick, playOnMount, speechSettings, isOrgAdmin },
  forwardedRef,
) {
  const { _ } = useLingui();
  const content2 = useMemo(() => stripMarkdown(content), [content]);
  const [speechSource, setSpeechSource] = useSpeechSource("disabled");
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [elevenAPIKey] = useStoredElevenAPIKey("");
  const [elevenStability] = useStoredElevenStability();
  const [elevenClarity] = persistedState();
  const [elevenVoice] = useStoredElevenVoice();
  const [elevenModelID] = useStoredElevenModelID();
  const [openAISpeechVoice] = useStoredOpenAISpeechVoice();
  const [openAISpeechModel] = useStoredOpenAISpeechModel();
  const [openAISpeechSpeed] = useStoredOpenAISpeechSpeed();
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
    setErrorMessage(refusalMessage);
  };
  const handleClick = async () => {
    setErrorMessage(null);
    if (!chatRuntimeContext.userCanUse("textToSpeech")) {
      setErrorMessage(<FeatureUpgradeNotice name="Text-to-Speech" />);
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
        setErrorMessage(
          _({
            id: "u2ugP9" /* ElevenLabs requires an ElevenLabs API Key. Please enter an ElevenLabs API Key to the app a... */,
          }),
        );
      } else if (onSettingClick) {
        onSettingClick();
      }
    } else {
      setErrorMessage(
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
    <PlayRow>
      {isPlaying ? null : (
        <InMessagePlayButton
          data-element-id="in-message-play-button"
          onClick={handleClick}
          type="submit"
        >
          <PlayIcon className="w-[18px] h-[18px] shrink-0" />
          <span>
            <Trans id="T91vKp" /* Play */ />
          </span>
        </InMessagePlayButton>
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
      {errorMessage ? <RedBlock>{errorMessage}</RedBlock> : null}
      {onSettingClick ? (
        <AudioControlSettingsButton
          data-element-id="audio-control-settings-button"
          onClick={onSettingClick}
        >
          <ScreenReaderText>
            <Trans id="Tz0i8g" /* Settings */ />
          </ScreenReaderText>
          <SettingsGearIcon className="w-5 h-5" />
        </AudioControlSettingsButton>
      ) : null}
    </PlayRow>
  );
});
export {
  useBrowserVoice,
  useBrowserVoiceRate,
  useBrowserVoicePitch,
  speechRequestQueue,
  somethingWentWrongMessage,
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
