import { Trans } from "@lingui/react";
import { StatusDot } from "../../../shared/ui/StatusDot.jsx";
import { LinkButton } from "../../../shared/ui/LinkButton.jsx";
import { NameFieldLabel } from "../ui/NameFieldLabel.jsx";

/** Title of one output setting, with a dot and a Reset link while it is changed. */
export function OutputSettingLabel({ elementIdPrefix, label, isChanged, onReset }) {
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
