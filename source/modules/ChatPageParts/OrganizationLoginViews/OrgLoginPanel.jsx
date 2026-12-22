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
export function OrgLoginPanel({
  value,
  hostConfig,
  isMissing,
  el,
  value2,
  r: value3,
  styledTextInputRef,
  m: value4,
  value5,
  setText,
  handleThemedButtonClick,
  p: value6,
  setFlag,
  d: callback3,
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
  y: value8,
  handleThemedButtonClick3,
  N10,
  organizationLoginFailedMessage2,
  isQueued,
  W10,
  message,
  value9,
  w: callback5,
  setState2,
  setFlag2,
  isMissing3,
}) {
  return (
    <Stack
      data-element-id="org-login-panel"
      mx="auto"
      fullWidth
      className="max-w-md"
    >
      {value ? (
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
          {el ? (
            <>
              {value2 ? (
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
                      className="bg-slate-100"
                      px="4"
                      py="2.5"
                      weight="semibold"
                      extraClassName="text-slate-900 dark:bg-white/10 dark:text-white"
                    >
                      <Account_WidthHeightView8 className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                      <Text minZero className="break-all">
                        {value3}
                      </Text>
                    </CenteredRow>
                    <Stack mb="2" className={joinClassNames(FIELD_LABEL_CLASS)}>
                      <Trans id="qF0AL2" /* Enter the code here */ />
                    </Stack>
                    <StyledTextInput
                      data-element-id="org-login-code-input"
                      ref={styledTextInputRef}
                      type="text"
                      disabled={value4}
                      placeholder="XXXXXXXX"
                      value={value5}
                      onChange={(event) => setText(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          handleThemedButtonClick();
                        }
                      }}
                    />
                  </Stack>
                  {!hostConfig.alternativeLoginSupported || value6 ? null : (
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
                                callback3(false);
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
                      className="!h-11 grow !text-sm"
                      theme="slate"
                      onClick={handleThemedButtonClick}
                      disabled={value4 || !value5}
                    >
                      {value4 ? <LoadingSpinner /> : null}
                      <Trans id="hQRttt" /* Submit */ />
                    </ThemedButton>
                    <ThemedButton
                      data-element-id="org-login-cancel-code-button"
                      className="!h-11 !text-sm"
                      theme="transparent"
                      onClick={() => callback3(false)}
                      disabled={value4}
                    >
                      <Trans id="dEgA5A" /* Cancel */ />
                    </ThemedButton>
                  </Row>
                </div>
              ) : (
                <div>
                  {value6 ? (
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
                      value={value3}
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
                  {value8 ? (
                    <Row
                      role="alert"
                      align="start"
                      gap="2"
                      my="3"
                      className={joinClassNames(WARNING_NOTICE_CLASS)}
                    >
                      <Account_WidthHeightView8 className="mt-0.5 h-4 w-4 shrink-0" />
                      <Stack minZero grow>
                        {value8.verificationEmailSent ? (
                          <Trans
                            id="A1e7aR"
                            /* A new verification email has been sent to <0>{0}</0>. Please check your inbox (and spam fo... */ values={{
                              0: value8.maskedAdminEmail,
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
                                0: value8.maskedAdminEmail,
                              }}
                              components={{
                                0: <strong className="break-words" />,
                              }}
                            />
                            <Stack mt="2">
                              <ThemedButton
                                data-element-id="org-login-resend-verification-button"
                                className="!h-10 !text-sm"
                                onClick={handleThemedButtonClick3}
                                disabled={N10}
                              >
                                {N10 ? <LoadingSpinner /> : null}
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
                      className="!h-11 w-full !text-sm"
                      theme="slate"
                      onClick={handleThemedButtonClick2}
                      disabled={signingIn || isQueued || W10 || !value3 || N10}
                    >
                      {value4 || isQueued ? <LoadingSpinner /> : null}
                      <span>{message}</span>
                    </ThemedButton>
                  </Stack>
                  {passkeySignIn.available ? (
                    <Stack mt="3">
                      <ThemedButton
                        data-element-id="org-login-passkey-button"
                        className="!h-11 w-full !text-sm"
                        theme="outline"
                        onClick={() => {
                          cancelQueuedSend();
                          passkeySignIn.signInWithPasskey();
                        }}
                        disabled={signingIn || N10}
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
                  {value9 ? (
                    <Stack mt="3">
                      <ThemedButton
                        data-element-id="org-login-owner-email-back-button"
                        className="!h-11 w-full !text-sm"
                        theme="transparent"
                        onClick={() => {
                          callback5(false);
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
        value ? (
          <div className={hostConfig.allowLoginWithEmail ? "" : "mt-8"}>
            {hostConfig.allowLoginWithEmail ? (
              <OrDivider>
                <Trans id="BzEFor" /* or */ />
              </OrDivider>
            ) : null}
            <ThemedButton
              data-element-id="org-login-use-email-button"
              className="!h-11 w-full !text-sm"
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
              className="!h-11 w-full !text-sm"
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
          <button
            type="button"
            data-element-id="org-login-owner-email-link"
            className="underline underline-offset-2 hover:text-slate-900 dark:hover:text-white"
            onClick={() => {
              callback5(true);
              setState2("");
            }}
          >
            <Trans id="IqAWxf" /* Workspace owner? Sign in with email */ />
          </button>
        </Stack>
      ) : null}
      {hostConfig.allowSSOLogin ||
      value9 ||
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
