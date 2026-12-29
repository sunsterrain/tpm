import { Box } from "../../shared/ui/Box.tsx";
import { LowRecoveryCodesPanel } from "./LowRecoveryCodesPanel.tsx";
import { PasskeyLoginPanel } from "./PasskeyLoginPanel.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { MFA_EXPIRED_ERRORS } from "./authenticationConstants.ts";
import { requestMfaEndpoint } from "./requestMfaEndpoint.ts";
import {
  MfaCodeForm,
  isPasskeySupported,
  getMfaErrorMessage,
  getPasskeyErrorCode,
  MFA_OPEN_SECURITY_SESSION_KEY,
  LOW_RECOVERY_CODES_THRESHOLD,
} from "./MfaVerificationForm.tsx";
import { FormTitle } from "../../shared/ui/FormTitle.tsx";
import { LostAccessHelpMessage } from "./LostAccessHelpMessage.tsx";
import { PasskeyUnavailableNote } from "./PasskeyUnavailableNote.tsx";
import { MfaSessionExpiredPanel } from "./MfaSessionExpiredPanel.tsx";

import { useLingui, Trans } from "@lingui/react";
import { startAuthentication } from "@simplewebauthn/browser";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";

import { Row } from "../../shared/ui/Row.tsx";
import { Button } from "../../shared/ui/Button.tsx";

import { TrustShieldIcon } from "./ui/TrustShieldIcon.tsx";
import { MfaLostAccessHelp } from "./MfaLoginElements.tsx";
import type { MouseEvent, ReactNode } from "react";

interface MfaLoginProps {
  workspaceName: string;
  adminContactEmail: ReactNode;
  methods: any[];
  onRefreshMethods: () => void;
  lostAccessHelp: any;
  onVerified: (event: any) => void;
  onStartOver: (event: MouseEvent<any>) => void;
}

export function MfaLogin({
  workspaceName,
  adminContactEmail,
  methods,
  onRefreshMethods,
  lostAccessHelp,
  onVerified,
  onStartOver,
}: MfaLoginProps) {
  const { _: translate } = useLingui();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSessionExpired, setIsSessionExpired] = useState(false);
  const [verifiedLogin, setVerifiedLogin] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const allowAuthenticator = !methods || methods.includes("totp");
  const [activeMethod, setActiveMethod] = useState(allowAuthenticator ? "totp" : "recovery_code");
  const allowRecoveryCode = !methods || methods.includes("recovery_code");
  const [showCodeEntry, setShowCodeEntry] = useState(allowAuthenticator);
  const [hasPasskeySupport, setHasPasskeySupport] = useState(false);
  const [isPasskeySupportChecked, setIsPasskeySupportChecked] = useState(false);
  const [isPasskeyPending, setIsPasskeyPending] = useState(false);
  const [mfaErrorMessage, setMfaErrorMessage] = useState<string | null>(null);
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
  const updateSessionExpired = ({ json }: { json: any }) => {
    setIsSessionExpired(MFA_EXPIRED_ERRORS.includes(json?.error));
  };
  const signInWithPasskey = async ({ isAutomatic = false }: { isAutomatic?: boolean } = {}) => {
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
      setMfaErrorMessage(getMfaErrorMessage({ json: pathBody.json }));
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
        setMfaErrorMessage(getMfaErrorMessage({ json: passkeyErrorCode }));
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
  const isRecoveryCodeEvent = activeMethod === "recovery_code" && !showPasskeyOnly;
  const hasLostAccessHelp = !!lostAccessHelp;
  const verifyCode = async ({ method, code }: { method?: string; code?: string }) => {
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
      setVerifiedLogin({
        ...json,
        recoveryCodesRemaining,
      });
      return;
    }
    onVerified(json);
  };
  const finishLogin = ({ getNewCodes }: { getNewCodes?: boolean }) => {
    setIsVerifying(true);
    if (getNewCodes) {
      window.sessionStorage.setItem(MFA_OPEN_SECURITY_SESSION_KEY, "newCodes");
    }
    if (getNewCodes && window.location.pathname.startsWith("/admin")) {
      window.location.assign("/");
    } else {
      onVerified(verifiedLogin);
    }
  };
  if (verifiedLogin) {
    const recoveryCodesRemaining = verifiedLogin.recoveryCodesRemaining;
    const isRunningLowOnRecoveryCodes = recoveryCodesRemaining <= LOW_RECOVERY_CODES_THRESHOLD;
    return (
      <LowRecoveryCodesPanel
        recoveryCodesRemaining={recoveryCodesRemaining}
        isRunningLowOnRecoveryCodes={isRunningLowOnRecoveryCodes}
        isVerifying={isVerifying}
        verifySecondFactor={finishLogin}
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
        <MfaSessionExpiredPanel
          message={errorMessage || mfaErrorMessage}
          onStartOver={onStartOver}
        />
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
              <PasskeyUnavailableNote hasPasskeySupport={hasPasskeySupport} />
            ) : null}
            <MfaCodeForm
              data-element-id="login-mfa-form"
              submitLabel={translate({
                id: "sQia9P" /* Log in */,
              })}
              showHelp={false}
              allowRecoveryCode={allowRecoveryCode}
              allowAuthenticator={allowAuthenticator}
              onMethodChange={(method) => {
                setActiveMethod(method);
                setMfaErrorMessage(null);
              }}
              submitTheme="slate"
              fullWidthSubmit={true}
              onSubmit={verifyCode}
              onCancel={onStartOver}
              extraMethodAction={
                canUsePasskey && (activeMethod === "totp" || !allowAuthenticator) ? (
                  <Button
                    type="button"
                    data-element-id="login-mfa-use-passkey-button"
                    layout="inlineRow"
                    gap="2"
                    padding="y1"
                    variant="textLink"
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
        <Box data-element-id="login-mfa-checking-methods" minHeight="9rem" />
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
