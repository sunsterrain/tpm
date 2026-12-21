import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { renderAccountSecuritySection } from "./AccountSecuritySectionViews/AccountSecuritySection.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { AccountProfileSectionApi as AccountProfileSectionApiImport } from "./AccountProfileSection.jsx";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { MfaProofFormApi as MfaProofFormApiImport } from "./MfaProofForm.jsx";
import { MfaMethodChooserApi as MfaMethodChooserApiImport } from "./MfaMethodChooser.jsx";
import { PasskeyManagementApi as PasskeyManagementApiImport } from "./PasskeyManagement.jsx";
import { MfaProofFormSection1 as MfaProofFormSection1Import } from "./MfaProofForm.jsx";
import { MfaProofFormSection2 as MfaProofFormSection2Import } from "./MfaProofForm.jsx";
import { MfaRecoveryCodesPanelApi as MfaRecoveryCodesPanelApiImport } from "./MfaRecoveryCodesPanel.jsx";
import { MfaRecoveryCodesPanelSection1 as MfaRecoveryCodesPanelSection1Import } from "./MfaRecoveryCodesPanel.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { DialogSectionHeadingApi as DialogSectionHeadingApiImport } from "../ui/DialogSectionHeading.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { WarningTriangleIconApi as WarningTriangleIconApiImport } from "../icons/WarningTriangleIcon.jsx";
import { AccountFormStylesApi as AccountFormStylesApiImport } from "../ui/AccountFormStyles.jsx";
import { MountEffectHookApi as MountEffectHookApiImport } from "../ui/MountEffectHook.jsx";
import { HostedUserProviderApi as HostedUserProviderApiImport } from "./HostedUserProvider.jsx";
import { MfaVerificationFormSection1 as MfaVerificationFormSection1Import } from "./MfaVerificationForm.jsx";
let AccountSecuritySectionSection1;
let AccountSecuritySectionApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var AccountProfileSectionApi = AccountProfileSectionApiImport;
var LinguiReact = LinguiReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var MfaProofFormApi = MfaProofFormApiImport;
var MfaMethodChooserApi = MfaMethodChooserApiImport;
var PasskeyManagementApi = PasskeyManagementApiImport;
var MfaProofFormSection1 = MfaProofFormSection1Import;
var MfaProofFormSection2 = MfaProofFormSection2Import;
var MfaRecoveryCodesPanelApi = MfaRecoveryCodesPanelApiImport;
var MfaRecoveryCodesPanelSection1 = MfaRecoveryCodesPanelSection1Import;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let m = "ring-1 ring-inset inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium";
function EnabledView({
  enabled
}) {
  return enabled ? <span className={(0, ChatUtilitiesApi.joinClassNames)(m, "bg-green-50 text-green-700 ring-green-200 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-400/30")}>
      {[<span className={"w-1.5 h-1.5 rounded-full bg-green-600"} />, <LinguiReact.O id={"Z5HWHd"} />]}
    </span> : <span className={(0, ChatUtilitiesApi.joinClassNames)(m, "bg-slate-900/5 text-slate-600 ring-slate-200 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10")}>
      {[<span className={"w-1.5 h-1.5 rounded-full bg-slate-400"} />, <LinguiReact.O id={"az8lvo"} />]}
    </span>;
}
var DialogSectionHeadingApi = DialogSectionHeadingApiImport;
var React = ReactImport;
var ReactHotToast = ReactHotToastImport;
var ThemedButtonApi = ThemedButtonApiImport;
var WarningTriangleIconApi = WarningTriangleIconApiImport;
var AccountFormStylesApi = AccountFormStylesApiImport;
var MountEffectHookApi = MountEffectHookApiImport;
var HostedUserProviderApi = HostedUserProviderApiImport;
var MfaVerificationFormSection1 = MfaVerificationFormSection1Import;
let N = ["setup_required", "verify_required"];
let C = ["met", "verify_required"];
AccountSecuritySectionSection1 = {
  o: C,
  C: function ({
    i18n,
    requiredFrom
  }) {
    if (!requiredFrom) return null;
    let date = new Date(requiredFrom);
    if (!Number.isFinite(date.getTime())) return null;
    let a = date.getFullYear() === new Date().getFullYear();
    return i18n.date(date, {
      month: "short",
      day: "numeric",
      ...(a ? {} : {
        year: "numeric"
      })
    });
  },
  H: function ({
    orgID,
    userID,
    requiredFrom
  }) {
    return `TM_ORG_MFA_BANNER_DISMISSED:${orgID || ""}:${userID || ""}:${requiredFrom || ""}`;
  },
  N: function (e) {
    return N.includes(e?.state);
  }
};
let O = null;
let S = e => O ? e && O.userID === e ? O : (e && (O = null), null) : null;
let _ = new Set();
let L = new Set();
let A = null;
let E = e => {
  A = e, L.forEach(e => e(A));
};
let R = e => {
  A === e && (A = null, L.forEach(e => e(A)));
};
let T = null;
let I = 0;
let P = 0;
let B = () => I += 1;
let H = e => {
  let t = e?.parentElement;
  for (; t;) {
    let {
      overflowY
    } = window.getComputedStyle(t);
    if (("auto" === overflowY || "scroll" === overflowY) && t.scrollHeight > t.clientHeight) return t;
    t = t.parentElement;
  }
  return document.scrollingElement;
};
function AccountSecurity({
  initialView = "overview",
  showLoadingPlaceholder = false,
  onBusyChange
}) {
  let {
      i18n,
      _: I
    } = (0, LinguiReact.z)(),
    {
      user
    } = (0, HostedUserProviderApi.y)(),
    U = user?.id || null,
    [z, W] = (0, React.useState)(() => S(U) ? "codes" : "newCodes" === initialView ? "newCodes" : "overview"),
    [G] = (0, React.useState)(U),
    q = (0, React.useRef)(true);
  (0, React.useEffect)(() => (q.current = true, () => {
    q.current = false;
  }), []), (0, React.useEffect)(() => {
    U && (T = U);
  }, [U]);
  let F = (0, React.useRef)(0),
    K = ({
      requestID,
      codes: t,
      entryName: s
    }) => (({
      userID,
      requestID: t,
      codes: s,
      entryName: a
    }) => {
      let l = t <= P;
      return !!userID && userID === T && !l && (P = t, O = {
        userID,
        codes: s,
        entryName: a
      }, _.forEach(e => e(O)), true);
    })({
      userID: G,
      requestID,
      codes: t,
      entryName: s
    }),
    [Z, V] = (0, React.useState)(() => !!U && A === U),
    Q = !!G && G === U && !Z;
  (0, React.useEffect)(() => {
    let e = e => V(!!U && e === U);
    return L.add(e), e(A), () => {
      L.delete(e);
    };
  }, [U]), (0, React.useEffect)(() => {
    let e = e => {
      e.userID === G && e.userID === U && (setCodes(e.codes), setEntryName(e.entryName), ea(false), em("codes"));
    };
    return _.add(e), () => {
      _.delete(e);
    };
  }, [G, U]);
  let [codes, setCodes] = (0, React.useState)(() => S(U)?.codes || null),
    [entryName, setEntryName] = (0, React.useState)(() => S(U)?.entryName || null),
    [loading, setLoading] = (0, React.useState)(false),
    [es, ea] = (0, React.useState)(false),
    [error, setError] = (0, React.useState)(null),
    [finishing, setFinishing] = (0, React.useState)(false),
    divRef = (0, React.useRef)(null),
    eo = (0, React.useRef)(false),
    sectionRef = (0, React.useRef)(null),
    divRef2 = (0, React.useRef)(null),
    ex = (0, React.useRef)(null),
    em = e => {
      ex.current = sectionRef.current?.getBoundingClientRect().top ?? null, W(e);
    },
    [eh, ef] = (0, React.useState)(MfaVerificationFormSection1.f),
    [ep, eb] = (0, React.useState)(null),
    [eg, ej] = (0, React.useState)(false),
    [ev, ey] = (0, React.useState)(null),
    [ew, ek] = (0, React.useState)(false),
    [eN, eC] = (0, React.useState)(false),
    [canUsePasskeysHere, setCanUsePasskeysHere] = (0, React.useState)(false),
    e_ = async () => {
      eb(null);
      let {
        ok: e,
        json
      } = await (0, MfaVerificationFormSection1.K)({
        path: "",
        method: "GET"
      });
      (ej(true), e) ? q.current && (ef(json), (0, MfaVerificationFormSection1.b)(json), window.dispatchEvent(new CustomEvent(MfaVerificationFormSection1.I, {
        detail: json
      }))) : eb((0, MfaVerificationFormSection1.G)({
        json
      }));
    };
  (0, MountEffectHook)(() => {
    setCanUsePasskeysHere((0, MfaVerificationFormSection1.h)()), e_();
  });
  let eL = G === U,
    eA = "codes" === z && eL,
    eE = eA || loading || es || ew || finishing;
  (0, React.useEffect)(() => {
    onBusyChange?.(eE);
  }, [eE, onBusyChange]), (0, React.useEffect)(() => () => onBusyChange?.(false), [onBusyChange]);
  let eR = !!eh;
  (0, React.useLayoutEffect)(() => {
    let e = ex.current;
    if (ex.current = null, null === e || !sectionRef.current) return;
    let t = divRef2.current,
      s = H(sectionRef.current);
    t && (t.style.height = "0px");
    let a = sectionRef.current.getBoundingClientRect().top - e;
    if (1 > Math.abs(a)) return;
    let l = s.scrollTop + a,
      i = s.scrollHeight - s.clientHeight;
    t && l > i && (t.style.height = `${Math.ceil(l - i)}px`), s.scrollTop = l;
  }, [z]), (0, React.useEffect)(() => {
    if (!eR) return;
    if (!eo.current) {
      eo.current = true;
      return;
    }
    let e = divRef.current?.querySelector("[data-step-heading]");
    e?.focus({
      preventScroll: true
    });
    let t = divRef.current?.getBoundingClientRect();
    if (!t) return;
    let s = H(divRef.current),
      a = s === document.scrollingElement,
      l = a ? 0 : s.getBoundingClientRect().top,
      i = a ? window.innerHeight : s.getBoundingClientRect().bottom,
      r = Math.min(t.bottom + 16 - i, t.top - l - 16);
    r > 0 && s.scrollBy({
      top: r,
      behavior: "smooth"
    });
  }, [z, eR]);
  let eT = e => {
      setError(null), em(e);
    },
    eI = async ({
      confirmRotation,
      ...t
    }) => {
      if (!Q) return;
      setLoading(true), setError(null);
      let s = B();
      E(G);
      let {
        ok: a,
        json
      } = await (0, MfaVerificationFormSection1.K)({
        path: "/recovery-codes",
        body: {
          ...t,
          confirmRotation
        }
      });
      if (R(G), setLoading(false), !a) {
        setError((0, MfaVerificationFormSection1.G)({
          json,
          method: t.method
        })), t.method || (await e_());
        return;
      }
      K({
        requestID: s,
        codes: json.recoveryCodes,
        entryName
      }) && (setCodes(json.recoveryCodes), em("codes"));
    },
    eP = async e => {
      setLoading(true), setError(null);
      let {
        ok: t,
        json
      } = await (0, MfaVerificationFormSection1.K)({
        path: "/disable",
        body: e
      });
      (setLoading(false), t) ? (ReactHotToast.U.success(I({
        id: "2uXa5J"
      })), await e_(), eT("overview")) : setError((0, MfaVerificationFormSection1.G)({
        json,
        method: e.method
      }));
    },
    eB = ({
      nextView,
      passkey
    }) => {
      ey(passkey || null), eC(!eh?.canChangePasskeysWithoutCode), eT(nextView);
    },
    eH = async ({
      message
    }) => {
      ReactHotToast.U.success(message), setLoading(true), await e_(), setLoading(false), eT("overview"), ey(null);
    },
    eM = async ({
      json
    }) => json?.error === "passkey_not_found" && (ReactHotToast.U.error((0, MfaVerificationFormSection1.G)({
      json
    })), setLoading(true), await e_(), setLoading(false), eT("overview"), ey(null), true),
    eD = async ({
      name
    }) => {
      setLoading(true), setError(null);
      let {
        ok: t,
        json
      } = await (0, MfaVerificationFormSection1.K)({
        path: "/passkeys/rename",
        body: {
          passkeyID: ev.id,
          name
        }
      });
      if (setLoading(false), !t) {
        if (await eM({
          json
        })) return;
        setError((0, MfaVerificationFormSection1.G)({
          json
        }));
        return;
      }
      await eH({
        message: I({
          id: "E14hKK"
        })
      });
    },
    eU = async e => {
      setLoading(true), setError(null);
      let {
        ok: t,
        json
      } = await (0, MfaVerificationFormSection1.K)({
        path: "/passkeys/remove",
        body: {
          passkeyID: ev.id,
          ...e
        }
      });
      (setLoading(false), t) ? await eH({
        message: I({
          id: "fdadZs"
        })
      }) : (await eM({
        json
      })) || (json?.error === "code_required" ? eC(true) : setError((0, MfaVerificationFormSection1.G)({
        json,
        method: e?.method
      })));
    },
    ez = async e => {
      setLoading(true), setError(null);
      let {
        ok: t,
        json
      } = await (0, MfaVerificationFormSection1.K)({
        path: "/totp/remove",
        body: e || {}
      });
      (setLoading(false), t) ? await eH({
        message: I({
          id: "OBswWE"
        })
      }) : json?.error === "code_required" ? eC(true) : setError((0, MfaVerificationFormSection1.G)({
        json,
        method: e?.method
      }));
    },
    eW = ({
      codes: e,
      name
    }) => {
      R(G), ea(false), K({
        requestID: F.current,
        codes: e,
        entryName: name
      }) && (setEntryName(name), setCodes(e), em("codes"));
    },
    eG = e => {
      e ? (F.current = B(), E(G)) : R(G), ea(e);
    },
    eq = async () => {
      setFinishing(true), await e_(), setFinishing(false), O?.userID === G && (O = null), setCodes(null), eT("overview");
    },
    eF = !!eh?.enabled,
    eK = !!eh?.totp,
    eZ = eh?.passkeys?.items || [],
    eV = eZ.length > 0,
    eQ = eF && eV && !eK,
    e$ = canUsePasskeysHere && (0, MfaVerificationFormSection1._)(eh).length > 0,
    eJ = canUsePasskeysHere && !!eh?.passkeys?.canAddHere,
    eY = eh?.passkeys?.domainHere,
    eX = (0, MfaVerificationFormSection1.i)(eh).join(I({
      id: "qEue6Q"
    })),
    e0 = !eh?.recentlyVerified,
    e1 = C.includes(eh?.requirement?.state),
    e2 = eh?.recoveryCodes?.remaining ?? 0,
    e5 = eh?.recoveryCodes?.total ?? 10,
    e4 = !!eh?.recoveryCodes,
    e3 = e2 > 0 && e2 <= MfaVerificationFormSection1.p,
    e6 = eh?.totp?.createdAt ? i18n.date(new Date(eh.totp.createdAt), {
      year: "numeric",
      month: "short",
      day: "numeric"
    }) : null,
    e7 = !!(eh?.available || eh?.enabled),
    e9 = !!eh && !ep && e7,
    e8 = eA || e9 ? z : "overview";
  return (eh || eg) && (!eh || e7) || showLoadingPlaceholder || eA ? renderAccountSecuritySection({
    sectionRef,
    ChatUtilitiesApi,
    AccountFormStylesApi,
    LinguiReact,
    divRef,
    e8,
    Z,
    LoadingSpinnerApi,
    ep,
    WarningTriangleIconApi,
    ThemedButtonApi,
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
    PasskeyManagementApi,
    eZ,
    canUsePasskeysHere,
    eB,
    e4,
    e2,
    e3,
    e5,
    MfaVerificationFormSection1,
    Q,
    eJ,
    e1,
    MfaMethodChooserApi,
    eY,
    MfaRecoveryCodesPanelSection1,
    e$,
    eG,
    eW,
    R,
    G,
    ea,
    eH,
    MfaProofFormApi,
    ek,
    F,
    B,
    ev,
    DialogSectionHeadingApi,
    MfaProofFormSection1,
    loading,
    error,
    eD,
    eN,
    MfaProofFormSection2,
    eU,
    ez,
    eA,
    codes,
    eL,
    MfaRecoveryCodesPanelApi,
    entryName,
    finishing,
    eq,
    eI,
    eP,
    eX,
    z,
    divRef2
  }) : null;
}
AccountSecuritySectionApi = {
  f: function ({
    showSecurity,
    focusSection = "profile",
    initialSecurityView = "overview",
    onBusyChange
  }) {
    let divRef = (0, React.useRef)(null),
      {
        user
      } = (0, HostedUserProviderApi.y)(),
      d = user?.id || "unknown-member",
      o = showSecurity && "security" === focusSection;
    return (0, React.useEffect)(() => {
      if (!o) return;
      let e = setTimeout(() => {
        let e = divRef.current?.querySelector('[data-element-id="account-security-section"]');
        e?.scrollIntoView({
          block: "start"
        }), e?.querySelector("#account-security-title")?.focus({
          preventScroll: true
        });
      }, 50);
      return () => clearTimeout(e);
    }, [o]), <div ref={divRef} data-element-id={"account-settings"} className={"flex flex-col gap-6"}>
          {[<AccountProfileSectionApi.f key={`profile-${d}`} />, showSecurity ? <AccountSecurity initialView={initialSecurityView} showLoadingPlaceholder={o} onBusyChange={onBusyChange} key={`security-${d}`} /> : null]}
        </div>;
  }
};
export { AccountSecuritySectionApi, AccountSecuritySectionSection1 };
