import { renderOrgLoginPanel } from "./OrganizationLoginViews/OrgLoginPanel.jsx";
import * as React from "react";
import { ChatRuntimeContextApi, HostedUserProviderApi, Translation, MfaVerificationFormSection1, aF, ChatUtilitiesApi, ApiErrorTranslationsApi, az, aE, SimplewebauthnBrowser3, aP, SimplewebauthnBrowser, aT, SimplewebauthnBrowser2, CloudLoginFormSection1, AccountFormStylesApi, AccountSection3, StyledTextInputApi, WarningTriangleIconApi, ThemedButtonApi, LoadingSpinnerApi, WidthHeightView11, CloudLoginFormSection2, WidthHeightView5, ArrowRightIconApi, LoginOauthButtonView } from "../ChatPage.jsx";
import { handlePathBody2 } from "./handlePathBody2.jsx";
import { TrustConnection } from "./TrustConnection.jsx";
import { MfaLogin } from "./MfaLogin.jsx";
import { OrgLoginSsoConnectionButtonView } from "./OrgLoginSsoConnectionButtonView.jsx";
import { OrgLoginGoogleButtonView } from "./OrgLoginGoogleButtonView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function OrganizationLogin({
  hostConfig,
  onLoggedIn,
  defaultEmail = "",
  allowChangeEmail = true
}) {
  let [n, i] = (0, React.useState)(null),
    [r, l] = (0, React.useState)(defaultEmail),
    [o, d] = (0, React.useState)(false),
    [c, u] = (0, React.useState)(""),
    [m, x] = (0, React.useState)(false),
    [p, f] = (0, React.useState)(false),
    [b, j] = (0, React.useState)(false),
    [v, w] = (0, React.useState)(false),
    [y, k] = (0, React.useState)(null),
    [N, C] = (0, React.useState)(false),
    [_, O] = (0, React.useState)(null),
    [S, L] = (0, React.useState)(null),
    M = (0, ChatRuntimeContextApi.s)(),
    {
      user
    } = (0, HostedUserProviderApi.y)(),
    {
      i18n,
      _: P
    } = (0, Translation.z)(),
    D = !!hostConfig.emailLoginCaptchaRequired,
    [U, R] = (0, React.useState)(""),
    [z, F] = (0, React.useState)(false),
    [refreshKey, setRefreshKey] = (0, React.useState)(0),
    [W, G] = (0, React.useState)(false),
    K = (0, React.useCallback)(() => F(true), []),
    V = (0, React.useCallback)(e => {
      R(e), e && G(false);
    }, []),
    Y = !D || z || !!U,
    J = (0, React.useRef)(null),
    Z = (0, React.useRef)(null);
  (0, React.useEffect)(() => {
    l(defaultEmail), setTimeout(() => {
      Z.current?.focus();
    }, []);
  }, [defaultEmail]), (0, React.useEffect)(() => {
    new URL(window.location.href).searchParams.get("trylogin") && f(true);
  }, []);
  let X = async () => {
    let {
      ok: e,
      json
    } = await (0, MfaVerificationFormSection1.K)({
      path: "/login",
      method: "GET"
    });
    return !!e && !!json.pending && (O(json), true);
  };
  (0, React.useEffect)(() => {
    new URL(window.location.href).searchParams.get("mfa") ? X() : window.sessionStorage.removeItem(aF);
  }, []), (0, React.useEffect)(() => {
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
      user?.externalUserID === "anonymous" && M?.serverHostConfig?.publicModeAllowLogin && (window.localStorage.clear(), await (0, ChatUtilitiesApi.ff)()), setTimeout(() => {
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
            i((0, ApiErrorTranslationsApi.f)({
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
      let [a, n] = (0, React.useState)(true),
        [i, r] = (0, React.useState)(false),
        [l, o] = (0, React.useState)(""),
        [d, c] = (0, React.useState)(0),
        u = (0, React.useRef)(0),
        m = (0, React.useRef)(false),
        h = (0, React.useRef)(null),
        x = (0, React.useRef)(onSignedIn);
      x.current = onSignedIn;
      let p = (0, React.useRef)(onAttemptStart);
      p.current = onAttemptStart;
      let f = (0, React.useCallback)(() => c(e => e + 1), []);
      (0, React.useEffect)(() => {
        n((0, MfaVerificationFormSection1.h)());
      }, []);
      let g = !!enabled && a,
        b = (0, React.useCallback)(async e => {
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
      return (0, React.useEffect)(() => {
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
          if (!(await (0, SimplewebauthnBrowser3.f)()) || s()) return;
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
            e = await (0, SimplewebauthnBrowser.f)({
              optionsJSON: json.options,
              useBrowserAutofill: true
            });
          } catch (error) {
            aT(error) || console.error(error);
            return;
          }
          clearTimeout(r), s() || (await b(e));
        })(), () => {
          e = true, clearTimeout(h.current), document.removeEventListener("visibilitychange", a), SimplewebauthnBrowser2.f.cancelCeremony();
        };
      }, [g, d, f, b]), {
        available: g,
        signingIn: i,
        error: l,
        signInWithPasskey: async () => {
          u.current += 1, m.current = true, clearTimeout(h.current), r(true), o(""), p.current?.(), SimplewebauthnBrowser2.f.cancelCeremony();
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
              t = await (0, SimplewebauthnBrowser.f)({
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
    eu = (0, React.useRef)(""),
    {
      isQueued,
      requestSend,
      cancelQueuedSend
    } = (0, CloudLoginFormSection1.f)({
      isReady: Y,
      isBusy: m || W || ec.signingIn,
      send: () => {
        r === eu.current && en();
      }
    }),
    ep = () => {
      r && (eu.current = r, requestSend());
    },
    ef = (0, React.useCallback)(() => {
      G(true), cancelQueuedSend();
    }, [cancelQueuedSend]),
    eg = m || ec.signingIn,
    eb = hostConfig.allowPublicUse && hostConfig.publicModeAllowSignUp,
    ej = <Translation.O id={"11JwGr"} />;
  isQueued ? ej = <Translation.O id={"QOq-NN"} /> : eb && (ej = <Translation.O id={"FK_gUg"} />);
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
