import {
  applyRecoveryCodesFromRequest,
  clearCachedRecoveryCodes,
  getCachedRecoveryCodes,
  isRequestPendingFor,
  nextRequestID,
  pendingUserListeners,
  recoveryCodesListeners,
  releasePending,
  setPendingUserID,
  setSignedInUserID,
} from "./recoveryCodesRequestState.js";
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
import { useEffect, useRef, useState } from "react";
import { useHostedUser } from "./HostedUserProvider.jsx";
import {
  isPasskeySupported,
  getPasskeyDomains,
  LOW_RECOVERY_CODES_THRESHOLD,
  getUsablePasskeys,
} from "../authentication/MfaVerificationForm.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { useMfaStatus } from "./useMfaStatus.js";
import { useSecurityViewScroll } from "./useSecurityViewScroll.js";
import { useSecurityRequests } from "./useSecurityRequests.js";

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

function AccountSecurity({
  initialView = "overview",
  showLoadingPlaceholder = false,
  onBusyChange,
}) {
  const { i18n, _: translate } = useLingui();
  const { user } = useHostedUser();
  const currentUserID = user?.id || null;
  const [proofKey, setProofKey] = useState(() =>
    getCachedRecoveryCodes(currentUserID)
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
      setSignedInUserID(currentUserID);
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
  const [isRequestPending, setIsRequestPending] = useState(() =>
    isRequestPendingFor(currentUserID),
  );
  const isCurrentUserReady =
    !!sessionUserID && sessionUserID === currentUserID && !isRequestPending;
  useEffect(() => {
    const updatePendingState = () => setIsRequestPending(isRequestPendingFor(currentUserID));
    pendingUserListeners.add(updatePendingState);
    updatePendingState();
    return () => {
      pendingUserListeners.delete(updatePendingState);
    };
  }, [currentUserID]);
  const { json, mfaErrorMessage, isStatusLoaded, refreshStatus, hasJson } =
    useMfaStatus(isMountedRef);
  const { divRef, sectionRef, sectionEndRef, showSecurityView } = useSecurityViewScroll({
    setProofKey,
    proofKey,
    hasJson,
  });
  const [codes, setCodes] = useState(() => getCachedRecoveryCodes(currentUserID)?.codes || null);
  const [entryName, setEntryName] = useState(
    () => getCachedRecoveryCodes(currentUserID)?.entryName || null,
  );
  const [loading, setLoading] = useState(false);
  const [isConfirmingSetup, setIsConfirmingSetup] = useState(false);
  const [error, setError] = useState(null);
  const [finishing, setFinishing] = useState(false);
  const [passkey, setPasskey] = useState(null);
  const [isPanelBusy, setIsPanelBusy] = useState(false);
  const [needsProof, setNeedsProof] = useState(false);
  const [canUsePasskeysHere, setCanUsePasskeysHere] = useState(false);
  const isSameUser = sessionUserID === currentUserID;
  const isShowingCodes = proofKey === "codes" && isSameUser;
  const isBusy = isShowingCodes || loading || isConfirmingSetup || isPanelBusy || finishing;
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
    recoveryCodesListeners.add(handleRecoveryCodes);
    return () => {
      recoveryCodesListeners.delete(handleRecoveryCodes);
    };
  }, [sessionUserID, currentUserID]);
  useMountEffect(() => {
    setCanUsePasskeysHere(isPasskeySupported());
    refreshStatus();
  });
  useEffect(() => {
    onBusyChange?.(isBusy);
  }, [isBusy, onBusyChange]);
  useEffect(() => () => onBusyChange?.(false), [onBusyChange]);
  const {
    showOverview,
    handleUpdateState,
    requestNewCodes,
    submitSecurityForm,
    openPasskeyView,
    handleRefreshStatus,
    renamePasskey,
    handleMfaProofCancelButtonSubmit,
    createRecoveryCodes,
  } = useSecurityRequests({
    setError,
    showSecurityView,
    isCurrentUserReady,
    setLoading,
    sessionUserID,
    refreshStatus,
    deliverRecoveryCodes,
    entryName,
    setCodes,
    translate,
    setPasskey,
    setNeedsProof,
    json,
    passkey,
  });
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
    clearCachedRecoveryCodes(sessionUserID);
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
