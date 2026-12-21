import { LabeledToggleSwitch } from "../ui/LabeledToggleSwitch.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { SpeechPlayer } from "./SpeechPlayer.jsx";
import { BrowserSpeechSettings } from "./BrowserSpeechSettings.jsx";
import { OpenAISpeechSettings } from "./OpenAISpeechSettings.jsx";
import { ElevenLabsSpeechSettings } from "./ElevenLabsSpeechSettings.jsx";
import {
  useClampedSpeechVolume,
  DEFAULT_SPEECH_VOLUME,
} from "./SpeechPlayer.jsx";
import { LocalState } from "../LocalState.jsx";
function SpeechVolumeSettingView() {
  let [e, l] = useClampedSpeechVolume(),
    i = Math.round(100 * e);
  return (
    <div className="space-y-2" data-element-id="speech-volume-setting">
      <label className="font-semibold shrink-0 flex items-center justify-between gap-2">
        <div>
          <Trans
            id="gX-Tvp"
            values={{
              volumePercent: i,
            }}
          />
        </div>
        <button
          data-element-id="settings-speech-volume-reset-button"
          type="button"
          onClick={() => l(DEFAULT_SPEECH_VOLUME)}
          className="text-blue-500 hover:underline"
        >
          <Trans id="qRsPIT" />
        </button>
      </label>
      <div className="w-full">
        <input
          data-element-id="settings-speech-volume-input"
          type="range"
          aria-label={i18n._({
            id: "tmbEZW",
          })}
          className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
          min={0}
          max={1}
          step={0.05}
          value={e}
          onChange={(e) => l(Number(e.target.value))}
        />
        <div className="text-gray-500 text-xs flex items-center justify-between">
          <div>
            <Trans id="Su3rKN" />
          </div>
          <div>
            <Trans id="HOcUcI" />
          </div>
        </div>
      </div>
    </div>
  );
}
let useSpeechSource = LocalState("useSpeechSource"),
  useAutoSpeech = LocalState("useAutoSpeech"),
  useShowPlayButton = LocalState("useShowPlayButton");
function SpeechVolumeSettings({ showOpenAI = true, showElevenLabs = true }) {
  let [speechSource, setSpeechSource] = useSpeechSource("disabled"),
    [showAdvanced, setShowAdvanced] = React.useState(false),
    [content, setContent] = React.useState(
      i18n._({
        id: "u3pv-W",
      }),
    ),
    [showPlayButton, setShowPlayButton] = useShowPlayButton(false),
    [autoSpeech, setAutoSpeech] = useAutoSpeech(false);
  MountEffectHook(() => {
    "openai-text-to-speech" !== speechSource ||
      showOpenAI ||
      setSpeechSource("disabled");
    "elevenlabs" !== speechSource ||
      showElevenLabs ||
      setSpeechSource("disabled");
  });
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-2">
        <label className="font-semibold shrink-0">
          <Trans id="GPIMoy" />
        </label>
        <select
          data-element-id="settings-speech-source-select"
          id="model"
          className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
          value={speechSource}
          onChange={(e) => setSpeechSource(e.target.value)}
        >
          {showElevenLabs ? (
            <option value="elevenlabs">
              <Trans id="9r6uEg" />
            </option>
          ) : null}
          {showOpenAI ? (
            <option value="openai-text-to-speech">
              <Trans id="lKxYcA" />
            </option>
          ) : null}
          <option value="browser">
            <Trans id="ZtCLxJ" />
          </option>
          <option value="disabled">
            <Trans id="E_QGRL" />
          </option>
        </select>
      </div>
      <h3 className="text-lg font-semibold">
        <Trans id="M7vN5_" />
      </h3>
      {"elevenlabs" === speechSource ? (
        <ElevenLabsSpeechSettings
          showAdvanced={showAdvanced}
          setShowAdvanced={setShowAdvanced}
        />
      ) : "openai-text-to-speech" === speechSource ? (
        <OpenAISpeechSettings
          showAdvanced={showAdvanced}
          setShowAdvanced={setShowAdvanced}
        />
      ) : "browser" === speechSource ? (
        <BrowserSpeechSettings />
      ) : (
        <div className="space-y-4">
          <div className="text-center text-gray-500 text-orange-500">
            <Trans id="M-BBlf" />
          </div>
        </div>
      )}
      {"disabled" === speechSource ? null : <SpeechVolumeSettingView />}
      {"disabled" === speechSource ? null : (
        <div className="space-y-2">
          <label className="font-semibold shrink-0">
            <Trans id="oRX7OJ" />
          </label>
          <input
            data-element-id="settings-speech-test-input"
            type="text"
            placeholder={i18n._({
              id: "y8MW1k",
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"
            autoComplete="off"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <SpeechPlayer content={content} />
        </div>
      )}
      <LabeledToggleSwitch
        data-element-id="settings-speech-play-button-toggle"
        label={i18n._({
          id: "2xLA9y",
        })}
        enabled={showPlayButton}
        setEnabled={(e) => {
          setShowPlayButton(e);
          e || setAutoSpeech(false);
        }}
      />
      {showPlayButton ? (
        <div className="ps-4 border-s-2 dark:border-zinc-600">
          <LabeledToggleSwitch
            data-element-id="settings-speech-auto-play-toggle"
            label={i18n._({
              id: "rXlXlr",
            })}
            enabled={autoSpeech}
            setEnabled={setAutoSpeech}
          />
        </div>
      ) : null}
    </div>
  );
}
export { SpeechVolumeSettings };
