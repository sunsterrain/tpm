import { Column } from "../../shared/ui/Column.jsx";
import { MutedText } from "../../shared/ui/MutedText.jsx";
import { Trans } from "@lingui/react";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { ERROR_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.ts";
import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";

export function PasskeyLoginPanel({
  allowRecoveryCode,
  isPasskeyPending,
  setMfaErrorMessage,
  setShowCodeEntry,
  mfaErrorMessage,
  signInWithPasskey,
  onStartOver,
}) {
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
            className="-my-2.5 py-2.5"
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
        <Row
          role="alert"
          align="start"
          gap="2"
          mt="2"
          className={joinClassNames(ERROR_NOTICE_CLASS)}
        >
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
