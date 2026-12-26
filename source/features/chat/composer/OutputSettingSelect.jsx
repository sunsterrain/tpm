import { Trans } from "@lingui/react";
import { Column } from "../../../shared/ui/Column.jsx";
import { DarkSelectField } from "../ui/DarkSelectField.jsx";
import { OutputSettingLabel } from "./OutputSettingLabel.jsx";

/** One output setting: its title with Reset, and a list that starts with "Default". */
export function OutputSettingSelect({ elementIdPrefix, label, value, onChange, options }) {
  return (
    <Column data-element-id={`${elementIdPrefix}-container`} gapY="1">
      <OutputSettingLabel
        elementIdPrefix={elementIdPrefix}
        label={label}
        isChanged={value !== ""}
        onReset={() => onChange("")}
      />
      <DarkSelectField
        data-element-id={`${elementIdPrefix}-options`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">
          <Trans id="ovBPCi" /* Default */ />
        </option>
        {options.map((option) => (
          <option key={option.label.id} value={option.value}>
            <Trans {...option.label} />
          </option>
        ))}
      </DarkSelectField>
    </Column>
  );
}
