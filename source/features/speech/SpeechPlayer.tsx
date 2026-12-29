import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.tsx";
import { PlayIcon } from "../../shared/icons/PlayIcon.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useLingui, Trans } from "@lingui/react";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  type Ref,
} from "react";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.tsx";
import { SpeechPlayerControls } from "./SpeechPlayerControls.tsx";
import { ElevenLabsSpeechPlayer } from "./ElevenLabsSpeechPlayer.tsx";
import { OpenAISpeechPlayer } from "./OpenAISpeechPlayer.tsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";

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
} from "./speechPreferences.ts";

export const DEFAULT_SPEECH_VOLUME = 1;
function stripMarkdown(text: string) {
  if (typeof text != "string") return text;
  let plainText = text.replace(/^#+\s(.*)/gm, "$1");
  plainText = plainText.replace(/\*\*(.*)\*\*/g, "$1");
  plainText = plainText.replace(/__(.*)__/g, "$1");
  plainText = plainText.replace(/\*(.*?)\*/g, "$1");
  plainText = plainText.replace(/_(.*?)_/g, "$1");
  plainText = plainText.replace(/~~(.*?)~~/g, "$1");
  plainText = plainText.replace(/^[ \t]*>+(\s>+)*\s?/gm, "");
  plainText = plainText.replace(/^[ \t]*[*\-+]\s+/gm, "");
  plainText = plainText.replace(/^[ \t]*(\d+)\.\s+/gm, "$1 ");
  return plainText.replace(/`(.+?)`/g, "$1");
}

interface SpeechSourcePlayerProps {
  activeSpeechSource: any;
  isPlaying: boolean;
  spokenText: string;
  setIsPlaying: Dispatch<SetStateAction<boolean>>;
  speechSettings: Record<string, any> | undefined;
  handleRefused: (refusalMessage: ReactNode) => void;
  isOrgAdmin: boolean | undefined;
}

function SpeechSourcePlayer({
  activeSpeechSource,
  isPlaying,
  spokenText,
  setIsPlaying,
  speechSettings,
  handleRefused,
  isOrgAdmin,
}: SpeechSourcePlayerProps) {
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
        isOrgAdmin={isOrgAdmin}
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
        isOrgAdmin={isOrgAdmin}
      />
    );
  return null;
}

interface SpeechPlayerProps {
  content: string;
  onSettingClick?: (() => void) | null;
  playOnMount?: boolean;
  speechSettings?: Record<string, any>;
  isOrgAdmin?: boolean;
}

export const SpeechPlayer = forwardRef(function (
  { content, onSettingClick, playOnMount, speechSettings, isOrgAdmin }: SpeechPlayerProps,
  forwardedRef: Ref<any>,
) {
  const { _: translate } = useLingui();
  const spokenText = useMemo(() => stripMarkdown(content), [content]);
  const [speechSource, setSpeechSource] = useSpeechSource("disabled");
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<ReactNode | null>(null);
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
  const handleRefused = (refusalMessage: ReactNode) => {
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
          translate(
            "ElevenLabs requires an ElevenLabs API Key. Please enter an ElevenLabs API Key to the app and try again.",
          ),
        );
      } else if (onSettingClick) {
        onSettingClick();
      }
    } else {
      setErrorMessage(translate("Your browser does not support speech synthesis."));
    }
  };
  useImperativeHandle(forwardedRef, () => ({
    play: playSpeech,
  }));
  return (
    <div className="flex items-center justify-start gap-2 flex-wrap w-full group">
      {isPlaying ? null : (
        <InMessagePlayButton
          icon={<PlayIcon className="w-[18px] h-[18px] shrink-0" />}
          data-element-id="in-message-play-button"
          onClick={playSpeech}
          type="submit"
        >
          <Trans id="Play" />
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
      {errorMessage ? <div className="text-red-500">{errorMessage}</div> : null}
      {onSettingClick ? (
        <Button
          variant="menu"
          className="focus-visible:outline-slate-500 rounded-lg inline-flex items-center justify-center h-9 w-9 focus-visible:outline-offset-4 group-hover:inline-flex sm:hidden"
          data-element-id="audio-control-settings-button"
          onClick={onSettingClick}
        >
          <ScreenReaderText>
            <Trans id="Settings" />
          </ScreenReaderText>
          <SettingsGearIcon className="w-5 h-5" />
        </Button>
      ) : null}
    </div>
  );
});

function InMessagePlayButton(props: ButtonProps) {
  return (
    <Button
      className="flex items-center justify-center text-slate-900 dark:text-white border-slate-400 dark:border-slate-600 focus-visible:outline-slate-500 rounded-lg font-semibold transition-all text-sm text-center border gap-x-1.5 ps-2.5 h-9 leading-5 dark:hover:bg-white/5 dark:active:bg-white/10 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-4 tts-play-button pe-3.5"
      {...props}
    />
  );
}
