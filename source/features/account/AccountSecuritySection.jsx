import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { AccountSecurityCard } from "./security/AccountSecurityCard.jsx";
import { AuthenticatorRow } from "./security/AuthenticatorRow.jsx";
import { RecoveryCodesStatusRow } from "./security/RecoveryCodesStatusRow.jsx";
import { RemoveMethodPanel } from "./security/RemoveMethodPanel.jsx";
import { RenamePasskeyPanel } from "./security/RenamePasskeyPanel.jsx";
import { SecurityOverview } from "./security/SecurityOverview.jsx";
import { VerifyIdentityPanel } from "./security/VerifyIdentityPanel.jsx";
import { PasskeyManagement } from "./PasskeyManagement.jsx";
import { MfaMethodChooser } from "../authentication/MfaMethodChooser.jsx";
import { MfaRecoveryCodesSetupPanel, MfaRecoveryCodesPanel } from "./MfaRecoveryCodesPanel.jsx";
import { MfaProofForm } from "../authentication/MfaProofForm.jsx";
import { AccountProfileSection } from "./AccountProfileSection.jsx";
import { Trans, useLingui } from "@lingui/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { useHostedUser } from "./HostedUserProvider.jsx";
import { requestMfaEndpoint } from "../authentication/requestMfaEndpoint.js";
import {
  MfaVerificationForm,
  setMfaVerificationState,
  MFA_STATUS_CHANGED_EVENT,
  getMfaErrorMessage,
  isPasskeySupported,
  getPasskeyDomains,
  LOW_RECOVERY_CODES_THRESHOLD,
  getUsablePasskeys,
} from "../authentication/MfaVerificationForm.jsx";
import { Column } from "../../shared/ui/Column.jsx";

const items = ["setup_required", "verify_required"];
const MFA_OK_STATUSES = ["met", "verify_required"];
export function formatMfaRequirementDate({ i18n, requiredFrom }) {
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

export function getMfaBannerDismissedKey({ orgID, userID, requiredFrom }) {
  return `TM_ORG_MFA_BANNER_DISMISSED:${orgID || ""}:${userID || ""}:${requiredFrom || ""}`;
}

export function isMfaRequirementBannerState(mfaRequirement) {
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

const mfaStateListeners = new Set();
const userMfaListeners = new Set();
let userID = null;
const setPendingUserID = (nextUserID) => {
  userID = nextUserID;
  userMfaListeners.forEach((item) => item(userID));
};

const releasePending = (releasedUserID) => {
  if (userID === releasedUserID) {
    userID = null;
    userMfaListeners.forEach((item) => item(userID));
  }
};

let cachedUserID = null;
let number = 0;
let latestRequestID = 0;
const nextRequestID = () => (number += 1);
const findScrollParent = (current) => {
  let parentElement = current?.parentElement;
  while (parentElement) {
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

function applyRecoveryCodesFromRequest({ userID, requestID, codes, entryName }) {
  const isBusy = requestID <= latestRequestID;
  if (!(!!userID && userID === cachedUserID && !isBusy)) return false;
  latestRequestID = requestID;
  cachedMfaState = {
    userID,
    codes,
    entryName,
  };
  mfaStateListeners.forEach((item) => item(cachedMfaState));
  return true;
}

function AccountSecurity({
  initialView = "overview",
  showLoadingPlaceholder = false,
  onBusyChange,
}) {
  const { i18n, _: translate } = useLingui();
  const { user } = useHostedUser();
  const currentUserID = user?.id || null;
  const [proofKey, setProofKey] = useState(() =>
    getCachedForUser(currentUserID)
      ? "codes"
      : initialView === "newCodes"
        ? "newCodes"
        : "overview",
  );
  const [sessionUserID] = useState(currentUserID);
  const isMountedRef = useRef(true);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);
  useEffect(() => {
    if (currentUserID) {
      cachedUserID = currentUserID;
    }
  }, [currentUserID]);
  const requestIDRef = useRef(0);
  const deliverRecoveryCodes = ({ requestID, codes, entryName }) =>
    applyRecoveryCodesFromRequest({
      userID: sessionUserID,
      requestID,
      codes,
      entryName,
    });
  const [isRequestPending, setIsRequestPending] = useState(
    () => !!currentUserID && userID === currentUserID,
  );
  const isCurrentUserReady =
    !!sessionUserID && sessionUserID === currentUserID && !isRequestPending;
  useEffect(() => {
    const updatePendingState = (userID) =>
      setIsRequestPending(!!currentUserID && userID === currentUserID);
    userMfaListeners.add(updatePendingState);
    updatePendingState(userID);
    return () => {
      userMfaListeners.delete(updatePendingState);
    };
  }, [currentUserID]);
  useEffect(() => {
    const handleRecoveryCodes = (recoveryCodesEvent) => {
      if (
        recoveryCodesEvent.userID === sessionUserID &&
        recoveryCodesEvent.userID === currentUserID
      ) {
        setCodes(recoveryCodesEvent.codes);
        setEntryName(recoveryCodesEvent.entryName);
        setIsConfirmingSetup(false);
        showSecurityView("codes");
      }
    };
    mfaStateListeners.add(handleRecoveryCodes);
    return () => {
      mfaStateListeners.delete(handleRecoveryCodes);
    };
  }, [sessionUserID, currentUserID]);
  const [codes, setCodes] = useState(() => getCachedForUser(currentUserID)?.codes || null);
  const [entryName, setEntryName] = useState(
    () => getCachedForUser(currentUserID)?.entryName || null,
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
  const showSecurityView = (nextView) => {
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
    const { ok, json } = await requestMfaEndpoint({
      path: "",
      method: "GET",
    });
    setIsStatusLoaded(true);
    if (ok) {
      if (isMountedRef.current) {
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
  const isSameUser = sessionUserID === currentUserID;
  const isShowingCodes = proofKey === "codes" && isSameUser;
  const isBusy = isShowingCodes || loading || isConfirmingSetup || isPanelBusy || finishing;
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
    const stepHeadingElement = divRef.current?.querySelector("[data-step-heading]");
    stepHeadingElement?.focus({
      preventScroll: true,
    });
    const rect = divRef.current?.getBoundingClientRect();
    if (!rect) return;
    const scrollParent = findScrollParent(divRef.current);
    const isDocumentScroll = scrollParent === document.scrollingElement;
    const top = isDocumentScroll ? 0 : scrollParent.getBoundingClientRect().top;
    const innerHeight = isDocumentScroll
      ? window.innerHeight
      : scrollParent.getBoundingClientRect().bottom;
    const scrollDistance = Math.min(rect.bottom + 16 - innerHeight, rect.top - top - 16);
    if (scrollDistance > 0) {
      scrollParent.scrollBy({
        top: scrollDistance,
        behavior: "smooth",
      });
    }
  }, [proofKey, hasJson]);
  const showOverview = () => handleUpdateState("overview");
  const handleUpdateState = (nextView) => {
    setError(null);
    showSecurityView(nextView);
  };
  const requestNewCodes = async ({ confirmRotation, ...rest }) => {
    if (!isCurrentUserReady) return;
    setLoading(true);
    setError(null);
    const currentRequestID = nextRequestID();
    setPendingUserID(sessionUserID);
    const { ok, json } = await requestMfaEndpoint({
      path: "/recovery-codes",
      body: {
        ...rest,
        confirmRotation,
      },
    });
    releasePending(sessionUserID);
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
        requestID: currentRequestID,
        codes: json.recoveryCodes,
        entryName,
      })
    ) {
      setCodes(json.recoveryCodes);
      showSecurityView("codes");
    }
  };
  const submitSecurityForm = async (body) => {
    setLoading(true);
    setError(null);
    const { ok, json } = await requestMfaEndpoint({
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
    const { ok, json } = await requestMfaEndpoint({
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
    const { ok, json } = await requestMfaEndpoint({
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
    const { ok, json } = await requestMfaEndpoint({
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
    releasePending(sessionUserID);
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
      showSecurityView("codes");
    }
  };
  const handleConfirmingChange = (isConfirming) => {
    if (isConfirming) {
      requestIDRef.current = nextRequestID();
      setPendingUserID(sessionUserID);
    } else releasePending(sessionUserID);
    setIsConfirmingSetup(isConfirming);
  };
  const onDone = async () => {
    setFinishing(true);
    await refreshStatus();
    setFinishing(false);
    if (cachedMfaState?.userID === sessionUserID) {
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
  const canUsePasskey = canUsePasskeysHere && getUsablePasskeys(json).length > 0;
  const canAddPasskeyHere = canUsePasskeysHere && !!json?.passkeys?.canAddHere;
  const domainHere = json?.passkeys?.domainHere;
  const passkeyDomains = getPasskeyDomains(json).join(
    translate({
      id: "qEue6Q" /* or */,
    }),
  );
  const needsRecentProof = !json?.recentlyVerified;
  const isMfaSatisfied = MFA_OK_STATUSES.includes(json?.requirement?.state);
  const remaining = json?.recoveryCodes?.remaining ?? 0;
  const recoveryCodeTotal = json?.recoveryCodes?.total ?? 10;
  const hasRecoveryCodes = !!json?.recoveryCodes;
  const isLowOnRecoveryCodes = remaining > 0 && remaining <= LOW_RECOVERY_CODES_THRESHOLD;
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
      <AccountSecurityCard sectionRef={sectionRef} cardRef={divRef} sectionEndRef={sectionEndRef}>
        {activeView === "overview" ? (
          <SecurityOverview
            isLoaded={!!json}
            isFinishingRequest={isRequestPending}
            errorMessage={mfaErrorMessage}
            isMfaAvailable={isMfaAvailable}
            isMfaEnabled={isMfaEnabled}
            isRequired={isMfaSatisfied}
            canAddPasskeyHere={canAddPasskeyHere}
            setupDisabled={!isCurrentUserReady}
            authenticator={
              <AuthenticatorRow
                hasAuthenticator={hasAuthenticator}
                addedDate={addedDate}
                hasOnlyPasskeys={hasOnlyPasskeys}
                hasPasskeys={hasPasskeys}
                onAdd={() => handleUpdateState("addAuthenticator")}
                onRemove={() => {
                  setNeedsProof(needsRecentProof);
                  handleUpdateState("removeAuthenticator");
                }}
              />
            }
            passkeys={
              json?.passkeys ? (
                <PasskeyManagement
                  passkeys={json.passkeys}
                  canRemove={hasAuthenticator || passkeysItems.length > 1}
                  canUsePasskeysHere={canUsePasskeysHere}
                  onAdd={() =>
                    openPasskeyView({
                      nextView: "addPasskey",
                    })
                  }
                  onRename={(event) =>
                    openPasskeyView({
                      nextView: "renamePasskey",
                      passkey: event,
                    })
                  }
                  onRemove={(event) =>
                    openPasskeyView({
                      nextView: "removePasskey",
                      passkey: event,
                    })
                  }
                />
              ) : null
            }
            recoveryCodes={
              <RecoveryCodesStatusRow
                hasRecoveryCodes={hasRecoveryCodes}
                remaining={remaining}
                recoveryCodeTotal={recoveryCodeTotal}
                isRunningLow={isLowOnRecoveryCodes}
                disabled={!isCurrentUserReady}
                onRequestNewCodes={() => handleUpdateState("newCodes")}
              />
            }
            onRetry={refreshStatus}
            onSetUp={() => handleUpdateState(canAddPasskeyHere ? "choose" : "setup")}
            onTurnOff={() => handleUpdateState("disable")}
          />
        ) : null}
        {activeView === "choose" ? (
          <MfaMethodChooser
            passkeyDomain={domainHere}
            onCancel={showOverview}
            onChoose={(event) => handleUpdateState(event === "passkey" ? "firstPasskey" : "setup")}
          />
        ) : null}
        {activeView === "setup" || activeView === "addAuthenticator" ? (
          <MfaRecoveryCodesSetupPanel
            isSecondFactor={activeView === "addAuthenticator"}
            needsProof={activeView === "addAuthenticator" && needsRecentProof}
            canUsePasskeyProof={canUsePasskey}
            onCancel={() => {
              showOverview();
              refreshStatus();
            }}
            onConfirmingChange={activeView === "setup" ? handleConfirmingChange : undefined}
            onConfirmed={({ recoveryCodes, entryName }) => {
              if (recoveryCodes)
                handleReleasePending({
                  codes: recoveryCodes,
                  name: entryName,
                });
              else {
                releasePending(sessionUserID);
                setIsConfirmingSetup(false);
                handleRefreshStatus({
                  message: translate({
                    id: "EkBBhW" /* Authenticator app added. */,
                  }),
                });
              }
            }}
          />
        ) : null}
        {activeView === "firstPasskey" ? (
          <MfaProofForm
            isFirstFactor={true}
            domain={domainHere}
            needsCode={false}
            onBusyChange={setIsPanelBusy}
            onConfirmingChange={handleConfirmingChange}
            onCancel={() => {
              showOverview();
              refreshStatus();
            }}
            onAdded={({ recoveryCodes }) => {
              if (recoveryCodes)
                handleReleasePending({
                  codes: recoveryCodes,
                  name: null,
                });
              else {
                releasePending(sessionUserID);
                setIsConfirmingSetup(false);
                handleRefreshStatus({
                  message: translate({
                    id: "vX10em" /* Passkey added. */,
                  }),
                });
              }
            }}
          />
        ) : null}
        {activeView === "addPasskey" ? (
          <MfaProofForm
            needsCode={!json?.canChangePasskeysWithoutCode}
            hasAuthenticator={hasAuthenticator}
            canUsePasskeyProof={canUsePasskey}
            onBusyChange={setIsPanelBusy}
            onCancel={showOverview}
            onAdded={({ recoveryCodes }) => {
              if (recoveryCodes) {
                requestIDRef.current = nextRequestID();
                handleReleasePending({
                  codes: recoveryCodes,
                  name: null,
                });
                return;
              }
              handleRefreshStatus({
                message: translate({
                  id: "vX10em" /* Passkey added. */,
                }),
              });
            }}
          />
        ) : null}
        {activeView === "renamePasskey" && passkey ? (
          <RenamePasskeyPanel
            name={passkey.name}
            loading={loading}
            error={error}
            onSubmit={renamePasskey}
            onCancel={showOverview}
          />
        ) : null}
        {activeView === "removePasskey" && passkey ? (
          <RemoveMethodPanel
            elementID="user-security-remove-passkey"
            proofFormElementID="user-security-remove-passkey-code-form"
            title={<Trans id="wQUy6Y" /* Remove "{0}"? */ values={{ 0: passkey.name }} />}
            titleClassName="break-words"
            description={
              <Trans
                id="AqVzP6" /* You won't be able to log in with this passkey. Your other two-factor methods keep working. */
              />
            }
            confirmLabel={translate({ id: "IGepJ3" /* Remove passkey */ })}
            needsProof={needsProof}
            hasAuthenticator={hasAuthenticator}
            canUsePasskey={canUsePasskey}
            loading={loading}
            error={error}
            onConfirm={handleMfaProofCancelButtonSubmit}
            onCancel={showOverview}
          />
        ) : null}
        {activeView === "removeAuthenticator" ? (
          <RemoveMethodPanel
            elementID="user-security-remove-authenticator"
            proofFormElementID="user-security-remove-authenticator-proof-form"
            title={<Trans id="6cnTsp" /* Remove the authenticator app? */ />}
            description={
              <Trans
                id="hHcHgR" /* You won't be able to log in with codes from it. Your passkeys and recovery codes keep work... */
              />
            }
            confirmLabel={translate({ id: "OH33zi" /* Remove authenticator app */ })}
            needsProof={needsProof}
            hasAuthenticator={true}
            canUsePasskey={canUsePasskey}
            loading={loading}
            error={error}
            onConfirm={createRecoveryCodes}
            onCancel={showOverview}
          />
        ) : null}
        {isShowingCodes && codes && isSameUser ? (
          <MfaRecoveryCodesPanel
            codes={codes}
            entryName={entryName}
            finishing={finishing}
            onDone={onDone}
          />
        ) : null}
        {activeView === "newCodes" || activeView === "disable" ? (
          <VerifyIdentityPanel
            isRequestingCodes={activeView === "newCodes"}
            canSkipProof={json?.canGetNewCodesWithoutCode}
            isReady={isCurrentUserReady}
            hasAuthenticator={hasAuthenticator}
            canUsePasskey={canUsePasskey}
            canUsePasskeysHere={canUsePasskeysHere}
            passkeyDomains={passkeyDomains}
            proofKey={proofKey}
            loading={loading}
            error={error}
            onSubmit={activeView === "newCodes" ? requestNewCodes : submitSecurityForm}
            onCancel={showOverview}
          />
        ) : null}
      </AccountSecurityCard>
    );
  }
  return null;
}

export function AccountSecuritySection({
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
      const securitySectionElement = divRef.current?.querySelector(
        '[data-element-id="account-security-section"]',
      );
      securitySectionElement?.scrollIntoView({
        block: "start",
      });
      securitySectionElement?.querySelector("#account-security-title")?.focus({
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
