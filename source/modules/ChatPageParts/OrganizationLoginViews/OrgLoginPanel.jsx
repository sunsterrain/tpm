import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { OrgLoginSsoConnectionButtonView } from "../OrgLoginSsoConnectionButtonView.jsx";
import { OrgLoginGoogleButtonView } from "../OrgLoginGoogleButtonView.jsx";
import {
  ExclamationIcon,
  KeyIcon,
  LoginOauthButtonView,
} from "../../ChatPage.jsx";
import { CloudLoginCaptchaView } from "../../account/CloudLoginForm.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { MailIcon as Account_WidthHeightView8 } from "../../Account.jsx";
import {
  MUTED_TEXT_CLASS,
  FIELD_LABEL_CLASS,
  INLINE_LINK_CLASS,
  ERROR_NOTICE_CLASS,
  WARNING_NOTICE_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../../components/ui/Stack.jsx";
import { DividerLine } from "../../components/common/DividerLine.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function OrgLoginPanel({
  b: value,
  hostConfig,
  eo: eo2,
  el,
  o: value2,
  r: value3,
  J: J10,
  m: value4,
  c: value5,
  u: callback,
  er: er2,
  p: value6,
  f: callback2,
  d: callback3,
  n: value7,
  Z: Z10,
  ec: ec2,
  eg: eg2,
  allowChangeEmail,
  l: callback4,
  cancelQueuedSend,
  ep: ep2,
  D: D10,
  V: V10,
  K: K10,
  ef: ef2,
  refreshKey,
  y: value8,
  ei: ei2,
  N: N10,
  ev: ev2,
  isQueued,
  W: W10,
  ej: ej2,
  v: value9,
  w: callback5,
  i: callback6,
  j: callback7,
  ed: ed2,
}) {
  return (
    <Stack
      data-element-id="org-login-panel"
      mx="auto"
      fullWidth
      className="max-w-md"
    >
      {value ? (
        <OrgLoginSsoConnectionButtonView hostConfig={hostConfig} />
      ) : (
        <div>
          {hostConfig.allowGoogleLogin && eo2 ? (
            <Stack mt="4">
              <OrgLoginGoogleButtonView />
              {hostConfig.allowLoginWithEmail ? (
                <Stack my="4" layout="row" align="center" gap="4">
                  <DividerLine />
                  <Text scale="sm" tone="faint">
                    <Trans id="BzEFor" />
                  </Text>
                  <DividerLine />
                </Stack>
              ) : null}
            </Stack>
          ) : null}
          {el ? (
            <ReactJsxRuntime.Fragment>
              {value2 ? (
                <div data-element-id="org-login-code-panel">
                  <Stack my="4">
                    <div className={MUTED_TEXT_CLASS}>
                      <Trans id="PmlOY8" />
                    </div>
                    <Stack
                      my="3"
                      layout="row"
                      align="center"
                      justify="center"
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
                    </Stack>
                    <div className={joinClassNames(FIELD_LABEL_CLASS, "mb-2")}>
                      <Trans id="qF0AL2" />
                    </div>
                    <StyledTextInput
                      data-element-id="org-login-code-input"
                      ref={J10}
                      type="text"
                      disabled={value4}
                      placeholder="XXXXXXXX"
                      value={value5}
                      onChange={(event) => callback(event.target.value)}
                      onKeyDown={(event) => {
                        if ("Enter" === event.key) {
                          event.preventDefault();
                          er2();
                        }
                      }}
                    />
                  </Stack>
                  {!hostConfig.alternativeLoginSupported || value6 ? null : (
                    <div className={MUTED_TEXT_CLASS}>
                      <Trans
                        id="4-9ATe"
                        components={{
                          0: (
                            <button
                              data-element-id="org-login-alternative-method-button"
                              className={INLINE_LINK_CLASS}
                              onClick={() => {
                                callback2(true);
                                callback3(false);
                              }}
                            />
                          ),
                        }}
                      />
                    </div>
                  )}
                  {value7 ? (
                    <div
                      role="alert"
                      className={joinClassNames(
                        ERROR_NOTICE_CLASS,
                        "my-3 flex items-center gap-2",
                      )}
                    >
                      <WarningTriangleIcon className="h-4 w-4 shrink-0" />
                      {value7}
                    </div>
                  ) : null}
                  <Stack mt="4" layout="row" align="center" gap="2">
                    <ThemedButton
                      data-element-id="org-login-verify-code-button"
                      className="!h-11 grow !text-sm"
                      theme="slate"
                      onClick={er2}
                      disabled={value4 || !value5}
                    >
                      {value4 ? <LoadingSpinner /> : null}
                      <Trans id="hQRttt" />
                    </ThemedButton>
                    <ThemedButton
                      data-element-id="org-login-cancel-code-button"
                      className="!h-11 !text-sm"
                      theme="transparent"
                      onClick={() => callback3(false)}
                      disabled={value4}
                    >
                      <Trans id="dEgA5A" />
                    </ThemedButton>
                  </Stack>
                </div>
              ) : (
                <div>
                  {value6 ? (
                    <div
                      className={joinClassNames(
                        WARNING_NOTICE_CLASS,
                        "my-2 flex items-start gap-2",
                      )}
                    >
                      <ExclamationIcon className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>
                        <Trans id="UQfGo_" />
                      </span>
                    </div>
                  ) : null}
                  <Stack my="4">
                    <div className={joinClassNames(FIELD_LABEL_CLASS, "mb-2")}>
                      <Trans id="C3nD_1" />
                    </div>
                    <StyledTextInput
                      data-element-id="org-login-email-input"
                      type="email"
                      ref={Z10}
                      autoComplete={
                        ec2.available ? "username webauthn" : "email"
                      }
                      disabled={eg2 || !allowChangeEmail}
                      placeholder="example@gmail.com"
                      value={value3}
                      onChange={(event) => {
                        callback4(event.target.value);
                        cancelQueuedSend();
                      }}
                      onKeyDown={(event) => {
                        if ("Enter" === event.key) {
                          event.preventDefault();
                          ep2();
                        }
                      }}
                    />
                  </Stack>
                  {D10 ? (
                    <Stack my="3">
                      <CloudLoginCaptchaView
                        onVerify={V10}
                        onOff={K10}
                        onError={ef2}
                        refreshKey={refreshKey}
                      />
                    </Stack>
                  ) : null}
                  {value8 ? (
                    <div
                      role="alert"
                      className={joinClassNames(
                        WARNING_NOTICE_CLASS,
                        "my-3 flex items-start gap-2",
                      )}
                    >
                      <Account_WidthHeightView8 className="mt-0.5 h-4 w-4 shrink-0" />
                      <Stack minZero grow>
                        {value8.verificationEmailSent ? (
                          <Trans
                            id="A1e7aR"
                            values={{
                              0: value8.maskedAdminEmail,
                            }}
                            components={{
                              0: <strong className="break-words" />,
                            }}
                          />
                        ) : (
                          <ReactJsxRuntime.Fragment>
                            <Trans
                              id="5hlKro"
                              values={{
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
                                onClick={ei2}
                                disabled={N10}
                              >
                                {N10 ? <LoadingSpinner /> : null}
                                <Trans id="IN-NvY" />
                              </ThemedButton>
                            </Stack>
                          </ReactJsxRuntime.Fragment>
                        )}
                      </Stack>
                    </div>
                  ) : null}
                  {ev2 ? (
                    <div
                      role="alert"
                      className={joinClassNames(
                        ERROR_NOTICE_CLASS,
                        "my-3 flex items-center gap-2",
                      )}
                    >
                      <WarningTriangleIcon className="h-4 w-4 shrink-0" />
                      {ev2}
                    </div>
                  ) : null}
                  <Stack mt="4">
                    <ThemedButton
                      data-element-id="org-login-send-email-button"
                      className="!h-11 w-full !text-sm"
                      theme="slate"
                      onClick={ep2}
                      disabled={eg2 || isQueued || W10 || !value3 || N10}
                    >
                      {value4 || isQueued ? <LoadingSpinner /> : null}
                      <span>{ej2}</span>
                    </ThemedButton>
                  </Stack>
                  {ec2.available ? (
                    <Stack mt="3">
                      <ThemedButton
                        data-element-id="org-login-passkey-button"
                        className="!h-11 w-full !text-sm"
                        theme="outline"
                        onClick={() => {
                          cancelQueuedSend();
                          ec2.signInWithPasskey();
                        }}
                        disabled={eg2 || N10}
                      >
                        {ec2.signingIn ? (
                          <LoadingSpinner />
                        ) : (
                          <KeyIcon className="h-4 w-4 shrink-0" />
                        )}
                        <span>
                          <Trans id="WaqaCM" />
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
                          callback2(false);
                          callback6("");
                        }}
                        disabled={eg2}
                      >
                        <ArrowRightIcon className="h-4 w-4 shrink-0 rotate-180" />
                        <span>
                          <Trans id="tF5RPI" />
                        </span>
                      </ThemedButton>
                    </Stack>
                  ) : null}
                </div>
              )}
            </ReactJsxRuntime.Fragment>
          ) : null}
          {hostConfig.oauthConnections?.length && eo2 ? (
            <div className={hostConfig.allowLoginWithEmail ? "" : "mt-4"}>
              {hostConfig.allowLoginWithEmail ? (
                <Stack my="4" layout="row" align="center" gap="4">
                  <DividerLine />
                  <Text scale="sm" tone="faint">
                    <Trans id="BzEFor" />
                  </Text>
                  <DividerLine />
                </Stack>
              ) : null}
              {hostConfig.oauthConnections.map((oauthConnection) => (
                <LoginOauthButtonView
                  connection={oauthConnection}
                  key={oauthConnection.id}
                />
              ))}
            </div>
          ) : null}
        </div>
      )}
      {hostConfig.allowSSOLogin && eo2 ? (
        value ? (
          <div className={hostConfig.allowLoginWithEmail ? "" : "mt-8"}>
            {hostConfig.allowLoginWithEmail ? (
              <Stack my="4" layout="row" align="center" gap="4">
                <DividerLine />
                <Text scale="sm" tone="faint">
                  <Trans id="BzEFor" />
                </Text>
                <DividerLine />
              </Stack>
            ) : null}
            <ThemedButton
              data-element-id="org-login-use-email-button"
              className="!h-11 w-full !text-sm"
              theme="slate"
              onClick={() => callback7(false)}
            >
              {hostConfig.allowLoginWithEmail ? (
                <ReactJsxRuntime.Fragment>
                  <span>
                    <Trans id="11JwGr" />
                  </span>
                </ReactJsxRuntime.Fragment>
              ) : (
                <ReactJsxRuntime.Fragment>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 rotate-180" />
                  <span>
                    <Trans id="tF5RPI" />
                  </span>
                </ReactJsxRuntime.Fragment>
              )}
            </ThemedButton>
          </div>
        ) : (
          <Stack mt="4">
            <ThemedButton
              data-element-id="org-login-use-sso-button"
              className="!h-11 w-full !text-sm"
              theme="outline"
              onClick={() => callback7(true)}
            >
              <span>
                <Trans id="8E8Xaa" />
              </span>
            </ThemedButton>
          </Stack>
        )
      ) : null}
      {ed2 ? (
        <div
          data-element-id="org-login-owner-email-link-container"
          className={joinClassNames(MUTED_TEXT_CLASS, "mt-6 text-center")}
        >
          <button
            type="button"
            data-element-id="org-login-owner-email-link"
            className="underline underline-offset-2 hover:text-slate-900 dark:hover:text-white"
            onClick={() => {
              callback5(true);
              callback6("");
            }}
          >
            <Trans id="IqAWxf" />
          </button>
        </div>
      ) : null}
      {hostConfig.allowSSOLogin ||
      value9 ||
      hostConfig.allowLoginWithEmail ||
      hostConfig.allowGoogleLogin ||
      hostConfig.oauthConnections?.length ? null : (
        <div className={joinClassNames(ERROR_NOTICE_CLASS, "mt-4 text-center")}>
          <Trans id="_6BsWs" />
        </div>
      )}
    </Stack>
  );
}
