import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";

import { Trans } from "@lingui/react";

import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.jsx";

/** Shown when the login has taken too long and has to start again. */
export function MfaSessionExpiredPanel({ message, onStartOver }) {
  return (
    <div>
      <WarningAlert>
        <span>{message}</span>
      </WarningAlert>
      <ThemedButton
        data-element-id="login-mfa-start-over-button"
        fullWidth
        text="sm"
        height="11"
        mt="4"
        theme="slate"
        onClick={onStartOver}
      >
        <Trans id="i88wdJ" /* Start over */ />
      </ThemedButton>
    </div>
  );
}
