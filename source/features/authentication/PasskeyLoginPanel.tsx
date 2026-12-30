import { Trans } from "@lingui/react";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";

import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { Dispatch, MouseEvent, ReactNode, SetStateAction } from "react";
import { Notice } from "../../shared/ui/Notice.tsx";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface PasskeyLoginPanelProps {
  allowRecoveryCode: boolean;
  isPasskeyPending: boolean;
  setMfaErrorMessage: (value: null) => void;
  setShowCodeEntry: Dispatch<SetStateAction<boolean>>;
  mfaErrorMessage: ReactNode;
  signInWithPasskey: () => void;
  onStartOver: (event: MouseEvent<any>) => void;
}

export function PasskeyLoginPanel({
  allowRecoveryCode,
  isPasskeyPending,
  setMfaErrorMessage,
  setShowCodeEntry,
  mfaErrorMessage,
  signInWithPasskey,
  onStartOver,
}: PasskeyLoginPanelProps) {
  return (
    <div data-element-id="login-mfa-passkey-panel" className="flex flex-col gap-2">
      <HelpText>
        <Trans id="Use your passkey to finish logging in." />
      </HelpText>
      {allowRecoveryCode ? (
        <div className="flex flex-col items-start">
          <TextLinkButton
            type="button"
            data-element-id="login-mfa-use-recovery-code-button"
            className="py-2.5 -my-2.5"
            disabled={isPasskeyPending}
            onClick={() => {
              setMfaErrorMessage(null);
              setShowCodeEntry(true);
            }}
          >
            <Trans id="Use a recovery code instead" />
          </TextLinkButton>
        </div>
      ) : null}
      {mfaErrorMessage ? (
        <Notice tone="error" icon={<InlineWarningIcon />} role="alert" className="mt-2">
          {mfaErrorMessage}
        </Notice>
      ) : null}
      <div className="flex flex-col mt-2 gap-2">
        <ThemedButton
          data-element-id="login-mfa-passkey-button"
          theme="slate"
          className="w-full !h-11"
          disabled={isPasskeyPending}
          onClick={() => signInWithPasskey()}
        >
          {isPasskeyPending ? <LoadingSpinner /> : null}
          {mfaErrorMessage ? <Trans id="Try again" /> : <Trans id="Log in with passkey" />}
        </ThemedButton>
        <ThemedButton
          data-element-id="login-mfa-passkey-cancel-button"
          theme="transparent"
          className="w-full !h-11"
          disabled={isPasskeyPending}
          onClick={onStartOver}
        >
          <Trans id="Cancel" />
        </ThemedButton>
      </div>
    </div>
  );
}
