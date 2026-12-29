import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { Trans } from "@lingui/react";

import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.tsx";
import type { MouseEvent, ReactNode } from "react";

/** Shown when the login has taken too long and has to start again. */
export function MfaSessionExpiredPanel({
  message,
  onStartOver,
}: {
  message: ReactNode;
  onStartOver: (event: MouseEvent<any>) => void;
}) {
  return (
    <div>
      <WarningAlert>
        <span>{message}</span>
      </WarningAlert>
      <ThemedButton
        data-element-id="login-mfa-start-over-button"
        className="w-full !text-sm !h-11 mt-4"
        theme="slate"
        onClick={onStartOver}
      >
        <Trans id="Start over" />
      </ThemedButton>
    </div>
  );
}
