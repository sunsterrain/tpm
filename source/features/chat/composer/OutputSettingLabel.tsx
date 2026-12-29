import { Trans } from "@lingui/react";
import { StatusDot } from "../../../shared/ui/StatusDot.tsx";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import { NameFieldLabel } from "../ui/NameFieldLabel.tsx";
import type { MouseEventHandler, ReactNode } from "react";

interface OutputSettingLabelProps {
  elementIdPrefix: string;
  label: ReactNode;
  isChanged: boolean;
  onReset: MouseEventHandler<HTMLButtonElement>;
}

/** Title of one output setting, with a dot and a Reset link while it is changed. */
export function OutputSettingLabel({
  elementIdPrefix,
  label,
  isChanged,
  onReset,
}: OutputSettingLabelProps) {
  return (
    <NameFieldLabel data-element-id={`${elementIdPrefix}-title`} label={label}>
      {isChanged ? (
        <>
          <StatusDot tone="attention" />
          <LinkButton
            data-element-id={`${elementIdPrefix}-reset-button`}
            onClick={onReset}
            weight="semibold"
            scale="sm"
          >
            <Trans id="OfhWJH" /* Reset */ />
          </LinkButton>
        </>
      ) : null}
    </NameFieldLabel>
  );
}
