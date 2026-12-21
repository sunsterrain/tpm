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
import { Stack2, Stack4 } from "../components/layout/Stack.jsx";
import { UnderlineButton } from "../components/buttons/TextButtons.jsx";
import { DarkTextInput, RangeInput } from "../components/forms/Inputs.jsx";
import { RowCentered2 } from "../components/layout/Row.jsx";
import { FieldLabel } from "../components/forms/Labels.jsx";
import { SettingsSpeechSourceSelect } from "../components/forms/SettingsSpeechSourceSelect.jsx";
function SpeechVolumeSettingView() {
  let [value, callback] = useClampedSpeechVolume(),
    value2 = Math.round(100 * value);
  return (
    <Stack2 data-element-id="speech-volume-setting">
      <label className="font-semibold shrink-0 flex items-center justify-between gap-2">
        <div>
          <Trans
            id="gX-Tvp"
            values={{
              volumePercent: value2,
            }}
          />
        </div>
        <UnderlineButton
          data-element-id="settings-speech-volume-reset-button"
          type="button"
          onClick={() => callback(DEFAULT_SPEECH_VOLUME)}
        >
          <Trans id="qRsPIT" />
        </UnderlineButton>
      </label>
      <div className="w-full">
        <RangeInput
          data-element-id="settings-speech-volume-input"
          type="range"
          aria-label={i18n._({
            id: "tmbEZW",
          })}
          min={0}
          max={1}
          step={0.05}
          value={value}
          onChange={(event) => callback(Number(event.target.value))}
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
    </Stack2>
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
    <Stack4>
      <RowCentered2>
        <FieldLabel>
          <Trans id="GPIMoy" />
        </FieldLabel>
        <SettingsSpeechSourceSelect
          id="model"
          value={speechSource}
          onChange={(event) => setSpeechSource(event.target.value)}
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
        </SettingsSpeechSourceSelect>
      </RowCentered2>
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
        <Stack4>
          <div className="text-center text-gray-500 text-orange-500">
            <Trans id="M-BBlf" />
          </div>
        </Stack4>
      )}
      {"disabled" === speechSource ? null : <SpeechVolumeSettingView />}
      {"disabled" === speechSource ? null : (
        <Stack2>
          <FieldLabel>
            <Trans id="oRX7OJ" />
          </FieldLabel>
          <DarkTextInput
            data-element-id="settings-speech-test-input"
            type="text"
            placeholder={i18n._({
              id: "y8MW1k",
            })}
            autoComplete="off"
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />
          <SpeechPlayer content={content} />
        </Stack2>
      )}
      <LabeledToggleSwitch
        data-element-id="settings-speech-play-button-toggle"
        label={i18n._({
          id: "2xLA9y",
        })}
        enabled={showPlayButton}
        setEnabled={(showPlayButton2) => {
          setShowPlayButton(showPlayButton2);
          showPlayButton2 || setAutoSpeech(false);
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
    </Stack4>
  );
}
export { SpeechVolumeSettings };
