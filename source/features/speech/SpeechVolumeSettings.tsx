import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState, type Dispatch, type SetStateAction } from "react";
import { useClampedSpeechVolume } from "./speechPlayerHelpers.ts";
import { SpeechPlayer, DEFAULT_SPEECH_VOLUME } from "./SpeechPlayer.tsx";
import { BrowserSpeechSettings } from "./BrowserSpeechSettings.tsx";
import { OpenAISpeechSettings } from "./OpenAISpeechSettings.tsx";
import { ElevenLabsSpeechSettings } from "./ElevenLabsSpeechSettings.tsx";

import { UnderlineButton } from "../../shared/ui/common/UnderlineButton.tsx";
import { RangeSlider } from "../../shared/ui/RangeSlider.tsx";

import { StartBorderedBlock } from "../../shared/ui/common/StartBorderedBlock.tsx";
import { RangeEndLabels } from "./ui/RangeEndLabels.tsx";

import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";
import { SliderFieldLabel } from "./ui/SliderFieldLabel.tsx";
import { useShowPlayButton, useAutoSpeech, useSpeechSource } from "./speechPreferences.ts";

function SpeechVolumeSettingView() {
  const [clampedSpeechVolume, setClampedSpeechVolume] = useClampedSpeechVolume();
  const volumePercent = Math.round(100 * (clampedSpeechVolume as any));
  return (
    <div className="space-y-2" data-element-id="speech-volume-setting">
      <SliderFieldLabel>
        <div>
          <Trans
            id="Volume: {volumePercent}%"
            values={{
              volumePercent,
            }}
          />
        </div>
        <UnderlineButton
          data-element-id="settings-speech-volume-reset-button"
          type="button"
          onClick={() => (setClampedSpeechVolume as any)(DEFAULT_SPEECH_VOLUME)}
        >
          <Trans id="Set default" />
        </UnderlineButton>
      </SliderFieldLabel>
      <div className="w-full">
        <RangeSlider
          data-element-id="settings-speech-volume-input"
          type="range"
          aria-label={i18n._("Text-to-speech volume")}
          className="appearance-none cursor-pointer transparent"
          min={0}
          max={1}
          step={0.05}
          value={clampedSpeechVolume}
          onChange={(event) => (setClampedSpeechVolume as any)(Number(event.target.value))}
        />
        <RangeEndLabels start={<Trans id="Quieter" />} end={<Trans id="Louder" />} />
      </div>
    </div>
  );
}

interface SpeechSourceVolumeSettingsProps {
  speechSource: string;
  showAdvanced: boolean;
  setShowAdvanced: Dispatch<SetStateAction<boolean>>;
}

function SpeechSourceVolumeSettings({
  speechSource,
  showAdvanced,
  setShowAdvanced,
}: SpeechSourceVolumeSettingsProps) {
  if (speechSource === "elevenlabs")
    return (
      <ElevenLabsSpeechSettings showAdvanced={showAdvanced} setShowAdvanced={setShowAdvanced} />
    );
  if (speechSource === "openai-text-to-speech")
    return <OpenAISpeechSettings showAdvanced={showAdvanced} setShowAdvanced={setShowAdvanced} />;
  if (speechSource === "browser") return <BrowserSpeechSettings />;
  return (
    <div className="space-y-4">
      <div className="text-center text-gray-500 text-orange-500">
        <Trans id="Text-to-speech is disabled. Please select a Speech API above to enable." />
      </div>
    </div>
  );
}

export function SpeechVolumeSettings({
  showOpenAI = true,
  showElevenLabs = true,
}: {
  showOpenAI?: boolean;
  showElevenLabs?: boolean;
}) {
  const [speechSource, setSpeechSource] = useSpeechSource("disabled");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [inputText, setInputText] = useState(
    i18n._("Hello, this is the test audio for the AI assistant."),
  );
  const [showPlayButton, setShowPlayButton] = useShowPlayButton(false);
  const [autoSpeech, setAutoSpeech] = useAutoSpeech(false);
  useMountEffect(() => {
    if (!(speechSource !== "openai-text-to-speech" || showOpenAI)) {
      setSpeechSource("disabled");
    }
    if (!(speechSource !== "elevenlabs" || showElevenLabs)) {
      setSpeechSource("disabled");
    }
  });
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-2">
        <label className="font-semibold shrink-0">
          <Trans id="Speech API:" />
        </label>
        <CompactSelectField
          data-element-id="settings-speech-source-select"
          id="model"
          value={speechSource}
          onChange={(event) => setSpeechSource(event.target.value)}
        >
          {showElevenLabs ? (
            <option value="elevenlabs">
              <Trans id="ElevenLabs (Beta)" />
            </option>
          ) : null}
          {showOpenAI ? (
            <option value="openai-text-to-speech">
              <Trans id="OpenAI Text-to-speech" />
            </option>
          ) : null}
          <option value="browser">
            <Trans id="Browser (Web Speech API)" />
          </option>
          <option value="disabled">
            <Trans id="Disabled" />
          </option>
        </CompactSelectField>
      </div>
      <h3 className="text-lg font-semibold">
        <Trans id="Voice Settings" />
      </h3>
      <SpeechSourceVolumeSettings
        speechSource={speechSource}
        showAdvanced={showAdvanced}
        setShowAdvanced={setShowAdvanced}
      />
      {speechSource === "disabled" ? null : <SpeechVolumeSettingView />}
      {speechSource === "disabled" ? null : (
        <div className="space-y-2">
          <label className="font-semibold shrink-0">
            <Trans id="Test audio:" />
          </label>
          <RaisedTextField
            data-element-id="settings-speech-test-input"
            type="text"
            placeholder={i18n._("Example text...")}
            variant="raised"
            autoComplete="off"
            value={inputText}
            onChange={(event) => setInputText(event.target.value)}
          />
          <SpeechPlayer content={inputText} />
        </div>
      )}
      <LabeledToggleSwitch
        data-element-id="settings-speech-play-button-toggle"
        label={i18n._("Show Play button after assistant messages")}
        enabled={showPlayButton}
        setEnabled={(showPlayButton) => {
          setShowPlayButton(showPlayButton);
          if (!showPlayButton) {
            setAutoSpeech(false);
          }
        }}
      />
      {showPlayButton ? (
        <StartBorderedBlock>
          <LabeledToggleSwitch
            data-element-id="settings-speech-auto-play-toggle"
            label={i18n._("Auto play assistant messages")}
            enabled={autoSpeech}
            setEnabled={setAutoSpeech}
          />
        </StartBorderedBlock>
      ) : null}
    </div>
  );
}
