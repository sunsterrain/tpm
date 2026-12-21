import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { MFA_EXPIRED_ERRORS } from "../ChatPage.jsx";
import { MfaCodeForm } from "../account/MfaVerificationForm.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  FIELD_TITLE_CLASS,
  MUTED_TEXT_CLASS,
  WARNING_NOTICE_CLASS,
  LINK_BUTTON_CLASS,
  ERROR_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import {
  isPasskeySupported,
  handlePathBody,
  getMfaErrorMessage,
  getPasskeyErrorCode,
  MFA_OPEN_SECURITY_SESSION_KEY,
  LOW_RECOVERY_CODES_THRESHOLD,
} from "../account/MfaVerificationForm.jsx";
import { useLingui, Trans } from "@lingui/react";
import { startAuthentication } from "@simplewebauthn/browser";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function MfaLogin({
  workspaceName,
  adminContactEmail,
  methods,
  onRefreshMethods,
  lostAccessHelp,
  onVerified,
  onStartOver,
}) {
  let { _: l } = useLingui(),
    [loading, setLoading] = React.useState(false),
    [c, u] = React.useState(null),
    [m, x] = React.useState(false),
    [p, f] = React.useState(null),
    [b, j] = React.useState(false),
    v = !methods || methods.includes("totp"),
    [w, y] = React.useState(v ? "totp" : "recovery_code"),
    k = !methods || methods.includes("recovery_code"),
    [N, C] = React.useState(v),
    [_, O] = React.useState(false),
    [S, L] = React.useState(false),
    [M, I] = React.useState(false),
    [A, P] = React.useState(null);
  MountEffectHook(() => {
    let e = isPasskeySupported();
    O(e);
    L(true);
    e &&
      !v &&
      methods?.includes("passkey") &&
      B({
        isAutomatic: true,
      });
  });
  let D = _ && !!methods?.includes("passkey"),
    U = D && !v,
    R = U && !N,
    z = S && !v && !D,
    F = ({ json }) => {
      x(MFA_EXPIRED_ERRORS.includes(json?.error));
    },
    B = async ({ isAutomatic = false } = {}) => {
      let t;
      I(true);
      P(null);
      u(null);
      let s = await handlePathBody({
        path: "/login/passkey-options",
        body: {},
      });
      if (!s.ok) {
        I(false);
        P(
          getMfaErrorMessage({
            json: s.json,
          }),
        );
        F({
          json: s.json,
        });
        s.json?.error === "passkey_unavailable_here" &&
          (await onRefreshMethods?.());
        return;
      }
      try {
        t = await startAuthentication({
          optionsJSON: s.json.options,
        });
      } catch (error) {
        console.error(error);
        I(false);
        let t = getPasskeyErrorCode(error);
        (isAutomatic && "passkey_cancelled" === t.error) ||
          P(
            getMfaErrorMessage({
              json: t,
            }),
          );
        return;
      }
      let { ok: n, json } = await handlePathBody({
        path: "/login/verify",
        body: {
          method: "passkey",
          credential: t,
        },
      });
      if (!n) {
        I(false);
        P(
          getMfaErrorMessage({
            json,
          }),
        );
        F({
          json,
        });
        json?.error === "passkey_not_verified" && (await onRefreshMethods?.());
        return;
      }
      onVerified(json);
    },
    q = "recovery_code" === w && !R,
    W = !!lostAccessHelp,
    G = async ({ method, code: code2 }) => {
      setLoading(true);
      u(null);
      P(null);
      let { ok: s, json } = await handlePathBody({
        path: "/login/verify",
        body: {
          method,
          code: code2,
        },
      });
      if (!s) {
        u(
          getMfaErrorMessage({
            json,
            method,
          }),
        );
        x(MFA_EXPIRED_ERRORS.includes(json?.error));
        setLoading(false);
        return;
      }
      let recoveryCodesRemaining = json.recoveryCodesRemaining;
      if ("number" == typeof recoveryCodesRemaining) {
        setLoading(false);
        f({
          ...json,
          recoveryCodesRemaining,
        });
        return;
      }
      onVerified(json);
    },
    K = ({ getNewCodes }) => {
      (j(true),
      getNewCodes &&
        (window.sessionStorage.setItem(
          MFA_OPEN_SECURITY_SESSION_KEY,
          "newCodes",
        ),
        window.location.pathname.startsWith("/admin")))
        ? window.location.assign("/")
        : onVerified(p);
    };
  if (p) {
    let recoveryCodesRemaining = p.recoveryCodesRemaining,
      t = recoveryCodesRemaining <= LOW_RECOVERY_CODES_THRESHOLD;
    return (
      <div data-element-id="login-mfa-low-codes-panel" className="my-4">
        <h3 className={FIELD_TITLE_CLASS}>
          {0 === recoveryCodesRemaining ? (
            <Trans id="DKqNKj" />
          ) : 1 === recoveryCodesRemaining ? (
            <Trans id="B39-9u" />
          ) : (
            <Trans
              id="YNUvKB"
              values={{
                remaining: recoveryCodesRemaining,
              }}
            />
          )}
        </h3>
        {t ? (
          <p className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
            <Trans id="oV0MEr" />
          </p>
        ) : null}
        {t ? (
          <div className="mt-4 flex flex-col gap-2">
            <ThemedButton
              data-element-id="login-mfa-get-new-codes-button"
              className="!h-11 w-full !text-sm"
              theme="slate"
              disabled={b}
              onClick={() =>
                K({
                  getNewCodes: true,
                })
              }
            >
              {b ? <LoadingSpinner /> : null}
              <Trans id="xMp41t" />
            </ThemedButton>
            <ThemedButton
              data-element-id="login-mfa-skip-new-codes-button"
              className="!h-11 w-full !text-sm"
              theme="transparent"
              disabled={b}
              onClick={() =>
                K({
                  getNewCodes: false,
                })
              }
            >
              <Trans id="PBxg_E" />
            </ThemedButton>
          </div>
        ) : (
          <ThemedButton
            data-element-id="login-mfa-continue-button"
            className="mt-4 !h-11 w-full !text-sm"
            theme="slate"
            disabled={b}
            onClick={() =>
              K({
                getNewCodes: false,
              })
            }
          >
            {b ? <LoadingSpinner /> : null}
            <Trans id="xGVfLh" />
          </ThemedButton>
        )}
      </div>
    );
  }
  return (
    <div data-element-id="login-mfa-panel" className="my-4">
      <div className="mb-4 flex items-start gap-3">
        <ShieldIcon
          className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400"
          aria-hidden="true"
        />
        <h3 className={FIELD_TITLE_CLASS}>
          <Trans id="EIU345" />
        </h3>
      </div>
      {m ? (
        <div>
          <div
            role="alert"
            className={joinClassNames(
              WARNING_NOTICE_CLASS,
              "flex items-start gap-2",
            )}
          >
            <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{c || A}</span>
          </div>
          <ThemedButton
            data-element-id="login-mfa-start-over-button"
            className="mt-4 !h-11 w-full !text-sm"
            theme="slate"
            onClick={onStartOver}
          >
            <Trans id="i88wdJ" />
          </ThemedButton>
        </div>
      ) : v || S ? (
        R ? (
          <div
            data-element-id="login-mfa-passkey-panel"
            className="flex flex-col gap-2"
          >
            <p className={MUTED_TEXT_CLASS}>
              <Trans id="5yiTFj" />
            </p>
            {k ? (
              <div className="flex flex-col items-start">
                <button
                  type="button"
                  data-element-id="login-mfa-use-recovery-code-button"
                  className={joinClassNames(
                    LINK_BUTTON_CLASS,
                    "-my-2.5 py-2.5",
                  )}
                  disabled={M}
                  onClick={() => {
                    P(null);
                    C(true);
                  }}
                >
                  <Trans id="8wYUzl" />
                </button>
              </div>
            ) : null}
            {A ? (
              <div
                role="alert"
                className={joinClassNames(
                  ERROR_NOTICE_CLASS,
                  "mt-2 flex items-start gap-2",
                )}
              >
                <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="min-w-0 flex-1">{A}</div>
              </div>
            ) : null}
            <div className="mt-2 flex flex-col gap-2">
              <ThemedButton
                data-element-id="login-mfa-passkey-button"
                theme="slate"
                className="w-full !h-11"
                disabled={M}
                onClick={() => B()}
              >
                {M ? <LoadingSpinner /> : null}
                {A ? <Trans id="KDw4GX" /> : <Trans id="Zdaw40" />}
              </ThemedButton>
              <ThemedButton
                data-element-id="login-mfa-passkey-cancel-button"
                theme="transparent"
                className="w-full !h-11"
                disabled={M}
                onClick={onStartOver}
              >
                <Trans id="dEgA5A" />
              </ThemedButton>
            </div>
          </div>
        ) : (
          <ReactJsxRuntime.Fragment>
            {z ? (
              <p
                data-element-id="login-mfa-passkey-unavailable-note"
                className={joinClassNames(MUTED_TEXT_CLASS, "mb-3")}
              >
                {_ ? <Trans id="K-21O5" /> : <Trans id="pdEuQi" />}
              </p>
            ) : null}
            <MfaCodeForm
              data-element-id="login-mfa-form"
              submitLabel={l({
                id: "sQia9P",
              })}
              showHelp={false}
              allowRecoveryCode={k}
              allowAuthenticator={v}
              onMethodChange={(e) => {
                y(e);
                P(null);
              }}
              submitTheme="slate"
              fullWidthSubmit={true}
              onSubmit={G}
              onCancel={onStartOver}
              extraMethodAction={
                D && ("totp" === w || !v) ? (
                  <button
                    type="button"
                    data-element-id="login-mfa-use-passkey-button"
                    className={joinClassNames(
                      LINK_BUTTON_CLASS,
                      "inline-flex items-center gap-2 py-1",
                    )}
                    disabled={loading || M}
                    onClick={() => {
                      if (U) {
                        u(null);
                        C(false);
                        return;
                      }
                      B();
                    }}
                  >
                    {M ? <LoadingSpinner /> : null}
                    <Trans id="IPYRha" />
                  </button>
                ) : null
              }
              loading={loading}
              disabled={M}
              error={c || A}
              key={N ? "code" : "initial"}
            />
          </ReactJsxRuntime.Fragment>
        )
      ) : (
        <div
          data-element-id="login-mfa-checking-methods"
          className="min-h-[9rem]"
        />
      )}
      {!m && (W || q) ? (
        <p
          data-element-id="login-mfa-lost-access-help"
          className={joinClassNames(
            MUTED_TEXT_CLASS,
            "mt-4 border-t border-slate-200 pt-4 dark:border-white/10",
          )}
        >
          {(() => {
            if ("support" === lostAccessHelp)
              return q ? (
                <Trans
                  id="m5F5Wx"
                  components={{
                    0: (
                      <a
                        data-element-id="login-mfa-support-email-link"
                        className="break-words font-medium text-blue-600 hover:underline dark:text-blue-400"
                        href="mailto:support@typingmind.com"
                      />
                    ),
                  }}
                />
              ) : (
                <Trans
                  id="kKArvs"
                  components={{
                    0: (
                      <a
                        data-element-id="login-mfa-support-email-link"
                        className="break-words font-medium text-blue-600 hover:underline dark:text-blue-400"
                        href="mailto:support@typingmind.com"
                      />
                    ),
                  }}
                />
              );
            let s = adminContactEmail ? (
              W ? (
                <a
                  data-element-id="login-mfa-admin-email-link"
                  className="break-words font-medium text-blue-600 hover:underline dark:text-blue-400"
                  href={`mailto:${adminContactEmail}`}
                >
                  {adminContactEmail}
                </a>
              ) : (
                <span className="break-words">{adminContactEmail}</span>
              )
            ) : null;
            return q ? (
              s && workspaceName ? (
                <Trans
                  id="VcZHlU"
                  values={{
                    workspaceName,
                    adminContact: s,
                  }}
                />
              ) : workspaceName ? (
                <Trans
                  id="o70OqX"
                  values={{
                    workspaceName,
                  }}
                />
              ) : (
                <Trans id="yiBZ1l" />
              )
            ) : s && workspaceName ? (
              <Trans
                id="Uee1f0"
                values={{
                  workspaceName,
                  adminContact: s,
                }}
              />
            ) : workspaceName ? (
              <Trans
                id="qLT4Vz"
                values={{
                  workspaceName,
                }}
              />
            ) : (
              <Trans id="_dz42L" />
            );
          })()}
        </p>
      ) : null}
    </div>
  );
}
