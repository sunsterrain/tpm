import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { AccountSecuritySectionView } from "./AccountSecuritySectionViews/AccountSecuritySection.jsx";
import { AccountProfileSection } from "./AccountProfileSection.jsx";
import { Trans, useLingui } from "@lingui/react";
import "../icons/LoadingSpinner.jsx";
import "./MfaMethodChooser.jsx";
import "./PasskeyManagement.jsx";
import "./MfaProofForm.jsx";
import "./MfaRecoveryCodesPanel.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import "../ui/DialogSectionHeading.jsx";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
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
import { Column } from "../components/ui/Column.jsx";
import { Text } from "../components/ui/Text.jsx";
const text =
  "ring-1 ring-inset inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium";
function EnabledView({ enabled }) {
  return enabled ? (
    <span
      className={joinClassNames(
        text,
        "bg-green-50 text-green-700 ring-green-200 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-400/30",
      )}
    >
      <Text box="1.5" rounded="full" fill="greenStrong" />
      <Trans id="Z5HWHd" /* On */ />
    </span>
  ) : (
    <span
      className={joinClassNames(
        text,
        "bg-slate-900/5 text-slate-600 ring-slate-200 dark:bg-white/5 dark:text-slate-400 dark:ring-white/10",
      )}
    >
      <Text box="1.5" rounded="full" className="bg-slate-400" />
      <Trans id="az8lvo" /* Off */ />
    </span>
  );
}
const items = ["setup_required", "verify_required"];
const MFA_OK_STATUSES = ["met", "verify_required"];
function formatMfaRequirementDate({ i18n, requiredFrom }) {
  if (!requiredFrom) return null;
  const date = new Date(requiredFrom);
  if (!Number.isFinite(date.getTime())) return null;
  const isBusy = date.getFullYear() === new Date().getFullYear();
  return i18n.date(date, {
    month: "short",
    day: "numeric",
    ...(isBusy
      ? {}
      : {
          year: "numeric",
        }),
  });
}
function getMfaBannerDismissedKey({ orgID, userID, requiredFrom }) {
  return `TM_ORG_MFA_BANNER_DISMISSED:${orgID || ""}:${userID || ""}:${requiredFrom || ""}`;
}
function isMfaRequirementBannerState(mfaRequirement) {
  return items.includes(mfaRequirement?.state);
}
let cachedMfaState = null;
const getCachedForUser = (userID) => {
  if (cachedMfaState) {
    if (userID && cachedMfaState.userID === userID) {
      return cachedMfaState;
    }
    if (userID) {
      cachedMfaState = null;
    }
    return null;
  }
  return null;
};
const _ = new Set();
const set = new Set();
let userID = null;
const handleForEach = (userID2) => {
  userID = userID2;
  set.forEach((item) => item(userID));
};
const releasePending = (userID2) => {
  if (userID === userID2) {
    userID = null;
    set.forEach((item) => item(userID));
  }
};
let userID2 = null;
let number = 0;
let requestID3 = 0;
const nextRequestID = () => (number += 1);
const findScrollParent = (current) => {
  let parentElement = current?.parentElement;
  for (; parentElement; ) {
    const { overflowY } = window.getComputedStyle(parentElement);
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      parentElement.scrollHeight > parentElement.clientHeight
    )
      return parentElement;
    parentElement = parentElement.parentElement;
  }
  return document.scrollingElement;
};
function applyRecoveryCodesFromRequest({
  userID,
  requestID,
  codes,
  entryName,
}) {
  const isBusy = requestID <= requestID3;
  if (!(!!userID && userID === userID2 && !isBusy)) return false;
  requestID3 = requestID;
  cachedMfaState = {
    userID,
    codes,
    entryName,
  };
  _.forEach((item) => item(cachedMfaState));
  return true;
}

function AccountSecurity({
  initialView = "overview",
  showLoadingPlaceholder = false,
  onBusyChange,
}) {
  const { i18n, _: translate } = useLingui();
  const { user } = useHostedUser();
  const userID3 = user?.id || null;
  const [proofKey, setProofKey] = useState(() =>
    getCachedForUser(userID3)
      ? "codes"
      : initialView === "newCodes"
        ? "newCodes"
        : "overview",
  );
  const [userID4] = useState(userID3);
  const ref = useRef(true);
  useEffect(() => {
    ref.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  useEffect(() => {
    if (userID3) {
      userID2 = userID3;
    }
  }, [userID3]);
  const requestIDRef = useRef(0);
  const deliverRecoveryCodes = ({ requestID, codes, entryName }) =>
    applyRecoveryCodesFromRequest({
      userID: userID4,
      requestID,
      codes,
      entryName,
    });
  const [isRequestPending, setIsRequestPending] = useState(
    () => !!userID3 && userID === userID3,
  );
  const isCurrentUserReady =
    !!userID4 && userID4 === userID3 && !isRequestPending;
  useEffect(() => {
    const updateState = (userID) =>
      setIsRequestPending(!!userID3 && userID === userID3);
    set.add(updateState);
    updateState(userID);
    return () => {
      set.delete(updateState);
    };
  }, [userID3]);
  useEffect(() => {
    const handleRecoveryCodes = (recoveryCodesEvent) => {
      if (
        recoveryCodesEvent.userID === userID4 &&
        recoveryCodesEvent.userID === userID3
      ) {
        setCodes(recoveryCodesEvent.codes);
        setEntryName(recoveryCodesEvent.entryName);
        setIsConfirmingSetup(false);
        updateState("codes");
      }
    };
    _.add(handleRecoveryCodes);
    return () => {
      _.delete(handleRecoveryCodes);
    };
  }, [userID4, userID3]);
  const [codes, setCodes] = useState(
    () => getCachedForUser(userID3)?.codes || null,
  );
  const [entryName, setEntryName] = useState(
    () => getCachedForUser(userID3)?.entryName || null,
  );
  const [loading, setLoading] = useState(false);
  const [isConfirmingSetup, setIsConfirmingSetup] = useState(false);
  const [error, setError] = useState(null);
  const [finishing, setFinishing] = useState(false);
  const divRef = useRef(null);
  const hasMountedRef = useRef(false);
  const sectionRef = useRef(null);
  const sectionEndRef = useRef(null);
  const topRef = useRef(null);
  const updateState = (nextView) => {
    topRef.current = sectionRef.current?.getBoundingClientRect().top ?? null;
    setProofKey(nextView);
  };
  const [json, setJson] = useState(MfaVerificationForm);
  const [mfaErrorMessage, setMfaErrorMessage] = useState(null);
  const [isStatusLoaded, setIsStatusLoaded] = useState(false);
  const [passkey, setPasskey] = useState(null);
  const [isPanelBusy, setIsPanelBusy] = useState(false);
  const [needsProof, setNeedsProof] = useState(false);
  const [canUsePasskeysHere, setCanUsePasskeysHere] = useState(false);
  const refreshStatus = async () => {
    setMfaErrorMessage(null);
    const { ok, json } = await handlePathBody({
      path: "",
      method: "GET",
    });
    setIsStatusLoaded(true);
    if (ok) {
      if (ref.current) {
        setJson(json);
        setMfaVerificationState(json);
        window.dispatchEvent(
          new CustomEvent(MFA_STATUS_CHANGED_EVENT, {
            detail: json,
          }),
        );
      }
    } else
      setMfaErrorMessage(
        getMfaErrorMessage({
          json,
        }),
      );
  };
  useMountEffect(() => {
    setCanUsePasskeysHere(isPasskeySupported());
    refreshStatus();
  });
  const isSameUser = userID4 === userID3;
  const isShowingCodes = proofKey === "codes" && isSameUser;
  const isBusy =
    isShowingCodes || loading || isConfirmingSetup || isPanelBusy || finishing;
  useEffect(() => {
    onBusyChange?.(isBusy);
  }, [isBusy, onBusyChange]);
  useEffect(() => () => onBusyChange?.(false), [onBusyChange]);
  const hasJson = !!json;
  useLayoutEffect(() => {
    const current = topRef.current;
    topRef.current = null;
    if (current === null || !sectionRef.current) return;
    const sectionEnd = sectionEndRef.current;
    const scrollParent = findScrollParent(sectionRef.current);
    if (sectionEnd) {
      sectionEnd.style.height = "0px";
    }
    const scrollTop = sectionRef.current.getBoundingClientRect().top - current;
    if (Math.abs(scrollTop) < 1) return;
    const amount = scrollParent.scrollTop + scrollTop;
    const maxScroll = scrollParent.scrollHeight - scrollParent.clientHeight;
    if (sectionEnd && amount > maxScroll) {
      sectionEnd.style.height = `${Math.ceil(amount - maxScroll)}px`;
    }
    scrollParent.scrollTop = amount;
  }, [proofKey]);
  useEffect(() => {
    if (!hasJson) return;
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const element = divRef.current?.querySelector("[data-step-heading]");
    element?.focus({
      preventScroll: true,
    });
    const rect = divRef.current?.getBoundingClientRect();
    if (!rect) return;
    const scrollParent = findScrollParent(divRef.current);
    const matches = scrollParent === document.scrollingElement;
    const top = matches ? 0 : scrollParent.getBoundingClientRect().top;
    const innerHeight = matches
      ? window.innerHeight
      : scrollParent.getBoundingClientRect().bottom;
    const top2 = Math.min(rect.bottom + 16 - innerHeight, rect.top - top - 16);
    if (top2 > 0) {
      scrollParent.scrollBy({
        top: top2,
        behavior: "smooth",
      });
    }
  }, [proofKey, hasJson]);
  const handleUpdateState = (nextView) => {
    setError(null);
    updateState(nextView);
  };
  const handleForEach2 = async ({ confirmRotation, ...rest }) => {
    if (!isCurrentUserReady) return;
    setLoading(true);
    setError(null);
    const nextRequestIDResult = nextRequestID();
    handleForEach(userID4);
    const { ok, json } = await handlePathBody({
      path: "/recovery-codes",
      body: {
        ...rest,
        confirmRotation,
      },
    });
    releasePending(userID4);
    setLoading(false);
    if (!ok) {
      setError(
        getMfaErrorMessage({
          json,
          method: rest.method,
        }),
      );
      if (!rest.method) {
        await refreshStatus();
      }
      return;
    }
    if (
      deliverRecoveryCodes({
        requestID: nextRequestIDResult,
        codes: json.recoveryCodes,
        entryName,
      })
    ) {
      setCodes(json.recoveryCodes);
      updateState("codes");
    }
  };
  const submitSecurityForm = async (body) => {
    setLoading(true);
    setError(null);
    const { ok, json } = await handlePathBody({
      path: "/disable",
      body,
    });
    setLoading(false);
    if (ok) {
      toast.success(
        translate({
          id: "2uXa5J" /* Two-factor authentication turned off. */,
        }),
      );
      await refreshStatus();
      handleUpdateState("overview");
    } else
      setError(
        getMfaErrorMessage({
          json,
          method: body.method,
        }),
      );
  };
  const openPasskeyView = ({ nextView, passkey }) => {
    setPasskey(passkey || null);
    setNeedsProof(!json?.canChangePasskeysWithoutCode);
    handleUpdateState(nextView);
  };
  const handleRefreshStatus = async ({ message }) => {
    toast.success(message);
    setLoading(true);
    await refreshStatus();
    setLoading(false);
    handleUpdateState("overview");
    setPasskey(null);
  };
  const handleMissingPasskey = async ({ json }) => {
    if (json?.error !== "passkey_not_found") return false;
    toast.error(
      getMfaErrorMessage({
        json,
      }),
    );
    setLoading(true);
    await refreshStatus();
    setLoading(false);
    handleUpdateState("overview");
    setPasskey(null);
    return true;
  };
  const renamePasskey = async ({ name }) => {
    setLoading(true);
    setError(null);
    const { ok, json } = await handlePathBody({
      path: "/passkeys/rename",
      body: {
        passkeyID: passkey.id,
        name,
      },
    });
    setLoading(false);
    if (!ok) {
      if (
        await handleMissingPasskey({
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
    await handleRefreshStatus({
      message: translate({
        id: "E14hKK" /* Passkey renamed. */,
      }),
    });
  };
  const handleMfaProofCancelButtonSubmit = async (mfaProof) => {
    setLoading(true);
    setError(null);
    const { ok, json } = await handlePathBody({
      path: "/passkeys/remove",
      body: {
        passkeyID: passkey.id,
        ...mfaProof,
      },
    });
    setLoading(false);
    if (ok) {
      await handleRefreshStatus({
        message: translate({
          id: "fdadZs" /* Passkey removed. */,
        }),
      });
    } else if (
      !(await handleMissingPasskey({
        json,
      }))
    ) {
      if (json?.error === "code_required") {
        setNeedsProof(true);
      } else {
        setError(
          getMfaErrorMessage({
            json,
            method: mfaProof?.method,
          }),
        );
      }
    }
  };
  const createRecoveryCodes = async (mfaProof) => {
    setLoading(true);
    setError(null);
    const { ok, json } = await handlePathBody({
      path: "/totp/remove",
      body: mfaProof || {},
    });
    setLoading(false);
    if (ok) {
      await handleRefreshStatus({
        message: translate({
          id: "OBswWE" /* Authenticator app removed. */,
        }),
      });
    } else if (json?.error === "code_required") {
      setNeedsProof(true);
    } else {
      setError(
        getMfaErrorMessage({
          json,
          method: mfaProof?.method,
        }),
      );
    }
  };
  const handleReleasePending = ({ codes, name }) => {
    releasePending(userID4);
    setIsConfirmingSetup(false);
    if (
      deliverRecoveryCodes({
        requestID: requestIDRef.current,
        codes,
        entryName: name,
      })
    ) {
      setEntryName(name);
      setCodes(codes);
      updateState("codes");
    }
  };
  const handleConfirmingChange = (isConfirming) => {
    if (isConfirming) {
      requestIDRef.current = nextRequestID();
      handleForEach(userID4);
    } else releasePending(userID4);
    setIsConfirmingSetup(isConfirming);
  };
  const onDone = async () => {
    setFinishing(true);
    await refreshStatus();
    setFinishing(false);
    if (cachedMfaState?.userID === userID4) {
      cachedMfaState = null;
    }
    setCodes(null);
    handleUpdateState("overview");
  };
  const isMfaEnabled = !!json?.enabled;
  const hasAuthenticator = !!json?.totp;
  const passkeysItems = json?.passkeys?.items || [];
  const hasPasskeys = passkeysItems.length > 0;
  const hasOnlyPasskeys = isMfaEnabled && hasPasskeys && !hasAuthenticator;
  const canUsePasskey =
    canUsePasskeysHere && MfaVerificationForm__(json).length > 0;
  const canAddPasskeyHere = canUsePasskeysHere && !!json?.passkeys?.canAddHere;
  const domainHere = json?.passkeys?.domainHere;
  const joined = getPasskeyDomains(json).join(
    translate({
      id: "qEue6Q" /* or */,
    }),
  );
  const needsRecentProof = !json?.recentlyVerified;
  const isMfaSatisfied = MFA_OK_STATUSES.includes(json?.requirement?.state);
  const remaining = json?.recoveryCodes?.remaining ?? 0;
  const total = json?.recoveryCodes?.total ?? 10;
  const hasRecoveryCodes = !!json?.recoveryCodes;
  const isLowOnRecoveryCodes =
    remaining > 0 && remaining <= LOW_RECOVERY_CODES_THRESHOLD;
  const addedDate = json?.totp?.createdAt
    ? i18n.date(new Date(json.totp.createdAt), {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;
  const isMfaAvailable = !!(json?.available || json?.enabled);
  const canShowMfaView = !!json && !mfaErrorMessage && isMfaAvailable;
  const activeView = isShowingCodes || canShowMfaView ? proofKey : "overview";
  if (
    ((json || isStatusLoaded) && (!json || isMfaAvailable)) ||
    showLoadingPlaceholder ||
    isShowingCodes
  ) {
    return (
      <AccountSecuritySectionView
        sectionRef={sectionRef}
        divRef={divRef}
        activeView={activeView}
        Z10={isRequestPending}
        mfaErrorMessage={mfaErrorMessage}
        refreshStatus={refreshStatus}
        json={json}
        isMfaAvailable={isMfaAvailable}
        EnabledView={EnabledView}
        isMfaEnabled={isMfaEnabled}
        hasAuthenticator={hasAuthenticator}
        addedDate={addedDate}
        hasOnlyPasskeys={hasOnlyPasskeys}
        matches={hasPasskeys}
        _={translate}
        setNeedsProof={setNeedsProof}
        needsRecentProof={needsRecentProof}
        handleUpdateState={handleUpdateState}
        passkeysItems={passkeysItems}
        canUsePasskeysHere={canUsePasskeysHere}
        openPasskeyView={openPasskeyView}
        hasRecoveryCodes={hasRecoveryCodes}
        remaining={remaining}
        isLowOnRecoveryCodes={isLowOnRecoveryCodes}
        total={total}
        isCurrentUserReady={isCurrentUserReady}
        canAddPasskeyHere={canAddPasskeyHere}
        isMfaSatisfied={isMfaSatisfied}
        passkeyDomain={domainHere}
        canUsePasskey={canUsePasskey}
        handleConfirmingChange={handleConfirmingChange}
        handleReleasePending={handleReleasePending}
        releasePending={releasePending}
        userID={userID4}
        setIsConfirmingSetup={setIsConfirmingSetup}
        handleRefreshStatus={handleRefreshStatus}
        handleBusyChange={setIsPanelBusy}
        requestIDRef={requestIDRef}
        nextRequestID={nextRequestID}
        passkey={passkey}
        loading={loading}
        error={error}
        renamePasskey={renamePasskey}
        eN={needsProof}
        handleMfaProofCancelButtonSubmit={handleMfaProofCancelButtonSubmit}
        createRecoveryCodes={createRecoveryCodes}
        isShowingCodes={isShowingCodes}
        codes={codes}
        isSameUser={isSameUser}
        entryName={entryName}
        finishing={finishing}
        onDone={onDone}
        handleForEach={handleForEach2}
        submitSecurityForm={submitSecurityForm}
        passkeyDomains={joined}
        proofKey={proofKey}
        sectionEndRef={sectionEndRef}
      />
    );
  }
  return null;
}
function AccountSecuritySection({
  showSecurity,
  focusSection = "profile",
  initialSecurityView = "overview",
  onBusyChange,
}) {
  const divRef = useRef(null);
  const { user } = useHostedUser();
  const id = user?.id || "unknown-member";
  const showLoadingPlaceholder = showSecurity && focusSection === "security";
  useEffect(() => {
    if (!showLoadingPlaceholder) return;
    const timeoutID = setTimeout(() => {
      const element = divRef.current?.querySelector(
        '[data-element-id="account-security-section"]',
      );
      element?.scrollIntoView({
        block: "start",
      });
      element?.querySelector("#account-security-title")?.focus({
        preventScroll: true,
      });
    }, 50);
    return () => clearTimeout(timeoutID);
  }, [showLoadingPlaceholder]);
  return (
    <Column ref={divRef} data-element-id="account-settings" gap="6">
      <AccountProfileSection key={`profile-${id}`} />
      {showSecurity ? (
        <AccountSecurity
          initialView={initialSecurityView}
          showLoadingPlaceholder={showLoadingPlaceholder}
          onBusyChange={onBusyChange}
          key={`security-${id}`}
        />
      ) : null}
    </Column>
  );
}
export {
  isMfaRequirementBannerState,
  getMfaBannerDismissedKey,
  formatMfaRequirementDate,
};
export { AccountSecuritySection };
