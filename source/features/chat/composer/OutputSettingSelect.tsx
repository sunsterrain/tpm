import { Trans } from "@lingui/react";
import { Column } from "../../../shared/ui/Column.tsx";
import { DarkSelectField } from "../ui/DarkSelectField.tsx";
import { OutputSettingLabel } from "./OutputSettingLabel.tsx";
import type { ReactNode } from "react";

interface OutputSettingSelectProps {
  elementIdPrefix: string;
  label: ReactNode;
  value: string | number | string[];
  onChange: (value: string) => void;
  options: { value: string; label: { id: string } }[];
}

/** One output setting: its title with Reset, and a list that starts with "Default". */
export function OutputSettingSelect({
  elementIdPrefix,
  label,
  value,
  onChange,
  options,
}: OutputSettingSelectProps) {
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
