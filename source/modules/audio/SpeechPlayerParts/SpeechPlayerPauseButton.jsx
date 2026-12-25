import { useMountEffect } from "../../ui/MountEffectHook.jsx";
import {
  useBrowserVoice,
  useBrowserVoiceRate,
  useBrowserVoicePitch,
  u,
} from "../SpeechPlayer.jsx";
import {
  PauseIcon,
  PlayIcon,
  SquareSolidIcon,
} from "../../icons/ReactIconsLargeSolidPack.jsx";
import { Trans } from "@lingui/react";
import { useRef, useState } from "react";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { PillButton } from "../../components/ui/PillButton.jsx";
export function SpeechPlayerPauseButton({
  content,
  onStopped,
  speechSettings,
}) {
  const [browserVoice, setBrowserVoice] = useBrowserVoice();
  const [browserVoiceRate, setBrowserVoiceRate] = useBrowserVoiceRate(1);
  const [browserVoicePitch, setBrowserVoicePitch] = useBrowserVoicePitch(1);
  const [volume] = u();
  const [playbackState, setPlaybackState] = useState({
    paused: false,
    pending: false,
    speaking: false,
  });
  const ref = useRef(null);
  const speechSynthesisUtteranceRef = useRef(null);
  useMountEffect(() => {
    startSpeaking();
  });
  useMountEffect(() => {
    updateRecord();
    ref.current = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        onStopped();
      }
      updateRecord();
    }, 500);
    return () => {
      clearInterval(ref.current);
      window.speechSynthesis.cancel();
    };
  });
  const startSpeaking = async () => {
    try {
      return new Promise((resolve, reject) => {
        speechSynthesisUtteranceRef.current =
          new window.SpeechSynthesisUtterance();
        speechSynthesisUtteranceRef.current.text = content;
        const browserVoiceRate2 =
          speechSettings?.browserVoiceRate ?? browserVoiceRate;
        const browserVoicePitch2 =
          speechSettings?.browserVoicePitch ?? browserVoicePitch;
        speechSynthesisUtteranceRef.current.volume = volume;
        speechSynthesisUtteranceRef.current.rate =
          browserVoiceRate2 < 0.1 ? 0.1 : browserVoiceRate2;
        speechSynthesisUtteranceRef.current.pitch =
          browserVoicePitch2 < 0.1 ? 0.1 : browserVoicePitch2;
        speechSynthesisUtteranceRef.current.voice = window.speechSynthesis
          .getVoices()
          .filter(function (voice) {
            return (
              voice.voiceURI === (speechSettings?.browserVoice ?? browserVoice)
            );
          })[0];
        speechSynthesisUtteranceRef.current.addEventListener("end", (event) => {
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
        <PillButton
          data-element-id="speech-player-pause-button"
          onClick={() => {
            window.speechSynthesis.pause();
            updateRecord();
          }}
          type="submit"
          variant="card"
          layout="rowCenter"
          gap="2"
          transition="all"
          padding="md"
        >
          <PauseIcon className="w-4 h-4" />
          <span>
            <Trans id="IgrLD_" /* Pause */ />
          </span>
        </PillButton>
      )}
      {playbackState.paused && (
        <PillButton
          data-element-id="speech-player-resume-button"
          onClick={() => {
            window.speechSynthesis.resume();
            updateRecord();
          }}
          type="submit"
          variant="card"
          layout="rowCenter"
          gap="2"
          transition="all"
          padding="md"
        >
          <PlayIcon className="w-4 h-4" />
          <span>
            <Trans id="v39wLo" /* Resume */ />
          </span>
        </PillButton>
      )}
      {playbackState.speaking && (
        <PillButton
          data-element-id="speech-player-stop-button"
          onClick={() => {
            window.speechSynthesis.cancel();
            updateRecord();
          }}
          type="submit"
          variant="card"
          layout="rowCenter"
          gap="2"
          transition="all"
          padding="md"
        >
          <SquareSolidIcon className="w-4 h-4" />
          <span>
            <Trans id="ygCKqB" /* Stop */ />
          </span>
        </PillButton>
      )}
    </CenteredRow>
  );
}
