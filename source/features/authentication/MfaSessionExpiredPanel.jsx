import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { WARNING_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.ts";

import { Trans } from "@lingui/react";

import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.jsx";

/** Shown when the login has taken too long and has to start again. */
export function MfaSessionExpiredPanel({ message, onStartOver }) {
  return (
    <div>
      <WarningAlert className={joinClassNames(WARNING_NOTICE_CLASS)}>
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
