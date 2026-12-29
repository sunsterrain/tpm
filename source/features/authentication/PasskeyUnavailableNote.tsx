import { Trans } from "@lingui/react";

/** Explains why the only method on the account, a passkey, can't be used here. */
export function PasskeyUnavailableNote({ hasPasskeySupport }: { hasPasskeySupport: boolean }) {
  return (
    <p
      data-element-id="login-mfa-passkey-unavailable-note"
      className="mb-3 text-sm text-slate-600 dark:text-slate-400"
    >
      {hasPasskeySupport ? (
        <Trans id="Your passkey doesn't work at this web address. Log in at the address where you added it, or enter a recovery code." />
      ) : (
        <Trans id="Passkeys don't work in this browser or app. Open your workspace in Chrome, Safari, Edge or Firefox, or enter a recovery code." />
      )}
    </p>
  );
}
