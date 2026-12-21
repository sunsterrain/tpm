import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { renderAccountSecuritySection } from "./AccountSecuritySectionViews/AccountSecuritySection.jsx";
import "react/jsx-runtime";
import { AccountProfileSection } from "./AccountProfileSection.jsx";
import { Trans, useLingui } from "@lingui/react";
import "../icons/LoadingSpinner.jsx";
import "./MfaMethodChooser.jsx";
import "./PasskeyManagement.jsx";
import "./MfaProofForm.jsx";
import "./MfaRecoveryCodesPanel.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import "../ui/DialogSectionHeading.jsx";
import * as React from "react";
import { toast } from "react-hot-toast";
import "../ui/ThemedButton.jsx";
import "../icons/WarningTriangleIcon.jsx";
import "../ui/AccountFormStyles.jsx";
import { useHostedUser } from "./HostedUserProvider.jsx";
import {
  MfaVerificationForm,
  handlePathBody,
  setMfaVerificationState,
  MFA_STATUS_CHANGED_EVENT,
  getMfaErrorMessage,
  isPasskeySupported,
  MfaVerificationForm__,
  getPasskeyDomains,
  LOW_RECOVERY_CODES_THRESHOLD,
} from "./MfaVerificationForm.jsx";
let m =
  "ring-1 ring-inset inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium";
function EnabledView({ enabled }) {
  return enabled ? (
    <span
      className={joinClassNames(
        m,
        "bg-green-50 text-green-700 ring-green-200 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-400/30",
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
      <Trans id="Z5HWHd" />
    </span>
  ) : (
    <span
      className={joinClassNames(
        m,
        "bg-slate-900/5 text-slate-600 ring-slate-200 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10",
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
      <Trans id="az8lvo" />
    </span>
  );
}
let N = ["setup_required", "verify_required"];
let C = ["met", "verify_required"];
function formatMfaRequirementDate({ i18n, requiredFrom }) {
  if (!requiredFrom) return null;
  let date = new Date(requiredFrom);
  if (!Number.isFinite(date.getTime())) return null;
  let a = date.getFullYear() === new Date().getFullYear();
  return i18n.date(date, {
    month: "short",
    day: "numeric",
    ...(a
      ? {}
      : {
          year: "numeric",
        }),
  });
}
function getMfaBannerDismissedKey({ orgID, userID, requiredFrom }) {
  return `TM_ORG_MFA_BANNER_DISMISSED:${orgID || ""}:${userID || ""}:${requiredFrom || ""}`;
}
function isMfaRequirementBannerState(e) {
  return N.includes(e?.state);
}
let O = null;
let S = (e) => (O ? (e && O.userID === e ? O : (e && (O = null), null)) : null);
let _ = new Set();
let L = new Set();
let A = null;
let E = (e) => {
  A = e;
  L.forEach((e) => e(A));
};
let R = (e) => {
  if (A === e) {
    A = null;
    L.forEach((e) => e(A));
  }
};
let T = null;
let I = 0;
let P = 0;
let B = () => (I += 1);
let H = (e) => {
  let t = e?.parentElement;
  for (; t; ) {
    let { overflowY } = window.getComputedStyle(t);
    if (
      ("auto" === overflowY || "scroll" === overflowY) &&
      t.scrollHeight > t.clientHeight
    )
      return t;
    t = t.parentElement;
  }
  return document.scrollingElement;
};
function AccountSecurity({
  initialView = "overview",
  showLoadingPlaceholder = false,
  onBusyChange,
}) {
  let { i18n, _: I } = useLingui(),
    { user } = useHostedUser(),
    U = user?.id || null,
    [z, W] = React.useState(() =>
      S(U) ? "codes" : "newCodes" === initialView ? "newCodes" : "overview",
    ),
    [G] = React.useState(U),
    q = React.useRef(true);
  React.useEffect(() => {
    q.current = true;
    return () => {
      q.current = false;
    };
  }, []);
  React.useEffect(() => {
    U && (T = U);
  }, [U]);
  let F = React.useRef(0),
    K = ({ requestID, codes: t, entryName: s }) =>
      (({ userID, requestID: t, codes: s, entryName: a }) => {
        let l = t <= P;
        return (
          !!userID &&
          userID === T &&
          !l &&
          ((P = t),
          (O = {
            userID,
            codes: s,
            entryName: a,
          }),
          _.forEach((e) => e(O)),
          true)
        );
      })({
        userID: G,
        requestID,
        codes: t,
        entryName: s,
      }),
    [Z, V] = React.useState(() => !!U && A === U),
    Q = !!G && G === U && !Z;
  React.useEffect(() => {
    let e = (e) => V(!!U && e === U);
    L.add(e);
    e(A);
    return () => {
      L.delete(e);
    };
  }, [U]);
  React.useEffect(() => {
    let e = (e) => {
      if (e.userID === G && e.userID === U) {
        setCodes(e.codes);
        setEntryName(e.entryName);
        ea(false);
        em("codes");
      }
    };
    _.add(e);
    return () => {
      _.delete(e);
    };
  }, [G, U]);
  let [codes, setCodes] = React.useState(() => S(U)?.codes || null),
    [entryName, setEntryName] = React.useState(() => S(U)?.entryName || null),
    [loading, setLoading] = React.useState(false),
    [es, ea] = React.useState(false),
    [error, setError] = React.useState(null),
    [finishing, setFinishing] = React.useState(false),
    divRef = React.useRef(null),
    eo = React.useRef(false),
    sectionRef = React.useRef(null),
    divRef2 = React.useRef(null),
    ex = React.useRef(null),
    em = (e) => {
      ex.current = sectionRef.current?.getBoundingClientRect().top ?? null;
      W(e);
    },
    [eh, ef] = React.useState(MfaVerificationForm),
    [ep, eb] = React.useState(null),
    [eg, ej] = React.useState(false),
    [ev, ey] = React.useState(null),
    [ew, ek] = React.useState(false),
    [eN, eC] = React.useState(false),
    [canUsePasskeysHere, setCanUsePasskeysHere] = React.useState(false),
    e_ = async () => {
      eb(null);
      let { ok: e, json } = await handlePathBody({
        path: "",
        method: "GET",
      });
      ej(true);
      if (e) {
        if (q.current) {
          ef(json);
          setMfaVerificationState(json);
          window.dispatchEvent(
            new CustomEvent(MFA_STATUS_CHANGED_EVENT, {
              detail: json,
            }),
          );
        }
      } else
        eb(
          getMfaErrorMessage({
            json,
          }),
        );
    };
  MountEffectHook(() => {
    setCanUsePasskeysHere(isPasskeySupported());
    e_();
  });
  let eL = G === U,
    eA = "codes" === z && eL,
    eE = eA || loading || es || ew || finishing;
  React.useEffect(() => {
    onBusyChange?.(eE);
  }, [eE, onBusyChange]);
  React.useEffect(() => () => onBusyChange?.(false), [onBusyChange]);
  let eR = !!eh;
  React.useLayoutEffect(() => {
    let e = ex.current;
    ex.current = null;
    if (null === e || !sectionRef.current) return;
    let t = divRef2.current,
      s = H(sectionRef.current);
    t && (t.style.height = "0px");
    let a = sectionRef.current.getBoundingClientRect().top - e;
    if (1 > Math.abs(a)) return;
    let l = s.scrollTop + a,
      i = s.scrollHeight - s.clientHeight;
    t && l > i && (t.style.height = `${Math.ceil(l - i)}px`);
    s.scrollTop = l;
  }, [z]);
  React.useEffect(() => {
    if (!eR) return;
    if (!eo.current) {
      eo.current = true;
      return;
    }
    let e = divRef.current?.querySelector("[data-step-heading]");
    e?.focus({
      preventScroll: true,
    });
    let t = divRef.current?.getBoundingClientRect();
    if (!t) return;
    let s = H(divRef.current),
      a = s === document.scrollingElement,
      l = a ? 0 : s.getBoundingClientRect().top,
      i = a ? window.innerHeight : s.getBoundingClientRect().bottom,
      r = Math.min(t.bottom + 16 - i, t.top - l - 16);
    r > 0 &&
      s.scrollBy({
        top: r,
        behavior: "smooth",
      });
  }, [z, eR]);
  let eT = (e) => {
      setError(null);
      em(e);
    },
    eI = async ({ confirmRotation, ...t }) => {
      if (!Q) return;
      setLoading(true);
      setError(null);
      let s = B();
      E(G);
      let { ok: a, json } = await handlePathBody({
        path: "/recovery-codes",
        body: {
          ...t,
          confirmRotation,
        },
      });
      R(G);
      setLoading(false);
      if (!a) {
        setError(
          getMfaErrorMessage({
            json,
            method: t.method,
          }),
        );
        t.method || (await e_());
        return;
      }
      if (
        K({
          requestID: s,
          codes: json.recoveryCodes,
          entryName,
        })
      ) {
        setCodes(json.recoveryCodes);
        em("codes");
      }
    },
    eP = async (e) => {
      setLoading(true);
      setError(null);
      let { ok: t, json } = await handlePathBody({
        path: "/disable",
        body: e,
      });
      setLoading(false);
      if (t) {
        toast.success(
          I({
            id: "2uXa5J",
          }),
        );
        await e_();
        eT("overview");
      } else
        setError(
          getMfaErrorMessage({
            json,
            method: e.method,
          }),
        );
    },
    eB = ({ nextView, passkey }) => {
      ey(passkey || null);
      eC(!eh?.canChangePasskeysWithoutCode);
      eT(nextView);
    },
    eH = async ({ message }) => {
      toast.success(message);
      setLoading(true);
      await e_();
      setLoading(false);
      eT("overview");
      ey(null);
    },
    eM = async ({ json }) =>
      json?.error === "passkey_not_found" &&
      (toast.error(
        getMfaErrorMessage({
          json,
        }),
      ),
      setLoading(true),
      await e_(),
      setLoading(false),
      eT("overview"),
      ey(null),
      true),
    eD = async ({ name }) => {
      setLoading(true);
      setError(null);
      let { ok: t, json } = await handlePathBody({
        path: "/passkeys/rename",
        body: {
          passkeyID: ev.id,
          name,
        },
      });
      setLoading(false);
      if (!t) {
        if (
          await eM({
            json,
          })
        )
          return;
        setError(
          getMfaErrorMessage({
            json,
          }),
        );
        return;
      }
      await eH({
        message: I({
          id: "E14hKK",
        }),
      });
    },
    eU = async (e) => {
      setLoading(true);
      setError(null);
      let { ok: t, json } = await handlePathBody({
        path: "/passkeys/remove",
        body: {
          passkeyID: ev.id,
          ...e,
        },
      });
      (setLoading(false), t)
        ? await eH({
            message: I({
              id: "fdadZs",
            }),
          })
        : (await eM({
            json,
          })) ||
          (json?.error === "code_required"
            ? eC(true)
            : setError(
                getMfaErrorMessage({
                  json,
                  method: e?.method,
                }),
              ));
    },
    ez = async (e) => {
      setLoading(true);
      setError(null);
      let { ok: t, json } = await handlePathBody({
        path: "/totp/remove",
        body: e || {},
      });
      (setLoading(false), t)
        ? await eH({
            message: I({
              id: "OBswWE",
            }),
          })
        : json?.error === "code_required"
          ? eC(true)
          : setError(
              getMfaErrorMessage({
                json,
                method: e?.method,
              }),
            );
    },
    eW = ({ codes: e, name }) => {
      R(G);
      ea(false);
      if (
        K({
          requestID: F.current,
          codes: e,
          entryName: name,
        })
      ) {
        setEntryName(name);
        setCodes(e);
        em("codes");
      }
    },
    eG = (e) => {
      if (e) {
        F.current = B();
        E(G);
      } else R(G);
      ea(e);
    },
    eq = async () => {
      setFinishing(true);
      await e_();
      setFinishing(false);
      O?.userID === G && (O = null);
      setCodes(null);
      eT("overview");
    },
    eF = !!eh?.enabled,
    eK = !!eh?.totp,
    eZ = eh?.passkeys?.items || [],
    eV = eZ.length > 0,
    eQ = eF && eV && !eK,
    e$ = canUsePasskeysHere && MfaVerificationForm__(eh).length > 0,
    eJ = canUsePasskeysHere && !!eh?.passkeys?.canAddHere,
    eY = eh?.passkeys?.domainHere,
    eX = getPasskeyDomains(eh).join(
      I({
        id: "qEue6Q",
      }),
    ),
    e0 = !eh?.recentlyVerified,
    e1 = C.includes(eh?.requirement?.state),
    e2 = eh?.recoveryCodes?.remaining ?? 0,
    e5 = eh?.recoveryCodes?.total ?? 10,
    e4 = !!eh?.recoveryCodes,
    e3 = e2 > 0 && e2 <= LOW_RECOVERY_CODES_THRESHOLD,
    e6 = eh?.totp?.createdAt
      ? i18n.date(new Date(eh.totp.createdAt), {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : null,
    e7 = !!(eh?.available || eh?.enabled),
    e9 = !!eh && !ep && e7,
    e8 = eA || e9 ? z : "overview";
  return ((eh || eg) && (!eh || e7)) || showLoadingPlaceholder || eA
    ? renderAccountSecuritySection({
        sectionRef,
        divRef,
        e8,
        Z,
        ep,
        e_,
        eh,
        e7,
        EnabledView,
        eF,
        eK,
        e6,
        eQ,
        eV,
        I,
        eC,
        e0,
        eT,
        eZ,
        canUsePasskeysHere,
        eB,
        e4,
        e2,
        e3,
        e5,
        Q,
        eJ,
        e1,
        eY,
        e$,
        eG,
        eW,
        R,
        G,
        ea,
        eH,
        ek,
        F,
        B,
        ev,
        loading,
        error,
        eD,
        eN,
        eU,
        ez,
        eA,
        codes,
        eL,
        entryName,
        finishing,
        eq,
        eI,
        eP,
        eX,
        z,
        divRef2,
      })
    : null;
}
function AccountSecuritySection({
  showSecurity,
  focusSection = "profile",
  initialSecurityView = "overview",
  onBusyChange,
}) {
  let divRef = React.useRef(null),
    { user } = useHostedUser(),
    d = user?.id || "unknown-member",
    o = showSecurity && "security" === focusSection;
  React.useEffect(() => {
    if (!o) return;
    let e = setTimeout(() => {
      let e = divRef.current?.querySelector(
        '[data-element-id="account-security-section"]',
      );
      e?.scrollIntoView({
        block: "start",
      });
      e?.querySelector("#account-security-title")?.focus({
        preventScroll: true,
      });
    }, 50);
    return () => clearTimeout(e);
  }, [o]);
  return (
    <div
      ref={divRef}
      data-element-id="account-settings"
      className="flex flex-col gap-6"
    >
      <AccountProfileSection key={`profile-${d}`} />
      {showSecurity ? (
        <AccountSecurity
          initialView={initialSecurityView}
          showLoadingPlaceholder={o}
          onBusyChange={onBusyChange}
          key={`security-${d}`}
        />
      ) : null}
    </div>
  );
}
export {
  isMfaRequirementBannerState,
  getMfaBannerDismissedKey,
  formatMfaRequirementDate,
};
export { AccountSecuritySection };
