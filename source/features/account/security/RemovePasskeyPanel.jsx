import { RemoveMethodPanel } from "./RemoveMethodPanel.jsx";
import { Trans, useLingui } from "@lingui/react";

/** Asks to confirm removing one passkey. */
export function RemovePasskeyPanel({ passkey, ...props }) {
  const { _: translate } = useLingui();
  return (
    <RemoveMethodPanel
      elementID="user-security-remove-passkey"
      proofFormElementID="user-security-remove-passkey-code-form"
      title={<Trans id="wQUy6Y" /* Remove "{0}"? */ values={{ 0: passkey.name }} />}
      titleClassName="break-words"
      description={
        <Trans
          id="AqVzP6" /* You won't be able to log in with this passkey. Your other two-factor methods keep working. */
        />
      }
      confirmLabel={translate({ id: "IGepJ3" /* Remove passkey */ })}
      {...props}
    />
  );
}
