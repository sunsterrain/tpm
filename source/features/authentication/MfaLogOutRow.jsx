import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.jsx";
import { Trans } from "@lingui/react";
import { Row } from "../../shared/ui/Row.jsx";

/** Log out link at the bottom of the "two-factor required" screens. */
export function MfaLogOutRow({ isSigningOut, onLogOut }) {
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
