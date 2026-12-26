import { Stack } from "../../shared/ui/Stack.jsx";
import { RangeSlider } from "../../shared/ui/RangeSlider.jsx";
import { RangeEndLabels } from "./ui/RangeEndLabels.jsx";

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
}) {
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
