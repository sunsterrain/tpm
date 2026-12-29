import { SpeechSlider } from "./SpeechSlider.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function ElevenModelWarning(props: StackProps) {
  return (
    <Box
      line="redSoft"
      padding="2"
      rounded="lg"
      textSize="xs"
      mt="2"
      bordered
      tone="red"
      fill="danger"
      className="dark:text-red-500 dark:bg-red-900/10"
      {...props}
    />
  );
}

interface ElevenLabsStabilityFieldProps {
  speechSettings: Record<string, any> | undefined;
  elevenStability: number;
  handleChangeSpeechSetting?: (changes: Record<string, any>) => void;
  setElevenStability: (nextStateOrUpdater: number | ((previousState: number) => number)) => void;
  activeModelID: string;
}

export function ElevenLabsStabilityField({
  speechSettings,
  elevenStability,
  handleChangeSpeechSetting,
  setElevenStability,
  activeModelID,
}: ElevenLabsStabilityFieldProps) {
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
