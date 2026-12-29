import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { MfaShieldIcon } from "./ui/MfaShieldIcon.tsx";
import { WrappingDialogTitle } from "./ui/WrappingDialogTitle.tsx";
import type { MouseEvent, ReactNode } from "react";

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
      <Paragraph mt="1" look="muted">
        {canAddPasskeyHere ? (
          <Trans
            id="uiB1qy"
            /* Set it up to keep using {workspaceLabel}. Use a passkey or an authenticator app. It takes... */ values={{
              workspaceLabel,
            }}
          />
        ) : (
          <Trans
            id="H8qvcU"
            /* Set it up to keep using {workspaceLabel}. With an authenticator app, it takes about 2 minu... */ values={{
              workspaceLabel,
            }}
          />
        )}
      </Paragraph>
      <ThemedButton
        data-element-id="mfa-required-set-up-button"
        fullWidth
        mt="5"
        disabled={!hasLoadedStatus}
        onClick={onSetUp}
      >
        <Trans id="TqD3H5" /* Set up 2FA */ />
      </ThemedButton>
      {logOutRow}
    </div>
  );
}
