import { LabeledToggleSwitch } from "../ui/LabeledToggleSwitch.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import {
  SpeechPlayer,
  useClampedSpeechVolume,
  DEFAULT_SPEECH_VOLUME,
} from "./SpeechPlayer.jsx";
import { BrowserSpeechSettings } from "./BrowserSpeechSettings.jsx";
import { OpenAISpeechSettings } from "./OpenAISpeechSettings.jsx";
import { ElevenLabsSpeechSettings } from "./ElevenLabsSpeechSettings.jsx";
import { createPersistedState } from "../LocalState.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { UnderlineButton } from "../components/common/UnderlineButton.jsx";
import { Field } from "../components/ui/Field.jsx";
import { RangeSlider } from "../components/ui/RangeSlider.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { StartBorderedBlock } from "../components/common/StartBorderedBlock.jsx";
import { RangeEndLabels } from "../components/blocks/RangeEndLabels.jsx";
import { Box } from "../components/ui/Box.jsx";
function SpeechVolumeSettingView() {
  const [clampedSpeechVolume, setClampedSpeechVolume] =
    useClampedSpeechVolume();
  const volumePercent = Math.round(100 * clampedSpeechVolume);
  return (
    <Stack space="2" data-element-id="speech-volume-setting">
      <FieldLabel weight="semibold" fixed layout="rowBetween" gap="2">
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
          onClick={() => setClampedSpeechVolume(DEFAULT_SPEECH_VOLUME)}
        >
          <Trans id="qRsPIT" /* Set default */ />
        </UnderlineButton>
      </FieldLabel>
      <Stack fullWidth>
        <RangeSlider
          data-element-id="settings-speech-volume-input"
          type="range"
          aria-label={i18n._({
            id: "tmbEZW" /* Text-to-speech volume */,
          })}
          className="transparent cursor-pointer appearance-none"
          min={0}
          max={1}
          step={0.05}
          value={clampedSpeechVolume}
          onChange={(event) =>
            setClampedSpeechVolume(Number(event.target.value))
          }
        />
        <RangeEndLabels
          start={<Trans id="Su3rKN" /* Quieter */ />}
          end={<Trans id="HOcUcI" /* Louder */ />}
        />
      </Stack>
    </Stack>
  );
}
const useSpeechSource = createPersistedState("useSpeechSource");
const useAutoSpeech = createPersistedState("useAutoSpeech");
const useShowPlayButton = createPersistedState("useShowPlayButton");
function SpeechVolumeSettings({ showOpenAI = true, showElevenLabs = true }) {
  const [speechSource, setSpeechSource] = useSpeechSource("disabled");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [content, setContent] = useState(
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
        <SelectField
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
        </SelectField>
      </CenteredRow>
      <Heading level={3} scale="lg" weight="semibold">
        <Trans id="M7vN5_" /* Voice Settings */ />
      </Heading>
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
          <Box
            textAlign="center"
            tone="captionGray"
            className="text-orange-500"
          >
            <Trans
              id="M-BBlf" /* Text-to-speech is disabled. Please select a Speech API above to enable. */
            />
          </Box>
        </Stack>
      )}
      {speechSource === "disabled" ? null : <SpeechVolumeSettingView />}
      {speechSource === "disabled" ? null : (
        <Stack space="2">
          <FieldLabel weight="semibold" fixed>
            <Trans id="oRX7OJ" /* Test audio: */ />
          </FieldLabel>
          <Field
            data-element-id="settings-speech-test-input"
            type="text"
            placeholder={i18n._({
              id: "y8MW1k" /* Example text... */,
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
export { SpeechVolumeSettings };
