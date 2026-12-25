import { OrgLoginCodeStep } from "./OrgLoginCodeStep.jsx";
import { UnverifiedOrganizationNotice } from "./UnverifiedOrganizationNotice.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { SsoConnectionList } from "./SsoConnectionList.jsx";
import { OrgLoginGoogleButton } from "./OrgLoginGoogleButton.jsx";
import { KeyIcon } from "../../shared/icons/KeyIcon.jsx";
import { LoginOauthButton } from "../authentication/LoginOauthButton.jsx";
import { CloudLoginCaptcha } from "../authentication/CloudLoginCaptcha.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";

import {
  MUTED_TEXT_CLASS,
  FIELD_LABEL_CLASS,
  ERROR_NOTICE_CLASS,
  WARNING_NOTICE_CLASS,
} from "../../shared/ui/AccountFormStyles.js";

import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { OrDivider } from "./ui/OrDivider.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { BackArrowIcon } from "./ui/BackArrowIcon.jsx";
import { InlineExclamationIcon } from "./ui/InlineExclamationIcon.jsx";
import { SmallWarningIcon } from "./ui/SmallWarningIcon.jsx";

export function OrgLoginPanel({
  isSsoSelected,
  hostConfig,
  canChooseLoginMethod,
  showEmailLogin,
  isCodeSent,
  email,
  loginCodeInputRef,
  isBusy,
  loginCode,
  setLoginCode,
  verifyLoginCode,
  useAltLogin,
  setUseAltLogin,
  setIsCodeSent,
  organizationLoginFailedMessage,
  emailInputRef,
  passkeySignIn,
  signingIn,
  allowChangeEmail,
  setEmail,
  cancelQueuedSend,
  requestLoginEmail,
  isCaptchaRequired,
  handleCloudLoginCaptchaVerify,
  handleCloudLoginCaptchaOff,
  handleCloudLoginCaptchaError,
  refreshKey,
  unverifiedOrg,
  onResendVerification,
  isSubmitting,
  loginErrorMessage,
  isQueued,
  hasCaptchaError,
  message,
  emailLoginRequested,
  setEmailLoginRequested,
  setLoginFailure,
  setIsSsoSelected,
  isOwnerEmailLinkVisible,
}) {
  return (
    <Stack data-element-id="org-login-panel" mx="auto" fullWidth maxWidth="md">
      {isSsoSelected ? (
        <SsoConnectionList hostConfig={hostConfig} />
      ) : (
        <div>
          {hostConfig.allowGoogleLogin && canChooseLoginMethod ? (
            <Stack mt="4">
              <OrgLoginGoogleButton />
              {hostConfig.allowLoginWithEmail ? (
                <OrDivider>
                  <Trans id="BzEFor" /* or */ />
                </OrDivider>
              ) : null}
            </Stack>
          ) : null}
          {showEmailLogin ? (
            <>
              {isCodeSent ? (
                <OrgLoginCodeStep
                  email={email}
                  loginCodeInputRef={loginCodeInputRef}
                  isBusy={isBusy}
                  loginCode={loginCode}
                  setLoginCode={setLoginCode}
                  verifyLoginCode={verifyLoginCode}
                  hostConfig={hostConfig}
                  useAltLogin={useAltLogin}
                  setUseAltLogin={setUseAltLogin}
                  setIsCodeSent={setIsCodeSent}
                  organizationLoginFailedMessage={organizationLoginFailedMessage}
                />
              ) : (
                <div>
                  {useAltLogin ? (
                    <Row
                      align="start"
                      gap="2"
                      my="2"
                      className={joinClassNames(WARNING_NOTICE_CLASS)}
                    >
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
                      data-element-id="org-login-send-email-button"
                      fullWidth
                      text="sm"
                      height="11"
                      theme="slate"
                      onClick={requestLoginEmail}
                      disabled={signingIn || isQueued || hasCaptchaError || !email || isSubmitting}
                    >
                      {isBusy || isQueued ? <LoadingSpinner /> : null}
                      <span>{message}</span>
                    </ThemedButton>
                  </Stack>
                  {passkeySignIn.available ? (
                    <Stack mt="3">
                      <ThemedButton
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
                        {passkeySignIn.signingIn ? (
                          <LoadingSpinner />
                        ) : (
                          <KeyIcon className="h-4 w-4 shrink-0" />
                        )}
                        <span>
                          <Trans id="WaqaCM" /* Sign in with a passkey */ />
                        </span>
                      </ThemedButton>
                    </Stack>
                  ) : null}
                  {emailLoginRequested ? (
                    <Stack mt="3">
                      <ThemedButton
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
                        <BackArrowIcon />
                        <span>
                          <Trans id="tF5RPI" /* Back to options */ />
                        </span>
                      </ThemedButton>
                    </Stack>
                  ) : null}
                </div>
              )}
            </>
          ) : null}
          {hostConfig.oauthConnections?.length && canChooseLoginMethod ? (
            <div className={hostConfig.allowLoginWithEmail ? "" : "mt-4"}>
              {hostConfig.allowLoginWithEmail ? (
                <OrDivider>
                  <Trans id="BzEFor" /* or */ />
                </OrDivider>
              ) : null}
              {hostConfig.oauthConnections.map((oauthConnection) => (
                <LoginOauthButton connection={oauthConnection} key={oauthConnection.id} />
              ))}
            </div>
          ) : null}
        </div>
      )}
      {hostConfig.allowSSOLogin && canChooseLoginMethod ? (
        isSsoSelected ? (
          <div className={hostConfig.allowLoginWithEmail ? "" : "mt-8"}>
            {hostConfig.allowLoginWithEmail ? (
              <OrDivider>
                <Trans id="BzEFor" /* or */ />
              </OrDivider>
            ) : null}
            <ThemedButton
              data-element-id="org-login-use-email-button"
              fullWidth
              text="sm"
              height="11"
              theme="slate"
              onClick={() => setIsSsoSelected(false)}
            >
              {hostConfig.allowLoginWithEmail ? (
                <>
                  <span>
                    <Trans id="11JwGr" /* Login with email */ />
                  </span>
                </>
              ) : (
                <>
                  <BackArrowIcon />
                  <span>
                    <Trans id="tF5RPI" /* Back to options */ />
                  </span>
                </>
              )}
            </ThemedButton>
          </div>
        ) : (
          <Stack mt="4">
            <ThemedButton
              data-element-id="org-login-use-sso-button"
              fullWidth
              text="sm"
              height="11"
              theme="outline"
              onClick={() => setIsSsoSelected(true)}
            >
              <span>
                <Trans id="8E8Xaa" /* Use single sign-on (SSO) */ />
              </span>
            </ThemedButton>
          </Stack>
        )
      ) : null}
      {isOwnerEmailLinkVisible ? (
        <Stack
          data-element-id="org-login-owner-email-link-container"
          textAlign="center"
          mt="6"
          className={joinClassNames(MUTED_TEXT_CLASS)}
        >
          <Button
            type="button"
            data-element-id="org-login-owner-email-link"
            hoverTone="strong"
            underline
            className="underline-offset-2"
            onClick={() => {
              setEmailLoginRequested(true);
              setLoginFailure("");
            }}
          >
            <Trans id="IqAWxf" /* Workspace owner? Sign in with email */ />
          </Button>
        </Stack>
      ) : null}
      {hostConfig.allowSSOLogin ||
      emailLoginRequested ||
      hostConfig.allowLoginWithEmail ||
      hostConfig.allowGoogleLogin ||
      hostConfig.oauthConnections?.length ? null : (
        <Stack textAlign="center" mt="4" className={joinClassNames(ERROR_NOTICE_CLASS)}>
          <Trans
            id="_6BsWs" /* There are no login options available. Please contact the admin of this instance for more i... */
          />
        </Stack>
      )}
    </Stack>
  );
}
