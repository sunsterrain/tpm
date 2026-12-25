import { LowRecoveryCodesPanel } from "./LowRecoveryCodesPanel.jsx";
import { PasskeyLoginPanel } from "./PasskeyLoginPanel.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { MFA_EXPIRED_ERRORS } from "./authenticationConstants.js";
import { requestMfaEndpoint } from "./requestMfaEndpoint.js";
import {
  MfaCodeForm,
  isPasskeySupported,
  getMfaErrorMessage,
  getPasskeyErrorCode,
  MFA_OPEN_SECURITY_SESSION_KEY,
  LOW_RECOVERY_CODES_THRESHOLD,
} from "./MfaVerificationForm.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  MUTED_TEXT_CLASS,
  WARNING_NOTICE_CLASS,
  LINK_BUTTON_CLASS,
} from "../../shared/ui/AccountFormStyles.js";
import { FormTitle } from "../../shared/ui/FormTitle.jsx";

import { useLingui, Trans } from "@lingui/react";
import { startAuthentication } from "@simplewebauthn/browser";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Row } from "../../shared/ui/Row.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { LoginMfaSupportEmailLink } from "./LoginMfaSupportEmailLink.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.jsx";

import { TrustShieldIcon } from "./ui/TrustShieldIcon.jsx";
import { MfaLostAccessHelp } from "./MfaLoginElements.jsx";

function LostAccessHelpMessage({
  lostAccessHelp,
  hasLostAccessHelp,
  isRecoveryCodeEvent,
  adminContactEmail,
  workspaceName,
}) {
  if (lostAccessHelp === "support")
    return isRecoveryCodeEvent ? (
      <Trans
        id="m5F5Wx"
        /* As the workspace owner, if you've lost your recovery codes too, contact TypingMind support... */ components={{
          0: <LoginMfaSupportEmailLink href="mailto:support@typingmind.com" />,
        }}
      />
    ) : (
      <Trans
        id="kKArvs"
        /* Lost access? As the workspace owner, contact TypingMind support at <0>support@typingmind.c... */ components={{
          0: <LoginMfaSupportEmailLink href="mailto:support@typingmind.com" />,
        }}
      />
    );
  const adminContact = adminContactEmail ? (
    hasLostAccessHelp ? (
      <TextLink
        data-element-id="login-mfa-admin-email-link"
        variant="linkSoft"
        weight="medium"
        className="break-words"
        href={`mailto:${adminContactEmail}`}
      >
        {adminContactEmail}
      </TextLink>
    ) : (
      <span className="break-words">{adminContactEmail}</span>
    )
  ) : null;
  if (isRecoveryCodeEvent) {
    if (adminContact && workspaceName) {
      return (
        <Trans
          id="VcZHlU"
          /* If you've lost your recovery codes too, ask an admin of {workspaceName} to reset your 2FA:... */ values={{
            workspaceName,
            adminContact,
          }}
        />
      );
    }
    if (workspaceName) {
      return (
        <Trans
          id="o70OqX"
          /* If you've lost your recovery codes too, ask an admin of {workspaceName} to reset your 2FA. */ values={{
            workspaceName,
          }}
        />
      );
    }
    return (
      <Trans
        id="yiBZ1l" /* If you've lost your recovery codes too, ask your workspace admin to reset your 2FA. */
      />
    );
  }
  if (adminContact && workspaceName) {
    return (
      <Trans
        id="Uee1f0"
        /* Lost access? Ask an admin of {workspaceName} to reset your 2FA: {adminContact} */ values={{
          workspaceName,
          adminContact,
        }}
      />
    );
  }
  if (workspaceName) {
    return (
      <Trans
        id="qLT4Vz"
        /* Lost access? Ask an admin of {workspaceName} to reset your 2FA. */ values={{
          workspaceName,
        }}
      />
    );
  }
  return <Trans id="_dz42L" /* Lost access? Ask your workspace admin to reset your 2FA. */ />;
}

export function MfaLogin({
  workspaceName,
  adminContactEmail,
  methods,
  onRefreshMethods,
  lostAccessHelp,
  onVerified,
  onStartOver,
}) {
  const { _: translate } = useLingui();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isSessionExpired, setIsSessionExpired] = useState(false);
  const [json, setJson] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const allowAuthenticator = !methods || methods.includes("totp");
  const [event, setEvent] = useState(allowAuthenticator ? "totp" : "recovery_code");
  const allowRecoveryCode = !methods || methods.includes("recovery_code");
  const [showCodeEntry, setShowCodeEntry] = useState(allowAuthenticator);
  const [hasPasskeySupport, setHasPasskeySupport] = useState(false);
  const [isPasskeySupportChecked, setIsPasskeySupportChecked] = useState(false);
  const [isPasskeyPending, setIsPasskeyPending] = useState(false);
  const [mfaErrorMessage, setMfaErrorMessage] = useState(null);
  useMountEffect(() => {
    const canUsePasskey = isPasskeySupported();
    setHasPasskeySupport(canUsePasskey);
    setIsPasskeySupportChecked(true);
    if (canUsePasskey && !allowAuthenticator && methods?.includes("passkey")) {
      signInWithPasskey({
        isAutomatic: true,
      });
    }
  });
  const canUsePasskey = hasPasskeySupport && !!methods?.includes("passkey");
  const prefersPasskey = canUsePasskey && !allowAuthenticator;
  const showPasskeyOnly = prefersPasskey && !showCodeEntry;
  const lacksPasskeySupport = isPasskeySupportChecked && !allowAuthenticator && !canUsePasskey;
  const updateSessionExpired = ({ json }) => {
    setIsSessionExpired(MFA_EXPIRED_ERRORS.includes(json?.error));
  };
  const signInWithPasskey = async ({ isAutomatic = false } = {}) => {
    let passkeyResponse;
    setIsPasskeyPending(true);
    setMfaErrorMessage(null);
    setErrorMessage(null);
    const pathBody = await requestMfaEndpoint({
      path: "/login/passkey-options",
      body: {},
    });
    if (!pathBody.ok) {
      setIsPasskeyPending(false);
      setMfaErrorMessage(
        getMfaErrorMessage({
          json: pathBody.json,
        }),
      );
      updateSessionExpired({
        json: pathBody.json,
      });
      if (pathBody.json?.error === "passkey_unavailable_here") {
        await onRefreshMethods?.();
      }
      return;
    }
    try {
      passkeyResponse = await startAuthentication({
        optionsJSON: pathBody.json.options,
      });
    } catch (error) {
      console.error(error);
      setIsPasskeyPending(false);
      const passkeyErrorCode = getPasskeyErrorCode(error);
      if (!(isAutomatic && passkeyErrorCode.error === "passkey_cancelled")) {
        setMfaErrorMessage(
          getMfaErrorMessage({
            json: passkeyErrorCode,
          }),
        );
      }
      return;
    }
    const { ok, json } = await requestMfaEndpoint({
      path: "/login/verify",
      body: {
        method: "passkey",
        credential: passkeyResponse,
      },
    });
    if (!ok) {
      setIsPasskeyPending(false);
      setMfaErrorMessage(
        getMfaErrorMessage({
          json,
        }),
      );
      updateSessionExpired({
        json,
      });
      if (json?.error === "passkey_not_verified") {
        await onRefreshMethods?.();
      }
      return;
    }
    onVerified(json);
  };
  const isRecoveryCodeEvent = event === "recovery_code" && !showPasskeyOnly;
  const hasLostAccessHelp = !!lostAccessHelp;
  const handleSubmit = async ({ method, code }) => {
    setLoading(true);
    setErrorMessage(null);
    setMfaErrorMessage(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "/login/verify",
      body: {
        method,
        code,
      },
    });
    if (!ok) {
      setErrorMessage(
        getMfaErrorMessage({
          json,
          method,
        }),
      );
      setIsSessionExpired(MFA_EXPIRED_ERRORS.includes(json?.error));
      setLoading(false);
      return;
    }
    const recoveryCodesRemaining = json.recoveryCodesRemaining;
    if (typeof recoveryCodesRemaining == "number") {
      setLoading(false);
      setJson({
        ...json,
        recoveryCodesRemaining,
      });
      return;
    }
    onVerified(json);
  };
  const verifySecondFactor = ({ getNewCodes }) => {
    setIsVerifying(true);
    if (getNewCodes) {
      window.sessionStorage.setItem(MFA_OPEN_SECURITY_SESSION_KEY, "newCodes");
    }
    if (getNewCodes && window.location.pathname.startsWith("/admin")) {
      window.location.assign("/");
    } else {
      onVerified(json);
    }
  };
  if (json) {
    const recoveryCodesRemaining = json.recoveryCodesRemaining;
    const isRunningLowOnRecoveryCodes = recoveryCodesRemaining <= LOW_RECOVERY_CODES_THRESHOLD;
    return (
      <LowRecoveryCodesPanel
        recoveryCodesRemaining={recoveryCodesRemaining}
        isRunningLowOnRecoveryCodes={isRunningLowOnRecoveryCodes}
        isDisabled={isVerifying}
        updateIsDisabled={verifySecondFactor}
      />
    );
  }
  return (
    <Stack data-element-id="login-mfa-panel" my="4">
      <Row mb="4" align="start" gap="3">
        <TrustShieldIcon aria-hidden="true" />
        <FormTitle>
          <Trans id="EIU345" /* Two-factor authentication */ />
        </FormTitle>
      </Row>
      {isSessionExpired ? (
        <div>
          <WarningAlert className={joinClassNames(WARNING_NOTICE_CLASS)}>
            <span>{errorMessage || mfaErrorMessage}</span>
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
      ) : allowAuthenticator || isPasskeySupportChecked ? (
        showPasskeyOnly ? (
          <PasskeyLoginPanel
            allowRecoveryCode={allowRecoveryCode}
            isPasskeyPending={isPasskeyPending}
            setMfaErrorMessage={setMfaErrorMessage}
            setShowCodeEntry={setShowCodeEntry}
            mfaErrorMessage={mfaErrorMessage}
            signInWithPasskey={signInWithPasskey}
            onStartOver={onStartOver}
          />
        ) : (
          <>
            {lacksPasskeySupport ? (
              <Paragraph
                data-element-id="login-mfa-passkey-unavailable-note"
                mb="3"
                className={joinClassNames(MUTED_TEXT_CLASS)}
              >
                {hasPasskeySupport ? (
                  <Trans
                    id="K-21O5" /* Your passkey doesn't work at this web address. Log in at the address where you added it, o... */
                  />
                ) : (
                  <Trans
                    id="pdEuQi" /* Passkeys don't work in this browser or app. Open your workspace in Chrome, Safari, Edge or... */
                  />
                )}
              </Paragraph>
            ) : null}
            <MfaCodeForm
              data-element-id="login-mfa-form"
              submitLabel={translate({
                id: "sQia9P" /* Log in */,
              })}
              showHelp={false}
              allowRecoveryCode={allowRecoveryCode}
              allowAuthenticator={allowAuthenticator}
              onMethodChange={(event) => {
                setEvent(event);
                setMfaErrorMessage(null);
              }}
              submitTheme="slate"
              fullWidthSubmit={true}
              onSubmit={handleSubmit}
              onCancel={onStartOver}
              extraMethodAction={
                canUsePasskey && (event === "totp" || !allowAuthenticator) ? (
                  <Button
                    type="button"
                    data-element-id="login-mfa-use-passkey-button"
                    layout="inlineRow"
                    gap="2"
                    padding="y1"
                    className={joinClassNames(LINK_BUTTON_CLASS)}
                    disabled={loading || isPasskeyPending}
                    onClick={() => {
                      if (prefersPasskey) {
                        setErrorMessage(null);
                        setShowCodeEntry(false);
                        return;
                      }
                      signInWithPasskey();
                    }}
                  >
                    {isPasskeyPending ? <LoadingSpinner /> : null}
                    <Trans id="IPYRha" /* Use a passkey instead */ />
                  </Button>
                ) : null
              }
              loading={loading}
              disabled={isPasskeyPending}
              error={errorMessage || mfaErrorMessage}
              key={showCodeEntry ? "code" : "initial"}
            />
          </>
        )
      ) : (
        <div data-element-id="login-mfa-checking-methods" className="min-h-[9rem]" />
      )}
      {!isSessionExpired && (hasLostAccessHelp || isRecoveryCodeEvent) ? (
        <MfaLostAccessHelp as="p" data-element-id="login-mfa-lost-access-help">
          <LostAccessHelpMessage
            lostAccessHelp={lostAccessHelp}
            hasLostAccessHelp={hasLostAccessHelp}
            isRecoveryCodeEvent={isRecoveryCodeEvent}
            adminContactEmail={adminContactEmail}
            workspaceName={workspaceName}
          />
        </MfaLostAccessHelp>
      ) : null}
    </Stack>
  );
}
