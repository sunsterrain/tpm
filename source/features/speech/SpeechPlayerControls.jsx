import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { useBrowserVoice, useBrowserVoiceRate, useBrowserVoicePitch } from "./speechPreferences.js";
import { useClampedSpeechVolume } from "./speechPlayerHelpers.js";
import { PauseIcon } from "../../shared/icons/PauseIcon.jsx";
import { PlaySolidIcon } from "../../shared/icons/PlaySolidIcon.jsx";
import { SquareSolidIcon } from "../../shared/icons/SquareSolidIcon.jsx";
import { Trans } from "@lingui/react";
import { useRef, useState } from "react";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { SpeechPlayerButton } from "./ui/SpeechPlayerButton.jsx";

export function SpeechPlayerControls({ content, onStopped, speechSettings }) {
  const [browserVoice, setBrowserVoice] = useBrowserVoice();
  const [browserVoiceRate, setBrowserVoiceRate] = useBrowserVoiceRate(1);
  const [browserVoicePitch, setBrowserVoicePitch] = useBrowserVoicePitch(1);
  const [volume] = useClampedSpeechVolume();
  const [playbackState, setPlaybackState] = useState({
    paused: false,
    pending: false,
    speaking: false,
  });
  const progressIntervalRef = useRef(null);
  const speechSynthesisUtteranceRef = useRef(null);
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
      clearInterval(progressIntervalRef.current);
      window.speechSynthesis.cancel();
    };
  });
  const startSpeaking = async () => {
    try {
      return new Promise((resolve, reject) => {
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
        <SpeechPlayerButton
          data-element-id="speech-player-pause-button"
          onClick={() => {
            window.speechSynthesis.pause();
            updateRecord();
          }}
          type="submit"
        >
          <PauseIcon className="w-4 h-4" />
          <span>
            <Trans id="IgrLD_" /* Pause */ />
          </span>
        </SpeechPlayerButton>
      )}
      {playbackState.paused && (
        <SpeechPlayerButton
          data-element-id="speech-player-resume-button"
          onClick={() => {
            window.speechSynthesis.resume();
            updateRecord();
          }}
          type="submit"
        >
          <PlaySolidIcon className="w-4 h-4" />
          <span>
            <Trans id="v39wLo" /* Resume */ />
          </span>
        </SpeechPlayerButton>
      )}
      {playbackState.speaking && (
        <SpeechPlayerButton
          data-element-id="speech-player-stop-button"
          onClick={() => {
            window.speechSynthesis.cancel();
            updateRecord();
          }}
          type="submit"
        >
          <SquareSolidIcon className="w-4 h-4" />
          <span>
            <Trans id="ygCKqB" /* Stop */ />
          </span>
        </SpeechPlayerButton>
      )}
    </CenteredRow>
  );
}
