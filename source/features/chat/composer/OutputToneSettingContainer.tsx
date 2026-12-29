import { Trans } from "@lingui/react";
import { OutputSettingSelect } from "./OutputSettingSelect.tsx";
import { OUTPUT_TONES } from "./outputSettingChoices.ts";

interface OutputToneSettingContainerProps {
  outputTone: string | number | string[];
  setOutputTone: (value: string) => void;
}

export function OutputToneSettingContainer({
  outputTone,
  setOutputTone,
}: OutputToneSettingContainerProps) {
  return (
    <OutputSettingSelect
      elementIdPrefix="output-tone-setting"
      label={<Trans id="uAQyzk" /* Tone */ />}
      value={outputTone}
      onChange={setOutputTone}
      options={OUTPUT_TONES}
    />
  );
}
