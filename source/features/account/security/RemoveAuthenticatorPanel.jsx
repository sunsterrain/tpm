import { RemoveMethodPanel } from "./RemoveMethodPanel.jsx";
import { Trans, useLingui } from "@lingui/react";

/** Asks to confirm removing the authenticator app. */
export function RemoveAuthenticatorPanel({ ...props }) {
  const { _: translate } = useLingui();
  return (
    <RemoveMethodPanel
      elementID="user-security-remove-authenticator"
      proofFormElementID="user-security-remove-authenticator-proof-form"
      title={<Trans id="6cnTsp" /* Remove the authenticator app? */ />}
      description={
        <Trans
          id="hHcHgR" /* You won't be able to log in with codes from it. Your passkeys and recovery codes keep work... */
        />
      }
      confirmLabel={translate({ id: "OH33zi" /* Remove authenticator app */ })}
      hasAuthenticator={true}
      {...props}
    />
  );
}
