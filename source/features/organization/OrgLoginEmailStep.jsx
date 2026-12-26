import { UnverifiedOrganizationNotice } from "./UnverifiedOrganizationNotice.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { KeyIcon } from "../../shared/icons/KeyIcon.jsx";
import { CloudLoginCaptcha } from "../authentication/CloudLoginCaptcha.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import {
  FIELD_LABEL_CLASS,
  ERROR_NOTICE_CLASS,
  WARNING_NOTICE_CLASS,
} from "../../shared/ui/AccountFormStyles.ts";

import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { BackArrowIcon } from "./ui/BackArrowIcon.jsx";
import { InlineExclamationIcon } from "./ui/InlineExclamationIcon.jsx";
import { SmallWarningIcon } from "./ui/SmallWarningIcon.jsx";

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
}) {
  return (
    <div>
      {useAltLogin ? (
        <Row align="start" gap="2" my="2" className={joinClassNames(WARNING_NOTICE_CLASS)}>
          <InlineExclamationIcon />
          <span>
            <Trans
              id="UQfGo_" /* Using alternative email server. Please enter your email and click send login code again. */
            />
          </span>
        </Row>
      ) : null}
      <Stack my="4">
        <Stack mb="2" className={joinClassNames(FIELD_LABEL_CLASS)}>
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
        <Row role="alert" gap="2" my="3" className={joinClassNames(ERROR_NOTICE_CLASS)}>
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
            icon={<KeyIcon className="h-4 w-4 shrink-0" />}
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
