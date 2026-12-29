import type { HostConfig } from "../../shared/types";
import type { OrganizationSignIn } from "./useOrganizationSignIn.ts";
import { ExclamationIcon } from "../../shared/icons/ExclamationIcon.tsx";
import { UnverifiedOrganizationNotice } from "./UnverifiedOrganizationNotice.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { KeyIcon } from "../../shared/icons/KeyIcon.tsx";
import { CloudLoginCaptcha } from "../authentication/CloudLoginCaptcha.tsx";

import { Trans } from "@lingui/react";

import { BackArrowIcon } from "./ui/BackArrowIcon.tsx";

import { SmallWarningIcon } from "./ui/SmallWarningIcon.tsx";

interface OrgLoginEmailStepProps {
  hostConfig: HostConfig;
  allowChangeEmail: boolean;
  signIn: OrganizationSignIn;
}

/** Asks for the email address and sends the login code, or signs in with a passkey. */
export function OrgLoginEmailStep({
  hostConfig,
  allowChangeEmail,
  signIn,
}: OrgLoginEmailStepProps) {
  const {
    loginFailure,
    setLoginFailure,
    email,
    setEmail,
    isCaptchaRequired,
    refreshKey,
    hasCaptchaError,
    updateTurnstileSkipped,
    handleCaptchaToken,
    isVerifyingCode,
    useAltLogin,
    setUseAltLogin,
    emailLoginRequested,
    setEmailLoginRequested,
    unverifiedOrg,
    isSubmitting,
    emailInputRef,
    passkeySignIn,
    resendVerificationEmail,
    emailRef,
    isQueued,
    requestSend,
    cancelQueuedSend,
    handleCloudLoginCaptchaError,
  } = signIn;
  const signingIn = isVerifyingCode || passkeySignIn.signingIn;
  const loginErrorMessage = loginFailure || passkeySignIn.error;
  const allowPublicUse = hostConfig.allowPublicUse && hostConfig.publicModeAllowSignUp;
  let message = <Trans id="Login with email" />;
  if (isQueued) {
    message = <Trans id="Verifying…" />;
  } else if (allowPublicUse) {
    message = <Trans id="Login / Signup" />;
  }
  const requestLoginEmail = () => {
    if (email) {
      emailRef.current = email;
      requestSend();
    }
  };
  return (
    <div>
      {useAltLogin ? (
        <div className="flex items-start gap-2 my-2 rounded-lg bg-amber-50 dark:bg-amber-500/10 px-3 py-2 text-sm text-amber-700 dark:text-amber-400">
          <ExclamationIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <Trans id="Using alternative email server. Please enter your email and click send login code again." />
          </span>
        </div>
      ) : null}
      <div className="my-4">
        <div className="mb-2 text-slate-900 dark:text-white block text-sm font-semibold">
          <Trans id="Enter your email" />
        </div>
        <StyledTextInput
          data-element-id="org-login-email-input"
          type="email"
          ref={emailInputRef}
          autoComplete={passkeySignIn.available ? "username webauthn" : "email"}
          disabled={signingIn || !allowChangeEmail}
          placeholder="example@gmail.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            cancelQueuedSend();
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              requestLoginEmail();
            }
          }}
        />
      </div>
      {isCaptchaRequired ? (
        <div className="my-3">
          <CloudLoginCaptcha
            onVerify={handleCaptchaToken}
            onOff={updateTurnstileSkipped}
            onError={handleCloudLoginCaptchaError}
            refreshKey={refreshKey}
          />
        </div>
      ) : null}
      {unverifiedOrg ? (
        <UnverifiedOrganizationNotice
          unverifiedOrg={unverifiedOrg}
          onResendVerification={resendVerificationEmail}
          isSubmitting={isSubmitting}
        />
      ) : null}
      {loginErrorMessage ? (
        <div
          role="alert"
          className="flex items-center gap-2 my-3 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400"
        >
          <SmallWarningIcon />
          {loginErrorMessage}
        </div>
      ) : null}
      <div className="mt-4">
        <ThemedButton
          loading={isVerifyingCode || isQueued}
          data-element-id="org-login-send-email-button"
          className="w-full !text-sm !h-11"
          theme="slate"
          onClick={requestLoginEmail}
          disabled={signingIn || isQueued || hasCaptchaError || !email || isSubmitting}
        >
          {message}
        </ThemedButton>
      </div>
      {passkeySignIn.available ? (
        <div className="mt-3">
          <ThemedButton
            loading={passkeySignIn.signingIn}
            icon={<KeyIcon className="w-4 h-4 shrink-0" />}
            data-element-id="org-login-passkey-button"
            className="w-full !text-sm !h-11"
            theme="outline"
            onClick={() => {
              cancelQueuedSend();
              passkeySignIn.signInWithPasskey();
            }}
            disabled={signingIn || isSubmitting}
          >
            <Trans id="Sign in with a passkey" />
          </ThemedButton>
        </div>
      ) : null}
      {emailLoginRequested ? (
        <div className="mt-3">
          <ThemedButton
            icon={<BackArrowIcon />}
            data-element-id="org-login-owner-email-back-button"
            className="w-full !text-sm !h-11"
            theme="transparent"
            onClick={() => {
              setEmailLoginRequested(false);
              setUseAltLogin(false);
              setLoginFailure("");
            }}
            disabled={signingIn}
          >
            <Trans id="Back to options" />
          </ThemedButton>
        </div>
      ) : null}
    </div>
  );
}
