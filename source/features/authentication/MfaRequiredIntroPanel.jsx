import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { MUTED_TEXT_CLASS } from "../../shared/ui/AccountFormStyles.ts";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { MfaShieldIcon } from "./ui/MfaShieldIcon.jsx";
import { WrappingDialogTitle } from "./ui/WrappingDialogTitle.jsx";

/** First screen for someone who has to set up two-factor sign-in. */
export function MfaRequiredIntroPanel({
  heading,
  workspaceLabel,
  canAddPasskeyHere,
  hasLoadedStatus,
  onSetUp,
  logOutRow,
}) {
  return (
    <div data-element-id="mfa-required-intro-panel">
      <MfaShieldIcon aria-hidden="true" />
      <WrappingDialogTitle as="h2">{heading}</WrappingDialogTitle>
      <Paragraph mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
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
