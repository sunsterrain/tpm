import { Trans } from "@lingui/react";
import { OutputSettingSelect } from "./OutputSettingSelect.jsx";
import { WRITING_STYLES } from "./outputSettingChoices.ts";

export function OutputWritingSettingContainer({ outputStyle, setOutputStyle }) {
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
