import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { OrgLoginSsoConnectionButton } from "./OrgLoginSsoConnectionButton.jsx";
import { OrgLoginGoogleButton } from "./OrgLoginGoogleButton.jsx";
import { KeyIcon } from "../../shared/icons/KeyIcon.jsx";
import { LoginOauthButton } from "../authentication/LoginOauthButton.jsx";
import { CloudLoginCaptcha } from "../authentication/CloudLoginCaptcha.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { MailIcon } from "../account/AccountIconsAndCards.jsx";
import {
  MUTED_TEXT_CLASS,
  FIELD_LABEL_CLASS,
  INLINE_LINK_CLASS,
  ERROR_NOTICE_CLASS,
  WARNING_NOTICE_CLASS,
} from "../../shared/ui/AccountFormStyles.js";
import { MutedText } from "../../shared/ui/MutedText.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { OrDivider } from "../../shared/ui/blocks/OrDivider.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { BackArrowIcon } from "../../shared/ui/icons/BackArrowIcon.jsx";
import { InlineExclamationIcon } from "../../shared/ui/icons/InlineExclamationIcon.jsx";
import { SmallWarningIcon } from "../../shared/ui/icons/SmallWarningIcon.jsx";
import {
  OrgLoginAccountIcon,
  OrgLoginAccountRow,
} from "./OrgLoginPanelElements.jsx";

export function OrgLoginPanel({
  value: isSsoSelected,
  hostConfig,
  canChooseLoginMethod,
  showEmailLogin,
  isCodeSent,
  r: email,
  styledTextInputRef,
  m: isBusy,
  loginCode,
  setText,
  handleThemedButtonClick,
  p: useAltLogin,
  setUseAltLogin,
  d: setIsCodeSent,
  organizationLoginFailedMessage,
  styledTextInputRef2,
  passkeySignIn,
  signingIn,
  allowChangeEmail,
  setState,
  cancelQueuedSend,
  requestLoginEmail,
  isCaptchaRequired,
  handleCloudLoginCaptchaVerify,
  handleCloudLoginCaptchaOff,
  handleCloudLoginCaptchaError,
  refreshKey,
  y: unverifiedOrg,
  handleThemedButtonClick3,
  isSubmitting,
  loginErrorMessage,
  isQueued,
  hasCaptchaError,
  message,
  emailLoginRequested,
  setEmailLoginRequested,
  setOrganizationLoginFailedMessage,
  setIsSsoSelected,
  isOwnerEmailLinkVisible,
}) {
  return (
    <Stack data-element-id="org-login-panel" mx="auto" fullWidth maxWidth="md">
      {isSsoSelected ? (
        <OrgLoginSsoConnectionButton hostConfig={hostConfig} />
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
                <div data-element-id="org-login-code-panel">
                  <Stack my="4">
                    <MutedText>
                      <Trans
                        id="PmlOY8" /* If you have an account with this email, you will receive an email with a code. */
                      />
                    </MutedText>
                    <OrgLoginAccountRow>
                      <OrgLoginAccountIcon />
                      <Text minZero breakAll>
                        {email}
                      </Text>
                    </OrgLoginAccountRow>
                    <Stack mb="2" className={joinClassNames(FIELD_LABEL_CLASS)}>
                      <Trans id="qF0AL2" /* Enter the code here */ />
                    </Stack>
                    <StyledTextInput
                      data-element-id="org-login-code-input"
                      ref={styledTextInputRef}
                      type="text"
                      disabled={isBusy}
                      placeholder="XXXXXXXX"
                      value={loginCode}
                      onChange={(event) => setText(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          handleThemedButtonClick();
                        }
                      }}
                    />
                  </Stack>
                  {!hostConfig.alternativeLoginSupported ||
                  useAltLogin ? null : (
                    <MutedText>
                      <Trans
                        id="4-9ATe"
                        /* Don't see the email? Check your spam folder. If you have problem receiving emails from our... */ components={{
                          0: (
                            <button
                              data-element-id="org-login-alternative-method-button"
                              className={INLINE_LINK_CLASS}
                              onClick={() => {
                                setUseAltLogin(true);
                                setIsCodeSent(false);
                              }}
                            />
                          ),
                        }}
                      />
                    </MutedText>
                  )}
                  {organizationLoginFailedMessage ? (
                    <Row
                      role="alert"
                      gap="2"
                      my="3"
                      className={joinClassNames(ERROR_NOTICE_CLASS)}
                    >
                      <SmallWarningIcon />
                      {organizationLoginFailedMessage}
                    </Row>
                  ) : null}
                  <Row mt="4" gap="2">
                    <ThemedButton
                      data-element-id="org-login-verify-code-button"
                      text="sm"
                      height="11"
                      grow="fill"
                      theme="slate"
                      onClick={handleThemedButtonClick}
                      disabled={isBusy || !loginCode}
                    >
                      {isBusy ? <LoadingSpinner /> : null}
                      <Trans id="hQRttt" /* Submit */ />
                    </ThemedButton>
                    <ThemedButton
                      data-element-id="org-login-cancel-code-button"
                      text="sm"
                      height="11"
                      theme="transparent"
                      onClick={() => setIsCodeSent(false)}
                      disabled={isBusy}
                    >
                      <Trans id="dEgA5A" /* Cancel */ />
                    </ThemedButton>
                  </Row>
                </div>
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
                      ref={styledTextInputRef2}
                      autoComplete={
                        passkeySignIn.available ? "username webauthn" : "email"
                      }
                      disabled={signingIn || !allowChangeEmail}
                      placeholder="example@gmail.com"
                      value={email}
                      onChange={(event) => {
                        setState(event.target.value);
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
                    <Row
                      role="alert"
                      align="start"
                      gap="2"
                      my="3"
                      className={joinClassNames(WARNING_NOTICE_CLASS)}
                    >
                      <MailIcon className="mt-0.5 h-4 w-4 shrink-0" />
                      <Stack minZero grow>
                        {unverifiedOrg.verificationEmailSent ? (
                          <Trans
                            id="A1e7aR"
                            /* A new verification email has been sent to <0>{0}</0>. Please check your inbox (and spam fo... */ values={{
                              0: unverifiedOrg.maskedAdminEmail,
                            }}
                            components={{
                              0: <strong className="break-words" />,
                            }}
                          />
                        ) : (
                          <>
                            <Trans
                              id="5hlKro"
                              /* The admin email for this workspace (<0>{0}</0>) has not been verified yet. Check your inbo... */ values={{
                                0: unverifiedOrg.maskedAdminEmail,
                              }}
                              components={{
                                0: <strong className="break-words" />,
                              }}
                            />
                            <Stack mt="2">
                              <ThemedButton
                                data-element-id="org-login-resend-verification-button"
                                text="sm"
                                height="10"
                                onClick={handleThemedButtonClick3}
                                disabled={isSubmitting}
                              >
                                {isSubmitting ? <LoadingSpinner /> : null}
                                <Trans
                                  id="IN-NvY" /* Send verification email */
                                />
                              </ThemedButton>
                            </Stack>
                          </>
                        )}
                      </Stack>
                    </Row>
                  ) : null}
                  {loginErrorMessage ? (
                    <Row
                      role="alert"
                      gap="2"
                      my="3"
                      className={joinClassNames(ERROR_NOTICE_CLASS)}
                    >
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
                      disabled={
                        signingIn ||
                        isQueued ||
                        hasCaptchaError ||
                        !email ||
                        isSubmitting
                      }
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
                          setOrganizationLoginFailedMessage("");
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
                <LoginOauthButton
                  connection={oauthConnection}
                  key={oauthConnection.id}
                />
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
              setOrganizationLoginFailedMessage("");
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
        <Stack
          textAlign="center"
          mt="4"
          className={joinClassNames(ERROR_NOTICE_CLASS)}
        >
          <Trans
            id="_6BsWs" /* There are no login options available. Please contact the admin of this instance for more i... */
          />
        </Stack>
      )}
    </Stack>
  );
}
