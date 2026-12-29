import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { useClampedSpeechVolume } from "./speechPlayerHelpers.ts";
import { SpeechPlayer, DEFAULT_SPEECH_VOLUME } from "./SpeechPlayer.tsx";
import { BrowserSpeechSettings } from "./BrowserSpeechSettings.tsx";
import { OpenAISpeechSettings } from "./OpenAISpeechSettings.tsx";
import { ElevenLabsSpeechSettings } from "./ElevenLabsSpeechSettings.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { UnderlineButton } from "../../shared/ui/common/UnderlineButton.tsx";
import { RangeSlider } from "../../shared/ui/RangeSlider.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { StartBorderedBlock } from "../../shared/ui/common/StartBorderedBlock.tsx";
import { RangeEndLabels } from "./ui/RangeEndLabels.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";
import { SliderFieldLabel } from "./ui/SliderFieldLabel.tsx";
import { useShowPlayButton, useAutoSpeech, useSpeechSource } from "./speechPreferences.ts";
import type { Dispatch, SetStateAction } from "react";

function SpeechVolumeSettingView() {
  const [clampedSpeechVolume, setClampedSpeechVolume] = useClampedSpeechVolume();
  const volumePercent = Math.round(100 * (clampedSpeechVolume as any));
  return (
    <Stack space="2" data-element-id="speech-volume-setting">
      <SliderFieldLabel>
        <div>
          <Trans
            id="gX-Tvp"
            /* Volume: {volumePercent}% */ values={{
              volumePercent,
            }}
          />
        </div>
        <UnderlineButton
          data-element-id="settings-speech-volume-reset-button"
          type="button"
          onClick={() => (setClampedSpeechVolume as any)(DEFAULT_SPEECH_VOLUME)}
        >
          <Trans id="qRsPIT" /* Set default */ />
        </UnderlineButton>
      </SliderFieldLabel>
      <Stack fullWidth>
        <RangeSlider
          data-element-id="settings-speech-volume-input"
          type="range"
          aria-label={i18n._({
            id: "tmbEZW" /* Text-to-speech volume */,
          })}
          plainLook
          cursor="pointer"
          className="transparent"
          min={0}
          max={1}
          step={0.05}
          value={clampedSpeechVolume}
          onChange={(event) => (setClampedSpeechVolume as any)(Number(event.target.value))}
        />
        <RangeEndLabels
          start={<Trans id="Su3rKN" /* Quieter */ />}
          end={<Trans id="HOcUcI" /* Louder */ />}
        />
      </Stack>
    </Stack>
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
    <Stack space="4">
      <Box textAlign="center" tone="captionGray" className="text-orange-500">
        <Trans
          id="M-BBlf" /* Text-to-speech is disabled. Please select a Speech API above to enable. */
        />
      </Box>
    </Stack>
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
    i18n._({
      id: "u3pv-W" /* Hello, this is the test audio for the AI assistant. */,
    }),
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
    <Stack space="4">
      <CenteredRow gap="2">
        <FieldLabel weight="semibold" fixed>
          <Trans id="GPIMoy" /* Speech API: */ />
        </FieldLabel>
        <CompactSelectField
          data-element-id="settings-speech-source-select"
          id="model"
          value={speechSource}
          onChange={(event) => setSpeechSource(event.target.value)}
        >
          {showElevenLabs ? (
            <option value="elevenlabs">
              <Trans id="9r6uEg" /* ElevenLabs (Beta) */ />
            </option>
          ) : null}
          {showOpenAI ? (
            <option value="openai-text-to-speech">
              <Trans id="lKxYcA" /* OpenAI Text-to-speech */ />
            </option>
          ) : null}
          <option value="browser">
            <Trans id="ZtCLxJ" /* Browser (Web Speech API) */ />
          </option>
          <option value="disabled">
            <Trans id="E_QGRL" /* Disabled */ />
          </option>
        </CompactSelectField>
      </CenteredRow>
      <Heading level={3} scale="lg" weight="semibold">
        <Trans id="M7vN5_" /* Voice Settings */ />
      </Heading>
      <SpeechSourceVolumeSettings
        speechSource={speechSource}
        showAdvanced={showAdvanced}
        setShowAdvanced={setShowAdvanced}
      />
      {speechSource === "disabled" ? null : <SpeechVolumeSettingView />}
      {speechSource === "disabled" ? null : (
        <Stack space="2">
          <FieldLabel weight="semibold" fixed>
            <Trans id="oRX7OJ" /* Test audio: */ />
          </FieldLabel>
          <RaisedTextField
            data-element-id="settings-speech-test-input"
            type="text"
            placeholder={i18n._({
              id: "y8MW1k" /* Example text... */,
            })}
            variant="raised"
            autoComplete="off"
            value={inputText}
            onChange={(event) => setInputText(event.target.value)}
          />
          <SpeechPlayer content={inputText} />
        </Stack>
      )}
      <LabeledToggleSwitch
        data-element-id="settings-speech-play-button-toggle"
        label={i18n._({
          id: "2xLA9y" /* Show Play button after assistant messages */,
        })}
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
            label={i18n._({
              id: "rXlXlr" /* Auto play assistant messages */,
            })}
            enabled={autoSpeech}
            setEnabled={setAutoSpeech}
          />
        </StartBorderedBlock>
      ) : null}
    </Stack>
  );
}
