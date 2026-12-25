import { SpeechSlider } from "./SpeechSlider.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { ElevenModelWarning } from "./ElevenModelWarning.jsx";

export function ElevenLabsStabilityField({
  speechSettings,
  elevenStability,
  handleChangeSpeechSetting,
  setElevenStability,
  activeModelID,
}) {
  return (
    <Stack space="1">
      <SplitRow>
        <FieldLabel weight="semibold" fixed>
          <Trans id="_sL-_p" /* Stability */ />
        </FieldLabel>
        <Text scale="xs" tone="body">
          {speechSettings?.elevenStability ?? elevenStability}
        </Text>
      </SplitRow>
      <SpeechSlider
        elementId="settings-elevenlabs-stability-input"
        settingName="elevenStability"
        max={1}
        step={0.05}
        speechSettings={speechSettings}
        handleChangeSpeechSetting={handleChangeSpeechSetting}
        savedValue={elevenStability}
        onSaveValue={setElevenStability}
        startLabel={<Trans id="SjsPQu" /* More variable */ />}
        endLabel={<Trans id="3xm05L" /* More stable */ />}
      />
      <Text as="div" scale="xs" tone="captionGray">
        <Trans
          id="6sxUIo" /* Increasing stability will make the voice more consistent between re-generations, but it ca... */
        />
      </Text>
      {activeModelID === "eleven_v3" &&
        ![0, 0.5, 1].includes(parseFloat(speechSettings?.elevenStability ?? elevenStability)) && (
          <ElevenModelWarning>
            <Trans
              id="dgxHR7" /* ⚠️ Eleven v3 model only supports Stability values of 0, 0.5, or 1. Please adjust the slide... */
            />
          </ElevenModelWarning>
        )}
    </Stack>
  );
}
