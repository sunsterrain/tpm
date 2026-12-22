import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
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
import * as React from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
export function SpeechPlayerPauseButtonView({
  content,
  onStopped,
  speechSettings,
}) {
  let [browserVoice, setBrowserVoice] = useBrowserVoice(),
    [browserVoiceRate, setBrowserVoiceRate] = useBrowserVoiceRate(1),
    [browserVoicePitch, setBrowserVoicePitch] = useBrowserVoicePitch(1),
    [value] = u(),
    [record, setRecord] = React.useState({
      paused: false,
      pending: false,
      speaking: false,
    }),
    ref = React.useRef(null),
    ref2 = React.useRef(null);
  MountEffectHook(() => {
    callback();
  });
  MountEffectHook(() => {
    callback2();
    ref.current = setInterval(() => {
      window.speechSynthesis.speaking || onStopped();
      callback2();
    }, 500);
    return () => {
      clearInterval(ref.current);
      window.speechSynthesis.cancel();
    };
  });
  let callback = async () => {
      try {
        return new Promise((resolve, reject) => {
          ref2.current = new window.SpeechSynthesisUtterance();
          ref2.current.text = content;
          let browserVoiceRate2 =
              speechSettings?.browserVoiceRate ?? browserVoiceRate,
            browserVoicePitch2 =
              speechSettings?.browserVoicePitch ?? browserVoicePitch;
          ref2.current.volume = value;
          ref2.current.rate = browserVoiceRate2 < 0.1 ? 0.1 : browserVoiceRate2;
          ref2.current.pitch =
            browserVoicePitch2 < 0.1 ? 0.1 : browserVoicePitch2;
          ref2.current.voice = window.speechSynthesis
            .getVoices()
            .filter(function (item) {
              return (
                item.voiceURI === (speechSettings?.browserVoice ?? browserVoice)
              );
            })[0];
          ref2.current.addEventListener("end", (event) => {
            resolve();
          });
          window.speechSynthesis.cancel();
          window.speechSynthesis.speak(ref2.current);
        });
      } catch (error) {
        console.error(error);
      }
    },
    callback2 = () => {
      let paused = window.speechSynthesis.paused;
      setRecord({
        paused,
        pending: window.speechSynthesis.pending,
        speaking: window.speechSynthesis.speaking,
      });
    };
  return (
    <Stack layout="row" align="center" justify="center" gap="2" wrapItems>
      {record.speaking && !record.paused && (
        <Button
          data-element-id="speech-player-pause-button"
          onClick={() => {
            window.speechSynthesis.pause();
            callback2();
          }}
          type="submit"
          variant="card"
          rounded="full"
          weight="semibold"
          layout="rowCenter"
          gap="2"
          transition="all"
          scale="sm"
          padding="md"
        >
          <PauseIcon className="w-4 h-4" />
          <span>
            <Trans id="IgrLD_" />
          </span>
        </Button>
      )}
      {record.paused && (
        <Button
          data-element-id="speech-player-resume-button"
          onClick={() => {
            window.speechSynthesis.resume();
            callback2();
          }}
          type="submit"
          variant="card"
          rounded="full"
          weight="semibold"
          layout="rowCenter"
          gap="2"
          transition="all"
          scale="sm"
          padding="md"
        >
          <PlayIcon className="w-4 h-4" />
          <span>
            <Trans id="v39wLo" />
          </span>
        </Button>
      )}
      {record.speaking && (
        <Button
          data-element-id="speech-player-stop-button"
          onClick={() => {
            window.speechSynthesis.cancel();
            callback2();
          }}
          type="submit"
          variant="card"
          rounded="full"
          weight="semibold"
          layout="rowCenter"
          gap="2"
          transition="all"
          scale="sm"
          padding="md"
        >
          <SquareSolidIcon className="w-4 h-4" />
          <span>
            <Trans id="ygCKqB" />
          </span>
        </Button>
      )}
    </Stack>
  );
}
