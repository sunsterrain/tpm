import { Trans } from "@lingui/react";
import { OutputSettingSelect } from "./OutputSettingSelect.tsx";
import { WRITING_STYLES } from "./outputSettingChoices.ts";

interface OutputWritingSettingContainerProps {
  outputStyle: string | number | string[];
  setOutputStyle: (value: string) => void;
}

export function OutputWritingSettingContainer({
  outputStyle,
  setOutputStyle,
}: OutputWritingSettingContainerProps) {
  return (
    <OutputSettingSelect
      elementIdPrefix="output-writing-setting"
      label={<Trans id="R2ZXpR" /* Writing Style */ />}
      value={outputStyle}
      onChange={setOutputStyle}
      options={WRITING_STYLES}
    />
  );
}
