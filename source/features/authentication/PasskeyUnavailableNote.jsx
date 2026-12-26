import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { MUTED_TEXT_CLASS } from "../../shared/ui/AccountFormStyles.js";

import { Trans } from "@lingui/react";

import { Paragraph } from "../../shared/ui/Paragraph.jsx";

/** Explains why the only method on the account, a passkey, can't be used here. */
export function PasskeyUnavailableNote({ hasPasskeySupport }) {
  return (
    <Paragraph
      data-element-id="login-mfa-passkey-unavailable-note"
      mb="3"
      className={joinClassNames(MUTED_TEXT_CLASS)}
    >
      {hasPasskeySupport ? (
        <Trans
          id="K-21O5" /* Your passkey doesn't work at this web address. Log in at the address where you added it, o... */
        />
      ) : (
        <Trans
          id="pdEuQi" /* Passkeys don't work in this browser or app. Open your workspace in Chrome, Safari, Edge or... */
        />
      )}
    </Paragraph>
  );
}
