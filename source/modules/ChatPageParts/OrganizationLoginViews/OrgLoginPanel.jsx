import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { OrgLoginSsoConnectionButton } from "../OrgLoginSsoConnectionButton.jsx";
import { OrgLoginGoogleButton } from "../OrgLoginGoogleButton.jsx";
import { ExclamationIcon, KeyIcon, LoginOauthButton } from "../../ChatPage.jsx";
import { CloudLoginCaptchaView } from "../../account/CloudLoginForm.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { MailIcon as Account_WidthHeightView8 } from "../../Account.jsx";
import {
  MUTED_TEXT_CLASS,
  FIELD_LABEL_CLASS,
  INLINE_LINK_CLASS,
  ERROR_NOTICE_CLASS,
  WARNING_NOTICE_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { MutedText } from "../../components/ui/MutedText.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { OrDivider } from "../../components/blocks/OrDivider.jsx";
import { Button } from "../../components/ui/Button.jsx";
export function OrgLoginPanel({
  value: isSsoSelected,
  hostConfig,
  isMissing,
  showEmailLogin,
  value2: isCodeSent,
  r: email,
  styledTextInputRef,
  m: isBusy,
  value5: loginCode,
  setText,
  handleThemedButtonClick,
  p: useAltLogin,
  setFlag,
  d: setIsCodeSent,
  organizationLoginFailedMessage,
  styledTextInputRef2,
  passkeySignIn,
  signingIn,
  allowChangeEmail,
  setState,
  cancelQueuedSend,
  handleThemedButtonClick2,
  isMissing2,
  handleCloudLoginCaptchaVerify,
  handleCloudLoginCaptchaOff,
  handleCloudLoginCaptchaError,
  refreshKey,
  y: unverifiedOrg,
  handleThemedButtonClick3,
  isSubmitting,
  organizationLoginFailedMessage2,
  isQueued,
  hasCaptchaError,
  message,
  value9: emailLoginRequested,
  setEmailLoginRequested,
  setState2,
  setFlag2,
  isMissing3,
}) {
  return (
    <Stack data-element-id="org-login-panel" mx="auto" fullWidth maxWidth="md">
      {isSsoSelected ? (
        <OrgLoginSsoConnectionButton hostConfig={hostConfig} />
      ) : (
        <div>
          {hostConfig.allowGoogleLogin && isMissing ? (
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
                    <CenteredRow
                      my="3"
                      gap="2"
                      rounded="xl"
                      fill="slateMist"
                      px="4"
                      py="2.5"
                      weight="semibold"
                      extraClassName="text-slate-900 dark:bg-white/10 dark:text-white"
                    >
                      <Account_WidthHeightView8 className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                      <Text minZero breakAll>
                        {email}
                      </Text>
                    </CenteredRow>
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
                                setFlag(true);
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
                      <WarningTriangleIcon className="h-4 w-4 shrink-0" />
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
                      <ExclamationIcon className="mt-0.5 h-4 w-4 shrink-0" />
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
                          handleThemedButtonClick2();
                        }
                      }}
                    />
                  </Stack>
                  {isMissing2 ? (
                    <Stack my="3">
                      <CloudLoginCaptchaView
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
                      <Account_WidthHeightView8 className="mt-0.5 h-4 w-4 shrink-0" />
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
                  {organizationLoginFailedMessage2 ? (
                    <Row
                      role="alert"
                      gap="2"
                      my="3"
                      className={joinClassNames(ERROR_NOTICE_CLASS)}
                    >
                      <WarningTriangleIcon className="h-4 w-4 shrink-0" />
                      {organizationLoginFailedMessage2}
                    </Row>
                  ) : null}
                  <Stack mt="4">
                    <ThemedButton
                      data-element-id="org-login-send-email-button"
                      fullWidth
                      text="sm"
                      height="11"
                      theme="slate"
                      onClick={handleThemedButtonClick2}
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
                          setFlag(false);
                          setState2("");
                        }}
                        disabled={signingIn}
                      >
                        <ArrowRightIcon className="h-4 w-4 shrink-0 rotate-180" />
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
          {hostConfig.oauthConnections?.length && isMissing ? (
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
      {hostConfig.allowSSOLogin && isMissing ? (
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
              onClick={() => setFlag2(false)}
            >
              {hostConfig.allowLoginWithEmail ? (
                <>
                  <span>
                    <Trans id="11JwGr" /* Login with email */ />
                  </span>
                </>
              ) : (
                <>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 rotate-180" />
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
              onClick={() => setFlag2(true)}
            >
              <span>
                <Trans id="8E8Xaa" /* Use single sign-on (SSO) */ />
              </span>
            </ThemedButton>
          </Stack>
        )
      ) : null}
      {isMissing3 ? (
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
              setState2("");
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
