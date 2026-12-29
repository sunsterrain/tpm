import { UnverifiedOrganizationNotice } from "./UnverifiedOrganizationNotice.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { KeyIcon } from "../../shared/icons/KeyIcon.tsx";
import { CloudLoginCaptcha } from "../authentication/CloudLoginCaptcha.tsx";

import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";

import { BackArrowIcon } from "./ui/BackArrowIcon.tsx";
import { InlineExclamationIcon } from "./ui/InlineExclamationIcon.tsx";
import { SmallWarningIcon } from "./ui/SmallWarningIcon.tsx";
import type { Dispatch, MouseEvent, ReactNode, RefObject, SetStateAction } from "react";

interface OrgLoginEmailStepProps {
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
  emailInputRef: RefObject<any>;
  useAltLogin: boolean;
  setUseAltLogin: Dispatch<SetStateAction<boolean>>;
  passkeySignIn: {
    available: boolean;
    signingIn: boolean;
    error: string;
    signInWithPasskey: () => Promise<void>;
    clearError: () => void;
  };
  signingIn: boolean;
  isSubmitting: boolean;
  allowChangeEmail: boolean;
  cancelQueuedSend: () => void;
  requestLoginEmail: () => void;
  isCaptchaRequired: boolean;
  handleCloudLoginCaptchaVerify: (token: string) => void;
  handleCloudLoginCaptchaOff: () => void;
  handleCloudLoginCaptchaError: () => void;
  refreshKey: number;
  unverifiedOrg: any;
  onResendVerification: (event: MouseEvent<any>) => void;
  loginErrorMessage: ReactNode;
  isBusy: boolean;
  isQueued: boolean;
  hasCaptchaError: boolean;
  message: ReactNode;
  emailLoginRequested: boolean;
  setEmailLoginRequested: Dispatch<SetStateAction<boolean>>;
  setLoginFailure: (value: string) => void;
}

/** Asks for the email address and sends the login code, or signs in with a passkey. */
export function OrgLoginEmailStep({
  email,
  setEmail,
  emailInputRef,
  useAltLogin,
  setUseAltLogin,
  passkeySignIn,
  signingIn,
  isSubmitting,
  allowChangeEmail,
  cancelQueuedSend,
  requestLoginEmail,
  isCaptchaRequired,
  handleCloudLoginCaptchaVerify,
  handleCloudLoginCaptchaOff,
  handleCloudLoginCaptchaError,
  refreshKey,
  unverifiedOrg,
  onResendVerification,
  loginErrorMessage,
  isBusy,
  isQueued,
  hasCaptchaError,
  message,
  emailLoginRequested,
  setEmailLoginRequested,
  setLoginFailure,
}: OrgLoginEmailStepProps) {
  return (
    <div>
      {useAltLogin ? (
        <Row align="start" gap="2" my="2" surface="warningNotice">
          <InlineExclamationIcon />
          <span>
            <Trans
              id="UQfGo_" /* Using alternative email server. Please enter your email and click send login code again. */
            />
          </span>
        </Row>
      ) : null}
      <Stack my="4">
        <Stack mb="2" tone="strong" layout="block" textSize="sm" weight="semibold">
          <Trans id="C3nD_1" /* Enter your email */ />
        </Stack>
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
      </Stack>
      {isCaptchaRequired ? (
        <Stack my="3">
          <CloudLoginCaptcha
            onVerify={handleCloudLoginCaptchaVerify}
            onOff={handleCloudLoginCaptchaOff}
            onError={handleCloudLoginCaptchaError}
            refreshKey={refreshKey}
          />
        </Stack>
      ) : null}
      {unverifiedOrg ? (
        <UnverifiedOrganizationNotice
          unverifiedOrg={unverifiedOrg}
          onResendVerification={onResendVerification}
          isSubmitting={isSubmitting}
        />
      ) : null}
      {loginErrorMessage ? (
        <Row role="alert" gap="2" my="3" surface="errorNotice">
          <SmallWarningIcon />
          {loginErrorMessage}
        </Row>
      ) : null}
      <Stack mt="4">
        <ThemedButton
          loading={isBusy || isQueued}
          data-element-id="org-login-send-email-button"
          fullWidth
          text="sm"
          height="11"
          theme="slate"
          onClick={requestLoginEmail}
          disabled={signingIn || isQueued || hasCaptchaError || !email || isSubmitting}
        >
          {message}
        </ThemedButton>
      </Stack>
      {passkeySignIn.available ? (
        <Stack mt="3">
          <ThemedButton
            loading={passkeySignIn.signingIn}
            icon={<KeyIcon size="4" noShrink />}
            data-element-id="org-login-passkey-button"
            fullWidth
            text="sm"
            height="11"
            theme="outline"
            onClick={() => {
              cancelQueuedSend();
              passkeySignIn.signInWithPasskey();
            }}
            disabled={signingIn || isSubmitting}
          >
            <Trans id="WaqaCM" /* Sign in with a passkey */ />
          </ThemedButton>
        </Stack>
      ) : null}
      {emailLoginRequested ? (
        <Stack mt="3">
          <ThemedButton
            icon={<BackArrowIcon />}
            data-element-id="org-login-owner-email-back-button"
            fullWidth
            text="sm"
            height="11"
            theme="transparent"
            onClick={() => {
              setEmailLoginRequested(false);
              setUseAltLogin(false);
              setLoginFailure("");
            }}
            disabled={signingIn}
          >
            <Trans id="tF5RPI" /* Back to options */ />
          </ThemedButton>
        </Stack>
      ) : null}
    </div>
  );
}
