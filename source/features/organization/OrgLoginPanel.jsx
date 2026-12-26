import { OrgLoginCodeStep } from "./OrgLoginCodeStep.jsx";
import { SsoConnectionList } from "./SsoConnectionList.jsx";
import { OrgLoginGoogleButton } from "./OrgLoginGoogleButton.jsx";
import { LoginOauthButton } from "../authentication/LoginOauthButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";

import { MUTED_TEXT_CLASS, ERROR_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.js";

import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { OrDivider } from "./ui/OrDivider.jsx";
import { Button } from "../../shared/ui/Button.jsx";

import { OrgLoginEmailStep } from "./OrgLoginEmailStep.jsx";
import { OrgLoginSsoSwitch } from "./OrgLoginSsoSwitch.jsx";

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
                <OrgLoginEmailStep
                  email={email}
                  setEmail={setEmail}
                  emailInputRef={emailInputRef}
                  useAltLogin={useAltLogin}
                  setUseAltLogin={setUseAltLogin}
                  passkeySignIn={passkeySignIn}
                  signingIn={signingIn}
                  isSubmitting={isSubmitting}
                  allowChangeEmail={allowChangeEmail}
                  cancelQueuedSend={cancelQueuedSend}
                  requestLoginEmail={requestLoginEmail}
                  isCaptchaRequired={isCaptchaRequired}
                  handleCloudLoginCaptchaVerify={handleCloudLoginCaptchaVerify}
                  handleCloudLoginCaptchaOff={handleCloudLoginCaptchaOff}
                  handleCloudLoginCaptchaError={handleCloudLoginCaptchaError}
                  refreshKey={refreshKey}
                  unverifiedOrg={unverifiedOrg}
                  onResendVerification={onResendVerification}
                  loginErrorMessage={loginErrorMessage}
                  isBusy={isBusy}
                  isQueued={isQueued}
                  hasCaptchaError={hasCaptchaError}
                  message={message}
                  emailLoginRequested={emailLoginRequested}
                  setEmailLoginRequested={setEmailLoginRequested}
                  setLoginFailure={setLoginFailure}
                />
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
        <OrgLoginSsoSwitch
          hostConfig={hostConfig}
          isSsoSelected={isSsoSelected}
          setIsSsoSelected={setIsSsoSelected}
        />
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
