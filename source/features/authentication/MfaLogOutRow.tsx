import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { Trans } from "@lingui/react";
import { Row } from "../../shared/ui/Row.tsx";
import type { MouseEventHandler } from "react";

interface MfaLogOutRowProps {
  isSigningOut: boolean;
  onLogOut: MouseEventHandler<HTMLButtonElement>;
}

/** Log out link at the bottom of the "two-factor required" screens. */
export function MfaLogOutRow({ isSigningOut, onLogOut }: MfaLogOutRowProps) {
  return (
    <Row mt="4" justify="end" align="none">
      <TextLinkButton
        type="button"
        data-element-id="mfa-required-log-out-button"
        py="2.5"
        my="-2.5"
        disabled={isSigningOut}
        onClick={onLogOut}
      >
        {isSigningOut ? <LoadingSpinner /> : null}
        <Trans id="FgAxTj" /* Log out */ />
      </TextLinkButton>
    </Row>
  );
}
