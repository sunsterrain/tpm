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
export function renderOrgLoginPanel({
  b,
  hostConfig,
  eo,
  el,
  o,
  r,
  J,
  m,
  c,
  u,
  er,
  p,
  f,
  d,
  n,
  Z,
  ec,
  eg,
  allowChangeEmail,
  l,
  cancelQueuedSend,
  ep,
  D,
  V,
  K,
  ef,
  refreshKey,
  y,
  ei,
  N,
  ev,
  isQueued,
  W,
  ej,
  v,
  w,
  i,
  j,
  ed,
}) {
  return (
    <div data-element-id="org-login-panel" className="mx-auto w-full max-w-md">
      {b ? (
        <OrgLoginSsoConnectionButtonView hostConfig={hostConfig} />
      ) : (
        <div>
          {hostConfig.allowGoogleLogin && eo ? (
            <div className="mt-4">
              <OrgLoginGoogleButtonView />
              {hostConfig.allowLoginWithEmail ? (
                <div className="my-4 flex items-center gap-4">
                  <hr className="flex-1 border-slate-200 dark:border-white/10" />
                  <span className="text-sm text-slate-400 dark:text-slate-500">
                    <Trans id="BzEFor" />
                  </span>
                  <hr className="flex-1 border-slate-200 dark:border-white/10" />
                </div>
              ) : null}
            </div>
          ) : null}
          {el ? (
            <ReactJsxRuntime.Fragment>
              {o ? (
                <div data-element-id="org-login-code-panel">
                  <div className="my-4">
                    <div className={MUTED_TEXT_CLASS}>
                      <Trans id="PmlOY8" />
                    </div>
                    <div className="my-3 flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 font-semibold text-slate-900 dark:bg-white/10 dark:text-white">
                      <Account_WidthHeightView8 className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" />
                      <span className="min-w-0 break-all">{r}</span>
                    </div>
                    <div className={joinClassNames(FIELD_LABEL_CLASS, "mb-2")}>
                      <Trans id="qF0AL2" />
                    </div>
                    <StyledTextInput
                      data-element-id="org-login-code-input"
                      ref={J}
                      type="text"
                      disabled={m}
                      placeholder="XXXXXXXX"
                      value={c}
                      onChange={(e) => u(e.target.value)}
                      onKeyDown={(e) => {
                        if ("Enter" === e.key) {
                          e.preventDefault();
                          er();
                        }
                      }}
                    />
                  </div>
                  {!hostConfig.alternativeLoginSupported || p ? null : (
                    <div className={MUTED_TEXT_CLASS}>
                      <Trans
                        id="4-9ATe"
                        components={{
                          0: (
                            <button
                              data-element-id="org-login-alternative-method-button"
                              className={INLINE_LINK_CLASS}
                              onClick={() => {
                                f(true);
                                d(false);
                              }}
                            />
                          ),
                        }}
                      />
                    </div>
                  )}
                  {n ? (
                    <div
                      role="alert"
                      className={joinClassNames(
                        ERROR_NOTICE_CLASS,
                        "my-3 flex items-center gap-2",
                      )}
                    >
                      <WarningTriangleIcon className="h-4 w-4 shrink-0" />
                      {n}
                    </div>
                  ) : null}
                  <div className="mt-4 flex items-center gap-2">
                    <ThemedButton
                      data-element-id="org-login-verify-code-button"
                      className="!h-11 grow !text-sm"
                      theme="slate"
                      onClick={er}
                      disabled={m || !c}
                    >
                      {m ? <LoadingSpinner /> : null}
                      <Trans id="hQRttt" />
                    </ThemedButton>
                    <ThemedButton
                      data-element-id="org-login-cancel-code-button"
                      className="!h-11 !text-sm"
                      theme="transparent"
                      onClick={() => d(false)}
                      disabled={m}
                    >
                      <Trans id="dEgA5A" />
                    </ThemedButton>
                  </div>
                </div>
              ) : (
                <div>
                  {p ? (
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
                  <div className="my-4">
                    <div className={joinClassNames(FIELD_LABEL_CLASS, "mb-2")}>
                      <Trans id="C3nD_1" />
                    </div>
                    <StyledTextInput
                      data-element-id="org-login-email-input"
                      type="email"
                      ref={Z}
                      autoComplete={
                        ec.available ? "username webauthn" : "email"
                      }
                      disabled={eg || !allowChangeEmail}
                      placeholder="example@gmail.com"
                      value={r}
                      onChange={(e) => {
                        l(e.target.value);
                        cancelQueuedSend();
                      }}
                      onKeyDown={(e) => {
                        if ("Enter" === e.key) {
                          e.preventDefault();
                          ep();
                        }
                      }}
                    />
                  </div>
                  {D ? (
                    <div className="my-3">
                      <CloudLoginCaptchaView
                        onVerify={V}
                        onOff={K}
                        onError={ef}
                        refreshKey={refreshKey}
                      />
                    </div>
                  ) : null}
                  {y ? (
                    <div
                      role="alert"
                      className={joinClassNames(
                        WARNING_NOTICE_CLASS,
                        "my-3 flex items-start gap-2",
                      )}
                    >
                      <Account_WidthHeightView8 className="mt-0.5 h-4 w-4 shrink-0" />
                      <div className="min-w-0 flex-1">
                        {y.verificationEmailSent ? (
                          <Trans
                            id="A1e7aR"
                            values={{
                              0: y.maskedAdminEmail,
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
                                0: y.maskedAdminEmail,
                              }}
                              components={{
                                0: <strong className="break-words" />,
                              }}
                            />
                            <div className="mt-2">
                              <ThemedButton
                                data-element-id="org-login-resend-verification-button"
                                className="!h-10 !text-sm"
                                onClick={ei}
                                disabled={N}
                              >
                                {N ? <LoadingSpinner /> : null}
                                <Trans id="IN-NvY" />
                              </ThemedButton>
                            </div>
                          </ReactJsxRuntime.Fragment>
                        )}
                      </div>
                    </div>
                  ) : null}
                  {ev ? (
                    <div
                      role="alert"
                      className={joinClassNames(
                        ERROR_NOTICE_CLASS,
                        "my-3 flex items-center gap-2",
                      )}
                    >
                      <WarningTriangleIcon className="h-4 w-4 shrink-0" />
                      {ev}
                    </div>
                  ) : null}
                  <div className="mt-4">
                    <ThemedButton
                      data-element-id="org-login-send-email-button"
                      className="!h-11 w-full !text-sm"
                      theme="slate"
                      onClick={ep}
                      disabled={eg || isQueued || W || !r || N}
                    >
                      {m || isQueued ? <LoadingSpinner /> : null}
                      <span>{ej}</span>
                    </ThemedButton>
                  </div>
                  {ec.available ? (
                    <div className="mt-3">
                      <ThemedButton
                        data-element-id="org-login-passkey-button"
                        className="!h-11 w-full !text-sm"
                        theme="outline"
                        onClick={() => {
                          cancelQueuedSend();
                          ec.signInWithPasskey();
                        }}
                        disabled={eg || N}
                      >
                        {ec.signingIn ? (
                          <LoadingSpinner />
                        ) : (
                          <KeyIcon className="h-4 w-4 shrink-0" />
                        )}
                        <span>
                          <Trans id="WaqaCM" />
                        </span>
                      </ThemedButton>
                    </div>
                  ) : null}
                  {v ? (
                    <div className="mt-3">
                      <ThemedButton
                        data-element-id="org-login-owner-email-back-button"
                        className="!h-11 w-full !text-sm"
                        theme="transparent"
                        onClick={() => {
                          w(false);
                          f(false);
                          i("");
                        }}
                        disabled={eg}
                      >
                        <ArrowRightIcon className="h-4 w-4 shrink-0 rotate-180" />
                        <span>
                          <Trans id="tF5RPI" />
                        </span>
                      </ThemedButton>
                    </div>
                  ) : null}
                </div>
              )}
            </ReactJsxRuntime.Fragment>
          ) : null}
          {hostConfig.oauthConnections?.length && eo ? (
            <div className={hostConfig.allowLoginWithEmail ? "" : "mt-4"}>
              {hostConfig.allowLoginWithEmail ? (
                <div className="my-4 flex items-center gap-4">
                  <hr className="flex-1 border-slate-200 dark:border-white/10" />
                  <span className="text-sm text-slate-400 dark:text-slate-500">
                    <Trans id="BzEFor" />
                  </span>
                  <hr className="flex-1 border-slate-200 dark:border-white/10" />
                </div>
              ) : null}
              {hostConfig.oauthConnections.map((e) => (
                <LoginOauthButtonView connection={e} key={e.id} />
              ))}
            </div>
          ) : null}
        </div>
      )}
      {hostConfig.allowSSOLogin && eo ? (
        b ? (
          <div className={hostConfig.allowLoginWithEmail ? "" : "mt-8"}>
            {hostConfig.allowLoginWithEmail ? (
              <div className="my-4 flex items-center gap-4">
                <hr className="flex-1 border-slate-200 dark:border-white/10" />
                <span className="text-sm text-slate-400 dark:text-slate-500">
                  <Trans id="BzEFor" />
                </span>
                <hr className="flex-1 border-slate-200 dark:border-white/10" />
              </div>
            ) : null}
            <ThemedButton
              data-element-id="org-login-use-email-button"
              className="!h-11 w-full !text-sm"
              theme="slate"
              onClick={() => j(false)}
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
          <div className="mt-4">
            <ThemedButton
              data-element-id="org-login-use-sso-button"
              className="!h-11 w-full !text-sm"
              theme="outline"
              onClick={() => j(true)}
            >
              <span>
                <Trans id="8E8Xaa" />
              </span>
            </ThemedButton>
          </div>
        )
      ) : null}
      {ed ? (
        <div
          data-element-id="org-login-owner-email-link-container"
          className={joinClassNames(MUTED_TEXT_CLASS, "mt-6 text-center")}
        >
          <button
            type="button"
            data-element-id="org-login-owner-email-link"
            className="underline underline-offset-2 hover:text-slate-900 dark:hover:text-white"
            onClick={() => {
              w(true);
              i("");
            }}
          >
            <Trans id="IqAWxf" />
          </button>
        </div>
      ) : null}
      {hostConfig.allowSSOLogin ||
      v ||
      hostConfig.allowLoginWithEmail ||
      hostConfig.allowGoogleLogin ||
      hostConfig.oauthConnections?.length ? null : (
        <div className={joinClassNames(ERROR_NOTICE_CLASS, "mt-4 text-center")}>
          <Trans id="_6BsWs" />
        </div>
      )}
    </div>
  );
}
