import { Column } from "../../shared/ui/Column.tsx";
import { MutedText } from "../../shared/ui/MutedText.tsx";
import { Trans } from "@lingui/react";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { Dispatch, MouseEvent, ReactNode, SetStateAction } from "react";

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
    <Column data-element-id="login-mfa-passkey-panel" gap="2">
      <MutedText as="p">
        <Trans id="5yiTFj" /* Use your passkey to finish logging in. */ />
      </MutedText>
      {allowRecoveryCode ? (
        <Column align="start">
          <TextLinkButton
            type="button"
            data-element-id="login-mfa-use-recovery-code-button"
            py="2.5"
            my="-2.5"
            disabled={isPasskeyPending}
            onClick={() => {
              setMfaErrorMessage(null);
              setShowCodeEntry(true);
            }}
          >
            <Trans id="8wYUzl" /* Use a recovery code instead */ />
          </TextLinkButton>
        </Column>
      ) : null}
      {mfaErrorMessage ? (
        <Row role="alert" align="start" gap="2" mt="2" surface="errorNotice">
          <InlineWarningIcon />
          <Stack minZero grow>
            {mfaErrorMessage}
          </Stack>
        </Row>
      ) : null}
      <Column mt="2" gap="2">
        <ThemedButton
          data-element-id="login-mfa-passkey-button"
          theme="slate"
          fullWidth
          height="11"
          disabled={isPasskeyPending}
          onClick={() => signInWithPasskey()}
        >
          {isPasskeyPending ? <LoadingSpinner /> : null}
          {mfaErrorMessage ? (
            <Trans id="KDw4GX" /* Try again */ />
          ) : (
            <Trans id="Zdaw40" /* Log in with passkey */ />
          )}
        </ThemedButton>
        <ThemedButton
          data-element-id="login-mfa-passkey-cancel-button"
          theme="transparent"
          fullWidth
          height="11"
          disabled={isPasskeyPending}
          onClick={onStartOver}
        >
          <Trans id="dEgA5A" /* Cancel */ />
        </ThemedButton>
      </Column>
    </Column>
  );
}
