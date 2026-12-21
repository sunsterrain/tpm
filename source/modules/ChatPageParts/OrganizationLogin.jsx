import { renderOrgLoginPanel } from "./OrganizationLoginViews/OrgLoginPanel.jsx";
import * as React from "react";
import { aF, az, aE, aP, aT } from "../ChatPage.jsx";
import { handleIsReadyIsBusy } from "../account/CloudLoginForm.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { ff as ChatUtilities_ff } from "../ChatUtilities.jsx";
import { handlePathBody, MfaVerificationForm_h } from "../account/MfaVerificationForm.jsx";
import { HostedUserProvider_y } from "../account/HostedUserProvider.jsx";
import { ChatRuntimeContext_s } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { startRegistration, startAuthentication, WebAuthnAbortService } from "@simplewebauthn/browser";
import { handlePathBody2 } from "./handlePathBody2.jsx";
import { TrustConnection } from "./TrustConnection.jsx";
import { MfaLogin } from "./MfaLogin.jsx";
import "./OrgLoginSsoConnectionButtonView.jsx";
import "./OrgLoginGoogleButtonView.jsx";
import "react/jsx-runtime";
export function OrganizationLogin({
  hostConfig,
  onLoggedIn,
  defaultEmail = "",
  allowChangeEmail = true
}) {
  let [n, i] = React.useState(null),
    [r, l] = React.useState(defaultEmail),
    [o, d] = React.useState(false),
    [c, u] = React.useState(""),
    [m, x] = React.useState(false),
    [p, f] = React.useState(false),
    [b, j] = React.useState(false),
    [v, w] = React.useState(false),
    [y, k] = React.useState(null),
    [N, C] = React.useState(false),
    [_, O] = React.useState(null),
    [S, L] = React.useState(null),
    M = ChatRuntimeContext_s(),
    {
      user
    } = HostedUserProvider_y(),
    {
      i18n,
      _: P
    } = useLingui(),
    D = !!hostConfig.emailLoginCaptchaRequired,
    [U, R] = React.useState(""),
    [z, F] = React.useState(false),
    [refreshKey, setRefreshKey] = React.useState(0),
    [W, G] = React.useState(false),
    K = React.useCallback(() => F(true), []),
    V = React.useCallback(e => {
      R(e), e && G(false);
    }, []),
    Y = !D || z || !!U,
    J = React.useRef(null),
    Z = React.useRef(null);
  React.useEffect(() => {
    l(defaultEmail), setTimeout(() => {
      Z.current?.focus();
    }, []);
  }, [defaultEmail]), React.useEffect(() => {
    new URL(window.location.href).searchParams.get("trylogin") && f(true);
  }, []);
  let X = async () => {
    let {
      ok: e,
      json
    } = await handlePathBody({
      path: "/login",
      method: "GET"
    });
    return !!e && !!json.pending && (O(json), true);
  };
  React.useEffect(() => {
    new URL(window.location.href).searchParams.get("mfa") ? X() : window.sessionStorage.removeItem(aF);
  }, []), React.useEffect(() => {
    new URL(window.location.href).searchParams.get("connectionTrust") && (async () => {
      try {
        let e = await fetch("/api/hosted-users/connection-trust"),
          t = await e.json();
        if (e.ok && t.pending) return void L(t);
      } catch (error) {
        console.error(error);
      }
      Q();
    })();
  }, []);
  let Q = () => {
      let uRL = new URL(window.location.href);
      uRL.searchParams.has("connectionTrust") && (uRL.searchParams.delete("connectionTrust"), window.history.replaceState(null, "", uRL.toString()));
    },
    ee = async ({
      redirectPath,
      mfaRequired
    }) => {
      Q();
      let s = redirectPath || (() => {
        let e = window.localStorage.getItem("returnURL");
        if (!e) return null;
        try {
          return new URL(e, window.location.origin).origin === window.location.origin ? e : null;
        } catch {
          return null;
        }
      })();
      if (mfaRequired) {
        s && window.sessionStorage.setItem(aF, s), et(), L(null), await X();
        return;
      }
      if (s) {
        window.location.href = s;
        return;
      }
      ea();
    },
    et = () => {
      let uRL = new URL(window.location.href);
      uRL.searchParams.set("mfa", "1"), window.history.replaceState(null, "", uRL.toString());
    },
    es = () => {
      let uRL = new URL(window.location.href);
      uRL.searchParams.has("mfa") && (uRL.searchParams.delete("mfa"), window.history.replaceState(null, "", uRL.toString()));
    },
    ea = async () => {
      user?.externalUserID === "anonymous" && M?.serverHostConfig?.publicModeAllowLogin && (window.localStorage.clear(), await ChatUtilities_ff()), setTimeout(() => {
        onLoggedIn?.();
      }, 2e3);
    },
    en = async () => {
      if (Y && r) {
        D && (R(""), G(false), setRefreshKey(e => e + 1));
        try {
          x(true), i(""), ec.clearError(), k(null);
          let t = window.localStorage.getItem("SKIP_EMAIL"),
            s = await fetch("/api/hosted-users/login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                email: r,
                orgID: hostConfig.orgID,
                skipEmail: t,
                useAltLogin: p,
                ...(D ? {
                  cfToken: U
                } : {})
              })
            });
          if (s.status >= 400) {
            let e = await s.json();
            if ("org_unverified" === e.error) {
              k({
                maskedAdminEmail: e.maskedAdminEmail,
                verificationEmailSent: false
              }), x(false);
              return;
            }
            i(handleI18nMessage({
              i18n,
              message: e.userMessage
            }) || i18n._(az)), x(false);
            return;
          }
          if (!s.ok) {
            i(i18n._(az)), x(false);
            return;
          }
          d(true), setTimeout(() => {
            J.current?.focus();
          }, 100);
        } catch (error) {
          console.error(error), i(az);
        }
        x(false);
      }
    },
    ei = async () => {
      try {
        C(true), i("");
        let t = await fetch("/api/hosted-users/resend-org-verification", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: r,
            orgID: hostConfig.orgID
          })
        });
        if (t.status >= 400) {
          let e = await t.json();
          i(e.userMessage || az);
          return;
        }
        if (!t.ok) return void i(az);
        k(e => e ? {
          ...e,
          verificationEmailSent: true
        } : e);
      } catch (error) {
        console.error(error), i(az);
      } finally {
        C(false);
      }
    },
    er = async () => {
      try {
        x(true), i("");
        let t = await fetch("/api/hosted-users/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: r,
            code: c,
            orgID: hostConfig.orgID
          }),
          credentials: "include"
        });
        if (t.status >= 400) {
          let e = await t.json();
          i(e.userMessage || az), x(false);
          return;
        }
        if (!t.ok) {
          i(az), x(false);
          return;
        }
        if ((await t.json().catch(() => ({}))).mfaRequired) {
          (await X()) || O({
            pending: true
          }), x(false);
          return;
        }
        await ea();
      } catch (error) {
        console.error(error), i(az);
      }
    },
    el = hostConfig.allowLoginWithEmail || v,
    eo = !p && !o && !_ && !v,
    ed = !hostConfig.allowLoginWithEmail && !v && !b,
    ec = function ({
      enabled,
      onSignedIn,
      onAttemptStart
    }) {
      let [a, n] = React.useState(true),
        [i, r] = React.useState(false),
        [l, o] = React.useState(""),
        [d, c] = React.useState(0),
        u = React.useRef(0),
        m = React.useRef(false),
        h = React.useRef(null),
        x = React.useRef(onSignedIn);
      x.current = onSignedIn;
      let p = React.useRef(onAttemptStart);
      p.current = onAttemptStart;
      let f = React.useCallback(() => c(e => e + 1), []);
      React.useEffect(() => {
        n(MfaVerificationForm_h());
      }, []);
      let g = !!enabled && a,
        b = React.useCallback(async e => {
          r(true), o(""), p.current?.();
          let {
            ok: t,
            json
          } = await handlePathBody2({
            path: "/verify",
            body: {
              credential: e
            }
          });
          return t ? (x.current?.(), true) : (r(false), o(aE(json)), f(), false);
        }, [f]);
      return React.useEffect(() => {
        if (!g) return;
        let e = false,
          t = u.current,
          s = () => e || m.current || u.current !== t,
          a = () => {
            if (!s()) {
              if (!document.hidden) return void f();
              document.addEventListener("visibilitychange", a, {
                once: true
              });
            }
          };
        return (async () => {
          let e;
          if (!(await startRegistration()) || s()) return;
          let {
            ok: t,
            json
          } = await aP();
          if (!t || s()) return;
          let i = Math.max((json.expiresInSeconds || 0) - 30, 30);
          clearTimeout(h.current);
          let r = setTimeout(a, 1e3 * i);
          h.current = r;
          try {
            e = await startAuthentication({
              optionsJSON: json.options,
              useBrowserAutofill: true
            });
          } catch (error) {
            aT(error) || console.error(error);
            return;
          }
          clearTimeout(r), s() || (await b(e));
        })(), () => {
          e = true, clearTimeout(h.current), document.removeEventListener("visibilitychange", a), WebAuthnAbortService.cancelCeremony();
        };
      }, [g, d, f, b]), {
        available: g,
        signingIn: i,
        error: l,
        signInWithPasskey: async () => {
          u.current += 1, m.current = true, clearTimeout(h.current), r(true), o(""), p.current?.(), WebAuthnAbortService.cancelCeremony();
          let e = false;
          try {
            let t,
              {
                ok: s,
                json
              } = await aP();
            if (!s) {
              r(false), o(aE(json));
              return;
            }
            try {
              t = await startAuthentication({
                optionsJSON: json.options
              });
            } catch (error) {
              r(false), aT(error) || (console.error(error), o(aE(null)));
              return;
            }
            e = await b(t);
          } finally {
            m.current = false, e || f();
          }
        },
        clearError: () => o("")
      };
    }({
      enabled: hostConfig.allowPasskeyLogin && hostConfig.allowLoginWithEmail && !!allowChangeEmail && !b && !o && !_,
      onSignedIn: ea,
      onAttemptStart: () => i("")
    }),
    eu = React.useRef(""),
    {
      isQueued,
      requestSend,
      cancelQueuedSend
    } = handleIsReadyIsBusy({
      isReady: Y,
      isBusy: m || W || ec.signingIn,
      send: () => {
        r === eu.current && en();
      }
    }),
    ep = () => {
      r && (eu.current = r, requestSend());
    },
    ef = React.useCallback(() => {
      G(true), cancelQueuedSend();
    }, [cancelQueuedSend]),
    eg = m || ec.signingIn,
    eb = hostConfig.allowPublicUse && hostConfig.publicModeAllowSignUp,
    ej = <Trans id={"11JwGr"} />;
  isQueued ? ej = <Trans id={"QOq-NN"} /> : eb && (ej = <Trans id={"FK_gUg"} />);
  let ev = n || ec.error;
  return S ? <div className={"mx-auto w-full max-w-md"}>
      {<TrustConnection maskedEmail={S.maskedEmail} connectionType={S.connectionType} connectionName={S.connectionName} onVerified={ee} onStartOver={() => {
      L(null), Q();
    }} />}
    </div> : _ ? <div className={"mx-auto w-full max-w-md"}>
      {<MfaLogin workspaceName={hostConfig.name} adminContactEmail={_.adminContactEmail} methods={_.methods} onRefreshMethods={X} lostAccessHelp={_.lostAccessHelp} onStartOver={() => {
      O(null), u(""), d(false), x(false), i(""), es(), window.sessionStorage.removeItem(aF);
    }} onVerified={e => {
      es();
      let t = e?.redirectPath || window.sessionStorage.getItem(aF);
      if (window.sessionStorage.removeItem(aF), t) {
        window.location.href = t;
        return;
      }
      ea();
    }} />}
    </div> : renderOrgLoginPanel({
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
    ed
  });
}
