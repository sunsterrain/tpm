import { Trans } from "@lingui/react";
import { OutputSettingSelect } from "./OutputSettingSelect.jsx";
import { OUTPUT_TONES } from "./outputSettingChoices.ts";

export function OutputToneSettingContainer({ outputTone, setOutputTone }) {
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
