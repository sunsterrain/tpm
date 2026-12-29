import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { OutputSettingSelect } from "./OutputSettingSelect.tsx";
import { OUTPUT_FORMATS } from "./outputSettingChoices.ts";

interface OutputFormatSettingsProps {
  outputFormat: string | number | string[];
  setOutputFormat: (value: string) => void;
}

export function OutputFormatSettings({ outputFormat, setOutputFormat }: OutputFormatSettingsProps) {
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
