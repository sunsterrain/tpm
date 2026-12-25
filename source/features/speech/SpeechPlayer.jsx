import { Text } from "../../shared/ui/Text.jsx";
import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.jsx";
import { PlayIcon } from "../../shared/icons/PlayIcon.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { useLingui, Trans } from "@lingui/react";
import { forwardRef, useEffect, useImperativeHandle, useMemo, useState } from "react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { SpeechPlayerControls } from "./SpeechPlayerControls.jsx";
import { ElevenLabsSpeechPlayer } from "./ElevenLabsSpeechPlayer.jsx";
import { OpenAISpeechPlayer } from "./OpenAISpeechPlayer.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import {
  AudioControlSettingsButton,
  InMessagePlayButton,
  PlayRow,
} from "./SpeechPlayerElements.jsx";
import {
  useElevenStability,
  useElevenClarity,
  useElevenVoice,
  useElevenAPIKey,
  useElevenModelID,
  useOpenAISpeechVoice,
  useOpenAISpeechModel,
  useOpenAISpeechSpeed,
  useSpeechSource,
} from "./speechPreferences.js";

export const DEFAULT_SPEECH_VOLUME = 1;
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

function SpeechSourcePlayer({
  activeSpeechSource,
  isPlaying,
  spokenText,
  setIsPlaying,
  speechSettings,
  handleRefused,
  isOrgAdmin,
}) {
  if (activeSpeechSource === "browser")
    return isPlaying ? (
      <SpeechPlayerControls
        content={spokenText}
        onStopped={() => {
          setIsPlaying(false);
        }}
        playOnMount={true}
        speechSettings={speechSettings}
      />
    ) : null;
  if (activeSpeechSource === "openai-text-to-speech")
    return isPlaying ? (
      <OpenAISpeechPlayer
        content={spokenText}
        onStopped={() => {
          setIsPlaying(false);
        }}
        onRefused={handleRefused}
        speechSettings={speechSettings}
        useOrgEndpoint={isOrgAdmin}
      />
    ) : null;
  if (isPlaying)
    return (
      <ElevenLabsSpeechPlayer
        content={spokenText}
        onCancelled={() => {
          setIsPlaying(false);
        }}
        onRefused={handleRefused}
        speechSettings={speechSettings}
        useOrgEndpoint={isOrgAdmin}
      />
    );
  return null;
}

export const SpeechPlayer = forwardRef(function (
  { content, onSettingClick, playOnMount, speechSettings, isOrgAdmin },
  forwardedRef,
) {
  const { _ } = useLingui();
  const spokenText = useMemo(() => stripMarkdown(content), [content]);
  const [speechSource, setSpeechSource] = useSpeechSource("disabled");
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [elevenAPIKey] = useElevenAPIKey("");
  const [elevenStability] = useElevenStability();
  const [elevenClarity] = useElevenClarity();
  const [elevenVoice] = useElevenVoice();
  const [elevenModelID] = useElevenModelID();
  const [openAISpeechVoice] = useOpenAISpeechVoice();
  const [openAISpeechModel] = useOpenAISpeechModel();
  const [openAISpeechSpeed] = useOpenAISpeechSpeed();
  const chatRuntimeContext = useChatRuntimeContext();
  const activeSpeechSource = speechSettings?.speechSource ?? speechSource;
  useMountEffect(() => {
    if (playOnMount && !isPlaying) {
      playSpeech();
    }
    if (activeSpeechSource === "browser" && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  });
  useEffect(() => {
    setIsPlaying(false);
  }, [
    activeSpeechSource,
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
  const playSpeech = async () => {
    setErrorMessage(null);
    if (!chatRuntimeContext.userCanUse("textToSpeech")) {
      setErrorMessage(<FeatureUpgradeNotice name="Text-to-Speech" />);
      return;
    }
    if (!activeSpeechSource || activeSpeechSource === "disabled") {
      if (onSettingClick) {
        onSettingClick();
      }
      return;
    }
    if (activeSpeechSource !== "browser" || window.speechSynthesis) {
      if (
        activeSpeechSource !== "elevenlabs" ||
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
    play: playSpeech,
  }));
  return (
    <PlayRow>
      {isPlaying ? null : (
        <InMessagePlayButton
          data-element-id="in-message-play-button"
          onClick={playSpeech}
          type="submit"
        >
          <PlayIcon className="w-[18px] h-[18px] shrink-0" />
          <span>
            <Trans id="T91vKp" /* Play */ />
          </span>
        </InMessagePlayButton>
      )}
      <SpeechSourcePlayer
        activeSpeechSource={activeSpeechSource}
        isPlaying={isPlaying}
        spokenText={spokenText}
        setIsPlaying={setIsPlaying}
        speechSettings={speechSettings}
        handleRefused={handleRefused}
        isOrgAdmin={isOrgAdmin}
      />
      {errorMessage ? (
        <Text as="div" tone="error">
          {errorMessage}
        </Text>
      ) : null}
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
