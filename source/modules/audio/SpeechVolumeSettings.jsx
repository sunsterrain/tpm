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
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { UnderlineButton } from "../components/common/UnderlineButton.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Text } from "../components/ui/Text.jsx";
import { StartBorderedBlock } from "../components/common/StartBorderedBlock.jsx";
function SpeechVolumeSettingView() {
  let [value, callback] = useClampedSpeechVolume(),
    value2 = Math.round(100 * value);
  return (
    <Stack space="2" data-element-id="speech-volume-setting">
      <FieldLabel weight="semibold" fixed layout="rowBetween" gap="2">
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
      </FieldLabel>
      <Stack fullWidth>
        <Field
          data-element-id="settings-speech-volume-input"
          type="range"
          aria-label={i18n._({
            id: "tmbEZW",
          })}
          variant="filled"
          scale="slider"
          rounded="lg"
          className="transparent cursor-pointer appearance-none"
          min={0}
          max={1}
          step={0.05}
          value={value}
          onChange={(event) => callback(Number(event.target.value))}
        />
        <Stack
          className="text-gray-500"
          textSize="xs"
          layout="row"
          align="center"
          justify="between"
        >
          <div>
            <Trans id="Su3rKN" />
          </div>
          <div>
            <Trans id="HOcUcI" />
          </div>
        </Stack>
      </Stack>
    </Stack>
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
    speechSource !== "openai-text-to-speech" ||
      showOpenAI ||
      setSpeechSource("disabled");
    speechSource !== "elevenlabs" ||
      showElevenLabs ||
      setSpeechSource("disabled");
  });
  return (
    <Stack space="4">
      <Stack layout="row" align="center" justify="center" gap="2">
        <FieldLabel weight="semibold" fixed>
          <Trans id="GPIMoy" />
        </FieldLabel>
        <Field
          as="select"
          data-element-id="settings-speech-source-select"
          id="model"
          variant="ringGray"
          scale="selectCompact"
          rounded="md"
          layout="borderless"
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
        </Field>
      </Stack>
      <Text as="h3" scale="lg" weight="semibold">
        <Trans id="M7vN5_" />
      </Text>
      {speechSource === "elevenlabs" ? (
        <ElevenLabsSpeechSettings
          showAdvanced={showAdvanced}
          setShowAdvanced={setShowAdvanced}
        />
      ) : speechSource === "openai-text-to-speech" ? (
        <OpenAISpeechSettings
          showAdvanced={showAdvanced}
          setShowAdvanced={setShowAdvanced}
        />
      ) : speechSource === "browser" ? (
        <BrowserSpeechSettings />
      ) : (
        <Stack space="4">
          <div className="text-center text-gray-500 text-orange-500">
            <Trans id="M-BBlf" />
          </div>
        </Stack>
      )}
      {speechSource === "disabled" ? null : <SpeechVolumeSettingView />}
      {speechSource === "disabled" ? null : (
        <Stack space="2">
          <FieldLabel weight="semibold" fixed>
            <Trans id="oRX7OJ" />
          </FieldLabel>
          <Field
            data-element-id="settings-speech-test-input"
            type="text"
            placeholder={i18n._({
              id: "y8MW1k",
            })}
            variant="raised"
            scale="field"
            rounded="md"
            layout="none"
            autoComplete="off"
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />
          <SpeechPlayer content={content} />
        </Stack>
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
        <StartBorderedBlock>
          <LabeledToggleSwitch
            data-element-id="settings-speech-auto-play-toggle"
            label={i18n._({
              id: "rXlXlr",
            })}
            enabled={autoSpeech}
            setEnabled={setAutoSpeech}
          />
        </StartBorderedBlock>
      ) : null}
    </Stack>
  );
}
export { SpeechVolumeSettings };
