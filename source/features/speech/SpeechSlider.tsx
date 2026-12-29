import { Stack } from "../../shared/ui/Stack.tsx";
import { RangeSlider } from "../../shared/ui/RangeSlider.tsx";
import { RangeEndLabels } from "./ui/RangeEndLabels.tsx";
import type { ReactNode } from "react";

interface SpeechSliderProps {
  elementId: string;
  settingName: "browserVoiceRate" | "browserVoicePitch" | "elevenStability" | "elevenClarity";
  max: number;
  step: number;
  speechSettings: Record<string, any> | undefined;
  handleChangeSpeechSetting?: (changes: Record<string, number> | { browserVoice: any }) => void;
  savedValue: number;
  onSaveValue: (nextStateOrUpdater: number | ((previousState: number) => number)) => void;
  startLabel: ReactNode;
  endLabel: ReactNode;
}

/**
 * Slider for one voice setting. Inside an agent the value belongs to that
 * agent (`speechSettings`); in the app settings it is the saved default.
 */
export function SpeechSlider({
  elementId,
  settingName,
  max,
  step,
  speechSettings,
  handleChangeSpeechSetting,
  savedValue,
  onSaveValue,
  startLabel,
  endLabel,
}: SpeechSliderProps) {
  return (
    <Stack fullWidth>
      <RangeSlider
        data-element-id={elementId}
        type="range"
        plainLook
        cursor="pointer"
        className="transparent"
        min={0}
        max={max}
        step={step}
        value={speechSettings?.[settingName] ?? savedValue}
        onChange={(event) =>
          handleChangeSpeechSetting
            ? handleChangeSpeechSetting({ [settingName]: event.target.value })
            : onSaveValue(event.target.value)
        }
      />
      <RangeEndLabels start={startLabel} end={endLabel} />
    </Stack>
  );
}
