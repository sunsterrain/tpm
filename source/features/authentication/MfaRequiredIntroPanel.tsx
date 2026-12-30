import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";

import { MfaShieldIcon } from "./ui/MfaShieldIcon.tsx";
import { WrappingDialogTitle } from "./ui/WrappingDialogTitle.tsx";
import type { MouseEvent, ReactNode } from "react";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface MfaRequiredIntroPanelProps {
  heading: ReactNode;
  workspaceLabel: string;
  canAddPasskeyHere: boolean;
  hasLoadedStatus: boolean;
  onSetUp: (event: MouseEvent<any>) => void;
  logOutRow: ReactNode;
}

/** First screen for someone who has to set up two-factor sign-in. */
export function MfaRequiredIntroPanel({
  heading,
  workspaceLabel,
  canAddPasskeyHere,
  hasLoadedStatus,
  onSetUp,
  logOutRow,
}: MfaRequiredIntroPanelProps) {
  return (
    <div data-element-id="mfa-required-intro-panel">
      <MfaShieldIcon aria-hidden="true" />
      <WrappingDialogTitle as="h2">{heading}</WrappingDialogTitle>
      <HelpText className="mt-1">
        {canAddPasskeyHere ? (
          <Trans
            id="Set it up to keep using {workspaceLabel}. Use a passkey or an authenticator app. It takes about 2 minutes."
            values={{
              workspaceLabel,
            }}
          />
        ) : (
          <Trans
            id="Set it up to keep using {workspaceLabel}. With an authenticator app, it takes about 2 minutes."
            values={{
              workspaceLabel,
            }}
          />
        )}
      </HelpText>
      <ThemedButton
        data-element-id="mfa-required-set-up-button"
        className="w-full mt-5"
        disabled={!hasLoadedStatus}
        onClick={onSetUp}
      >
        <Trans id="Set up 2FA" />
      </ThemedButton>
      {logOutRow}
    </div>
  );
}
