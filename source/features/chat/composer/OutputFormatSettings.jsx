import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { OutputSettingSelect } from "./OutputSettingSelect.jsx";
import { OUTPUT_FORMATS } from "./outputSettingChoices.js";

export function OutputFormatSettings({ outputFormat, setOutputFormat }) {
  return (
    <OutputSettingSelect
      elementIdPrefix="output-format-setting"
      label={<Trans id="kUi10t" /* Output format */ />}
      value={outputFormat}
      onChange={setOutputFormat}
      options={OUTPUT_FORMATS.map(({ instruction, label }) => ({
        value: i18n._(instruction),
        label,
      }))}
    />
  );
}
