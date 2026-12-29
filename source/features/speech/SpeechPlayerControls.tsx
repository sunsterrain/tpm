import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useBrowserVoice, useBrowserVoiceRate, useBrowserVoicePitch } from "./speechPreferences.ts";
import { useClampedSpeechVolume } from "./speechPlayerHelpers.ts";
import { PauseIcon, PlaySolidIcon, SquareSolidIcon } from "../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { useRef, useState } from "react";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { SpeechPlayerButton } from "./ui/SpeechPlayerButton.tsx";

interface SpeechPlayerControlsProps {
  content: string;
  onStopped: () => void;
  speechSettings: Record<string, any> | undefined;
  playOnMount?: boolean;
}

export function SpeechPlayerControls({
  content,
  onStopped,
  speechSettings,
}: SpeechPlayerControlsProps) {
  const [browserVoice, setBrowserVoice] = useBrowserVoice();
  const [browserVoiceRate, setBrowserVoiceRate] = useBrowserVoiceRate(1);
  const [browserVoicePitch, setBrowserVoicePitch] = useBrowserVoicePitch(1);
  const [volume] = useClampedSpeechVolume();
  const [playbackState, setPlaybackState] = useState({
    paused: false,
    pending: false,
    speaking: false,
  });
  const progressIntervalRef = useRef<number | null>(null);
  const speechSynthesisUtteranceRef = useRef<any>(null);
  useMountEffect(() => {
    startSpeaking();
  });
  useMountEffect(() => {
    updateRecord();
    progressIntervalRef.current = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        onStopped();
      }
      updateRecord();
    }, 500);
    return () => {
      clearInterval(progressIntervalRef.current!);
      window.speechSynthesis.cancel();
    };
  });
  const startSpeaking = async () => {
    try {
      return new Promise((resolve: any, reject: (reason?: any) => void) => {
        speechSynthesisUtteranceRef.current = new window.SpeechSynthesisUtterance();
        speechSynthesisUtteranceRef.current.text = content;
        const activeRate = speechSettings?.browserVoiceRate ?? browserVoiceRate;
        const activePitch = speechSettings?.browserVoicePitch ?? browserVoicePitch;
        speechSynthesisUtteranceRef.current.volume = volume;
        speechSynthesisUtteranceRef.current.rate = activeRate < 0.1 ? 0.1 : activeRate;
        speechSynthesisUtteranceRef.current.pitch = activePitch < 0.1 ? 0.1 : activePitch;
        speechSynthesisUtteranceRef.current.voice = window.speechSynthesis
          .getVoices()
          .filter(function (voice) {
            return voice.voiceURI === (speechSettings?.browserVoice ?? browserVoice);
          })[0];
        speechSynthesisUtteranceRef.current.addEventListener("end", (event: any) => {
          resolve();
        });
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speechSynthesisUtteranceRef.current);
      });
    } catch (error) {
      console.error(error);
    }
  };
  const updateRecord = () => {
    const paused = window.speechSynthesis.paused;
    setPlaybackState({
      paused,
      pending: window.speechSynthesis.pending,
      speaking: window.speechSynthesis.speaking,
    });
  };
  return (
    <CenteredRow gap="2" wrapItems>
      {playbackState.speaking && !playbackState.paused && (
        <SpeechPlayerButton
          icon={<PauseIcon className="w-4 h-4" />}
          data-element-id="speech-player-pause-button"
          onClick={() => {
            window.speechSynthesis.pause();
            updateRecord();
          }}
          type="submit"
        >
          <Trans id="IgrLD_" /* Pause */ />
        </SpeechPlayerButton>
      )}
      {playbackState.paused && (
        <SpeechPlayerButton
          icon={<PlaySolidIcon className="w-4 h-4" />}
          data-element-id="speech-player-resume-button"
          onClick={() => {
            window.speechSynthesis.resume();
            updateRecord();
          }}
          type="submit"
        >
          <Trans id="v39wLo" /* Resume */ />
        </SpeechPlayerButton>
      )}
      {playbackState.speaking && (
        <SpeechPlayerButton
          icon={<SquareSolidIcon className="w-4 h-4" />}
          data-element-id="speech-player-stop-button"
          onClick={() => {
            window.speechSynthesis.cancel();
            updateRecord();
          }}
          type="submit"
        >
          <Trans id="ygCKqB" /* Stop */ />
        </SpeechPlayerButton>
      )}
    </CenteredRow>
  );
}
