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
export function SpeechPlayerPauseButtonView({
  content,
  onStopped,
  speechSettings,
}) {
  let [browserVoice, setBrowserVoice] = useBrowserVoice(),
    [browserVoiceRate, setBrowserVoiceRate] = useBrowserVoiceRate(1),
    [browserVoicePitch, setBrowserVoicePitch] = useBrowserVoicePitch(1),
    [v] = u(),
    [b, y] = React.useState({
      paused: false,
      pending: false,
      speaking: false,
    }),
    k = React.useRef(null),
    j = React.useRef(null);
  MountEffectHook(() => {
    C();
  });
  MountEffectHook(() => {
    S();
    k.current = setInterval(() => {
      window.speechSynthesis.speaking || onStopped();
      S();
    }, 500);
    return () => {
      clearInterval(k.current);
      window.speechSynthesis.cancel();
    };
  });
  let C = async () => {
      try {
        return new Promise((t, r) => {
          j.current = new window.SpeechSynthesisUtterance();
          j.current.text = content;
          let n = speechSettings?.browserVoiceRate ?? browserVoiceRate,
            l = speechSettings?.browserVoicePitch ?? browserVoicePitch;
          j.current.volume = v;
          j.current.rate = n < 0.1 ? 0.1 : n;
          j.current.pitch = l < 0.1 ? 0.1 : l;
          j.current.voice = window.speechSynthesis
            .getVoices()
            .filter(function (e) {
              return (
                e.voiceURI === (speechSettings?.browserVoice ?? browserVoice)
              );
            })[0];
          j.current.addEventListener("end", (e) => {
            t();
          });
          window.speechSynthesis.cancel();
          window.speechSynthesis.speak(j.current);
        });
      } catch (error) {
        console.error(error);
      }
    },
    S = () => {
      let paused = window.speechSynthesis.paused;
      y({
        paused,
        pending: window.speechSynthesis.pending,
        speaking: window.speechSynthesis.speaking,
      });
    };
  return (
    <div className="flex items-center justify-center gap-2 flex-wrap">
      {b.speaking && !b.paused && (
        <button
          data-element-id="speech-player-pause-button"
          onClick={() => {
            window.speechSynthesis.pause();
            S();
          }}
          type="submit"
          className="px-4 py-2 rounded-full border border-gray-200 shadow-sm text-sm font-semibold text-gray-500 flex items-center justify-center gap-2 hover:text-black hover:shadow-md transition-all dark:bg-zinc-800 dark:border-zinc-600 dark:hover:text-white bg-white"
        >
          <PauseIcon className="w-4 h-4" />
          <span>
            <Trans id="IgrLD_" />
          </span>
        </button>
      )}
      {b.paused && (
        <button
          data-element-id="speech-player-resume-button"
          onClick={() => {
            window.speechSynthesis.resume();
            S();
          }}
          type="submit"
          className="px-4 py-2 rounded-full border border-gray-200 shadow-sm text-sm font-semibold text-gray-500 flex items-center justify-center gap-2 hover:text-black hover:shadow-md transition-all dark:bg-zinc-800 dark:border-zinc-600 dark:hover:text-white bg-white"
        >
          <PlayIcon className="w-4 h-4" />
          <span>
            <Trans id="v39wLo" />
          </span>
        </button>
      )}
      {b.speaking && (
        <button
          data-element-id="speech-player-stop-button"
          onClick={() => {
            window.speechSynthesis.cancel();
            S();
          }}
          type="submit"
          className="px-4 py-2 rounded-full border border-gray-200 shadow-sm text-sm font-semibold text-gray-500 flex items-center justify-center gap-2 hover:text-black hover:shadow-md transition-all dark:bg-zinc-800 dark:border-zinc-600 dark:hover:text-white bg-white"
        >
          <SquareSolidIcon className="w-4 h-4" />
          <span>
            <Trans id="ygCKqB" />
          </span>
        </button>
      )}
    </div>
  );
}
