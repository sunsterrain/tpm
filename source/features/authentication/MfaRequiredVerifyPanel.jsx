import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { MfaProofFields } from "../account/MfaProofFields.jsx";
import { MUTED_TEXT_CLASS } from "../../shared/ui/AccountFormStyles.ts";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { useLingui, Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { MfaShieldIcon } from "./ui/MfaShieldIcon.jsx";
import { WrappingDialogTitle } from "./ui/WrappingDialogTitle.jsx";
import { TransMutedText } from "./MfaRequiredElements.jsx";

/** Asks for a passkey, an authenticator code or a recovery code before the app opens. */
export function MfaRequiredVerifyPanel({
  heading,
  workspaceLabel,
  activeMethod,
  hasLoadedStatus,
  hasAuthenticator,
  canUsePasskey,
  passkeysSupported,
  passkeyIsOnAnotherDevice,
  onMethodChange,
  onVerify,
  isLoading,
  error,
  logOutRow,
}) {
  const { _: translate } = useLingui();
  return (
    <div data-element-id="mfa-required-verify-panel">
      <MfaShieldIcon aria-hidden="true" />
      <WrappingDialogTitle as="h2">{heading}</WrappingDialogTitle>
      <Paragraph mb="4" mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
        {hasLoadedStatus ? (
          activeMethod === "passkey" ? (
            <Trans id="hxKpuw" /* Use your passkey to continue. */ />
          ) : activeMethod === "recovery_code" ? (
            <Trans id="Cdqn2p" /* Enter one of your recovery codes to continue. */ />
          ) : (
            <Trans
              id="rgS32K" /* Enter the 6-digit code from your authenticator app to continue. */
            />
          )
        ) : null}
      </Paragraph>
      {hasLoadedStatus ? (
        <MfaProofFields
          data-element-id="mfa-required-verify-form"
          submitLabel={translate({
            id: "xGVfLh" /* Continue */,
          })}
          showHelp={false}
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskey}
          onMethodChange={onMethodChange}
          fullWidthSubmit={true}
          onSubmit={onVerify}
          loading={isLoading}
          error={error}
        />
      ) : (
        <CenteredRow
          role="status"
          aria-label={translate({
            id: "yQE2r9" /* Loading */,
          })}
          className="min-h-[8rem]"
        >
          <LoadingSpinner />
        </CenteredRow>
      )}
      {passkeyIsOnAnotherDevice ? (
        <Paragraph
          data-element-id="mfa-required-passkey-elsewhere-note"
          mt="4"
          className={joinClassNames(MUTED_TEXT_CLASS)}
        >
          {passkeysSupported ? (
            <Trans
              id="UwgguB"
              /* Your passkey doesn't work here. Open {workspaceLabel} at the web address where you added i... */ values={{
                workspaceLabel,
              }}
            />
          ) : (
            <Trans
              id="60xVyt"
              /* Passkeys don't work in this browser or app. Open {workspaceLabel} in Chrome, Safari, Edge... */ values={{
                workspaceLabel,
              }}
            />
          )}
        </Paragraph>
      ) : null}
      {hasLoadedStatus && activeMethod === "recovery_code" ? (
        <TransMutedText as="p">
          <Trans
            id="BQbOTn"
            /* If you've lost your recovery codes too, ask an admin of {workspaceLabel} to reset your 2FA... */ values={{
              workspaceLabel,
            }}
          />
        </TransMutedText>
      ) : null}
      {logOutRow}
    </div>
  );
}
