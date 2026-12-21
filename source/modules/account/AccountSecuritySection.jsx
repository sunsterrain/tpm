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
import { Stack } from "../components/ui/Stack.jsx";
let text =
  "ring-1 ring-inset inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium";
function EnabledView({ enabled }) {
  return enabled ? (
    <span
      className={joinClassNames(
        text,
        "bg-green-50 text-green-700 ring-green-200 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-400/30",
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
      <Trans id="Z5HWHd" />
    </span>
  ) : (
    <span
      className={joinClassNames(
        text,
        "bg-slate-900/5 text-slate-600 ring-slate-200 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10",
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
      <Trans id="az8lvo" />
    </span>
  );
}
let items = ["setup_required", "verify_required"];
let items2 = ["met", "verify_required"];
function formatMfaRequirementDate({ i18n, requiredFrom }) {
  if (!requiredFrom) return null;
  let date = new Date(requiredFrom);
  if (!Number.isFinite(date.getTime())) return null;
  let matches = date.getFullYear() === new Date().getFullYear();
  return i18n.date(date, {
    month: "short",
    day: "numeric",
    ...(matches
      ? {}
      : {
          year: "numeric",
        }),
  });
}
function getMfaBannerDismissedKey({ orgID, userID, requiredFrom }) {
  return `TM_ORG_MFA_BANNER_DISMISSED:${orgID || ""}:${userID || ""}:${requiredFrom || ""}`;
}
function isMfaRequirementBannerState(value) {
  return items.includes(value?.state);
}
let value2 = null;
let callback = (value) =>
  value2
    ? value && value2.userID === value
      ? value2
      : (value && (value2 = null), null)
    : null;
let _ = new Set();
let set = new Set();
let value3 = null;
let callback2 = (value) => {
  value3 = value;
  set.forEach((item) => item(value3));
};
let callback3 = (value) => {
  if (value3 === value) {
    value3 = null;
    set.forEach((item) => item(value3));
  }
};
let value4 = null;
let number = 0;
let number2 = 0;
let callback4 = () => (number += 1);
let callback5 = (value) => {
  let parentElement = value?.parentElement;
  for (; parentElement; ) {
    let { overflowY } = window.getComputedStyle(parentElement);
    if (
      ("auto" === overflowY || "scroll" === overflowY) &&
      parentElement.scrollHeight > parentElement.clientHeight
    )
      return parentElement;
    parentElement = parentElement.parentElement;
  }
  return document.scrollingElement;
};
function AccountSecurity({
  initialView = "overview",
  showLoadingPlaceholder = false,
  onBusyChange,
}) {
  let { i18n, _: _10 } = useLingui(),
    { user } = useHostedUser(),
    value = user?.id || null,
    [state, setState] = React.useState(() =>
      callback(value)
        ? "codes"
        : "newCodes" === initialView
          ? "newCodes"
          : "overview",
    ),
    [value5] = React.useState(value),
    ref = React.useRef(true);
  React.useEffect(() => {
    ref.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  React.useEffect(() => {
    value && (value4 = value);
  }, [value]);
  let ref2 = React.useRef(0),
    callback6 = ({ requestID, codes: codes2, entryName: entryName2 }) =>
      (({
        userID,
        requestID: requestID2,
        codes: codes3,
        entryName: entryName3,
      }) => {
        let matches = requestID2 <= number2;
        return (
          !!userID &&
          userID === value4 &&
          !matches &&
          ((number2 = requestID2),
          (value2 = {
            userID,
            codes: codes3,
            entryName: entryName3,
          }),
          _.forEach((item) => item(value2)),
          true)
        );
      })({
        userID: value5,
        requestID,
        codes: codes2,
        entryName: entryName2,
      }),
    [state2, setState2] = React.useState(() => !!value && value3 === value),
    isMissing = !!value5 && value5 === value && !state2;
  React.useEffect(() => {
    let callback7 = (value6) => setState2(!!value && value6 === value);
    set.add(callback7);
    callback7(value3);
    return () => {
      set.delete(callback7);
    };
  }, [value]);
  React.useEffect(() => {
    let helper = (value6) => {
      if (value6.userID === value5 && value6.userID === value) {
        setCodes(value6.codes);
        setEntryName(value6.entryName);
        setFlag(false);
        callback8("codes");
      }
    };
    _.add(helper);
    return () => {
      _.delete(helper);
    };
  }, [value5, value]);
  let [codes, setCodes] = React.useState(() => callback(value)?.codes || null),
    [entryName, setEntryName] = React.useState(
      () => callback(value)?.entryName || null,
    ),
    [loading, setLoading] = React.useState(false),
    [flag, setFlag] = React.useState(false),
    [error, setError] = React.useState(null),
    [finishing, setFinishing] = React.useState(false),
    divRef = React.useRef(null),
    ref3 = React.useRef(false),
    sectionRef = React.useRef(null),
    divRef2 = React.useRef(null),
    ref4 = React.useRef(null),
    callback8 = (state3) => {
      ref4.current = sectionRef.current?.getBoundingClientRect().top ?? null;
      setState(state3);
    },
    [state4, setState4] = React.useState(MfaVerificationForm),
    [state5, setState5] = React.useState(null),
    [flag2, setFlag2] = React.useState(false),
    [state6, setState6] = React.useState(null),
    [flag3, setFlag3] = React.useState(false),
    [flag4, setFlag4] = React.useState(false),
    [canUsePasskeysHere, setCanUsePasskeysHere] = React.useState(false),
    callback9 = async () => {
      setState5(null);
      let { ok: ok, json } = await handlePathBody({
        path: "",
        method: "GET",
      });
      setFlag2(true);
      if (ok) {
        if (ref.current) {
          setState4(json);
          setMfaVerificationState(json);
          window.dispatchEvent(
            new CustomEvent(MFA_STATUS_CHANGED_EVENT, {
              detail: json,
            }),
          );
        }
      } else
        setState5(
          getMfaErrorMessage({
            json,
          }),
        );
    };
  MountEffectHook(() => {
    setCanUsePasskeysHere(isPasskeySupported());
    callback9();
  });
  let matches2 = value5 === value,
    matches3 = "codes" === state && matches2,
    value7 = matches3 || loading || flag || flag3 || finishing;
  React.useEffect(() => {
    onBusyChange?.(value7);
  }, [value7, onBusyChange]);
  React.useEffect(() => () => onBusyChange?.(false), [onBusyChange]);
  let isMissing2 = !!state4;
  React.useLayoutEffect(() => {
    let current = ref4.current;
    ref4.current = null;
    if (null === current || !sectionRef.current) return;
    let current2 = divRef2.current,
      element = callback5(sectionRef.current);
    current2 && (current2.style.height = "0px");
    let number3 = sectionRef.current.getBoundingClientRect().top - current;
    if (1 > Math.abs(number3)) return;
    let amount = element.scrollTop + number3,
      amount2 = element.scrollHeight - element.clientHeight;
    current2 &&
      amount > amount2 &&
      (current2.style.height = `${Math.ceil(amount - amount2)}px`);
    element.scrollTop = amount;
  }, [state]);
  React.useEffect(() => {
    if (!isMissing2) return;
    if (!ref3.current) {
      ref3.current = true;
      return;
    }
    let element = divRef.current?.querySelector("[data-step-heading]");
    element?.focus({
      preventScroll: true,
    });
    let rect = divRef.current?.getBoundingClientRect();
    if (!rect) return;
    let callback5Result = callback5(divRef.current),
      matches = callback5Result === document.scrollingElement,
      number3 = matches ? 0 : callback5Result.getBoundingClientRect().top,
      innerHeight = matches
        ? window.innerHeight
        : callback5Result.getBoundingClientRect().bottom,
      value6 = Math.min(
        rect.bottom + 16 - innerHeight,
        rect.top - number3 - 16,
      );
    value6 > 0 &&
      callback5Result.scrollBy({
        top: value6,
        behavior: "smooth",
      });
  }, [state, isMissing2]);
  let callback10 = (state3) => {
      setError(null);
      callback8(state3);
    },
    helper2 = async ({ confirmRotation, ...rest }) => {
      if (!isMissing) return;
      setLoading(true);
      setError(null);
      let callback4Result = callback4();
      callback2(value5);
      let { ok: ok, json } = await handlePathBody({
        path: "/recovery-codes",
        body: {
          ...rest,
          confirmRotation,
        },
      });
      callback3(value5);
      setLoading(false);
      if (!ok) {
        setError(
          getMfaErrorMessage({
            json,
            method: rest.method,
          }),
        );
        rest.method || (await callback9());
        return;
      }
      if (
        callback6({
          requestID: callback4Result,
          codes: json.recoveryCodes,
          entryName,
        })
      ) {
        setCodes(json.recoveryCodes);
        callback8("codes");
      }
    },
    helper3 = async (value6) => {
      setLoading(true);
      setError(null);
      let { ok: ok, json } = await handlePathBody({
        path: "/disable",
        body: value6,
      });
      setLoading(false);
      if (ok) {
        toast.success(
          _10({
            id: "2uXa5J",
          }),
        );
        await callback9();
        callback10("overview");
      } else
        setError(
          getMfaErrorMessage({
            json,
            method: value6.method,
          }),
        );
    },
    helper4 = ({ nextView, passkey }) => {
      setState6(passkey || null);
      setFlag4(!state4?.canChangePasskeysWithoutCode);
      callback10(nextView);
    },
    callback11 = async ({ message }) => {
      toast.success(message);
      setLoading(true);
      await callback9();
      setLoading(false);
      callback10("overview");
      setState6(null);
    },
    callback12 = async ({ json }) =>
      json?.error === "passkey_not_found" &&
      (toast.error(
        getMfaErrorMessage({
          json,
        }),
      ),
      setLoading(true),
      await callback9(),
      setLoading(false),
      callback10("overview"),
      setState6(null),
      true),
    helper5 = async ({ name }) => {
      setLoading(true);
      setError(null);
      let { ok: ok, json } = await handlePathBody({
        path: "/passkeys/rename",
        body: {
          passkeyID: state6.id,
          name,
        },
      });
      setLoading(false);
      if (!ok) {
        if (
          await callback12({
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
      await callback11({
        message: _10({
          id: "E14hKK",
        }),
      });
    },
    helper6 = async (value6) => {
      setLoading(true);
      setError(null);
      let { ok: ok, json } = await handlePathBody({
        path: "/passkeys/remove",
        body: {
          passkeyID: state6.id,
          ...value6,
        },
      });
      (setLoading(false), ok)
        ? await callback11({
            message: _10({
              id: "fdadZs",
            }),
          })
        : (await callback12({
            json,
          })) ||
          (json?.error === "code_required"
            ? setFlag4(true)
            : setError(
                getMfaErrorMessage({
                  json,
                  method: value6?.method,
                }),
              ));
    },
    helper7 = async (value6) => {
      setLoading(true);
      setError(null);
      let { ok: ok, json } = await handlePathBody({
        path: "/totp/remove",
        body: value6 || {},
      });
      (setLoading(false), ok)
        ? await callback11({
            message: _10({
              id: "OBswWE",
            }),
          })
        : json?.error === "code_required"
          ? setFlag4(true)
          : setError(
              getMfaErrorMessage({
                json,
                method: value6?.method,
              }),
            );
    },
    helper8 = ({ codes: codes2, name }) => {
      callback3(value5);
      setFlag(false);
      if (
        callback6({
          requestID: ref2.current,
          codes: codes2,
          entryName: name,
        })
      ) {
        setEntryName(name);
        setCodes(codes2);
        callback8("codes");
      }
    },
    helper9 = (flag5) => {
      if (flag5) {
        ref2.current = callback4();
        callback2(value5);
      } else callback3(value5);
      setFlag(flag5);
    },
    helper10 = async () => {
      setFinishing(true);
      await callback9();
      setFinishing(false);
      value2?.userID === value5 && (value2 = null);
      setCodes(null);
      callback10("overview");
    },
    isMissing3 = !!state4?.enabled,
    isMissing4 = !!state4?.totp,
    items3 = state4?.passkeys?.items || [],
    matches4 = items3.length > 0,
    isMissing5 = isMissing3 && matches4 && !isMissing4,
    matches5 = canUsePasskeysHere && MfaVerificationForm__(state4).length > 0,
    isMissing6 = canUsePasskeysHere && !!state4?.passkeys?.canAddHere,
    domainHere = state4?.passkeys?.domainHere,
    joined = getPasskeyDomains(state4).join(
      _10({
        id: "qEue6Q",
      }),
    ),
    isMissing7 = !state4?.recentlyVerified,
    value8 = items2.includes(state4?.requirement?.state),
    remaining = state4?.recoveryCodes?.remaining ?? 0,
    total = state4?.recoveryCodes?.total ?? 10,
    isMissing8 = !!state4?.recoveryCodes,
    matches6 = remaining > 0 && remaining <= LOW_RECOVERY_CODES_THRESHOLD,
    value9 = state4?.totp?.createdAt
      ? i18n.date(new Date(state4.totp.createdAt), {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : null,
    isMissing9 = !!(state4?.available || state4?.enabled),
    isMissing10 = !!state4 && !state5 && isMissing9,
    text2 = matches3 || isMissing10 ? state : "overview";
  return ((state4 || flag2) && (!state4 || isMissing9)) ||
    showLoadingPlaceholder ||
    matches3
    ? renderAccountSecuritySection({
        sectionRef,
        divRef,
        e8: text2,
        Z: state2,
        ep: state5,
        e_: callback9,
        eh: state4,
        e7: isMissing9,
        EnabledView,
        eF: isMissing3,
        eK: isMissing4,
        e6: value9,
        eQ: isMissing5,
        eV: matches4,
        I: _10,
        eC: setFlag4,
        e0: isMissing7,
        eT: callback10,
        eZ: items3,
        canUsePasskeysHere,
        eB: helper4,
        e4: isMissing8,
        e2: remaining,
        e3: matches6,
        e5: total,
        Q: isMissing,
        eJ: isMissing6,
        e1: value8,
        eY: domainHere,
        e$: matches5,
        eG: helper9,
        eW: helper8,
        R: callback3,
        G: value5,
        ea: setFlag,
        eH: callback11,
        ek: setFlag3,
        F: ref2,
        B: callback4,
        ev: state6,
        loading,
        error,
        eD: helper5,
        eN: flag4,
        eU: helper6,
        ez: helper7,
        eA: matches3,
        codes,
        eL: matches2,
        entryName,
        finishing,
        eq: helper10,
        eI: helper2,
        eP: helper3,
        eX: joined,
        z: state,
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
    id = user?.id || "unknown-member",
    showLoadingPlaceholder = showSecurity && "security" === focusSection;
  React.useEffect(() => {
    if (!showLoadingPlaceholder) return;
    let setTimeoutResult = setTimeout(() => {
      let element = divRef.current?.querySelector(
        '[data-element-id="account-security-section"]',
      );
      element?.scrollIntoView({
        block: "start",
      });
      element?.querySelector("#account-security-title")?.focus({
        preventScroll: true,
      });
    }, 50);
    return () => clearTimeout(setTimeoutResult);
  }, [showLoadingPlaceholder]);
  return (
    <Stack
      ref={divRef}
      data-element-id="account-settings"
      layout="column"
      className="gap-6"
    >
      <AccountProfileSection key={`profile-${id}`} />
      {showSecurity ? (
        <AccountSecurity
          initialView={initialSecurityView}
          showLoadingPlaceholder={showLoadingPlaceholder}
          onBusyChange={onBusyChange}
          key={`security-${id}`}
        />
      ) : null}
    </Stack>
  );
}
export {
  isMfaRequirementBannerState,
  getMfaBannerDismissedKey,
  formatMfaRequirementDate,
};
export { AccountSecuritySection };
