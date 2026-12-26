import { RemovePasskeyPanel } from "./security/RemovePasskeyPanel.jsx";
import { RemoveAuthenticatorPanel } from "./security/RemoveAuthenticatorPanel.jsx";
import { useRequestPending } from "./useRequestPending.js";
import { useRecoveryCodesListener } from "./useRecoveryCodesListener.js";
import { describeSecurityStatus } from "./securityStatus.js";
import {
  applyRecoveryCodesFromRequest,
  clearCachedRecoveryCodes,
  getCachedRecoveryCodes,
  nextRequestID,
  releasePending,
  setPendingUserID,
  setSignedInUserID,
} from "./recoveryCodesRequestState.js";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { AccountSecurityCard } from "./security/AccountSecurityCard.jsx";
import { AuthenticatorRow } from "./security/AuthenticatorRow.jsx";
import { RecoveryCodesStatusRow } from "./security/RecoveryCodesStatusRow.jsx";
import { RenamePasskeyPanel } from "./security/RenamePasskeyPanel.jsx";
import { SecurityOverview } from "./security/SecurityOverview.jsx";
import { VerifyIdentityPanel } from "./security/VerifyIdentityPanel.jsx";
import { PasskeyManagement } from "./PasskeyManagement.jsx";
import { MfaMethodChooser } from "../authentication/MfaMethodChooser.jsx";
import { MfaRecoveryCodesSetupPanel, MfaRecoveryCodesPanel } from "./MfaRecoveryCodesPanel.jsx";
import { MfaProofForm } from "../authentication/MfaProofForm.jsx";
import { AccountProfileSection } from "./AccountProfileSection.jsx";
import { useLingui } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { useHostedUser } from "./HostedUserProvider.jsx";
import { isPasskeySupported } from "../authentication/MfaVerificationForm.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { useMfaStatus } from "./useMfaStatus.js";
import { useSecurityViewScroll } from "./useSecurityViewScroll.js";
import { useSecurityRequests } from "./useSecurityRequests.js";

const MFA_BANNER_STATES = ["setup_required", "verify_required"];

export function formatMfaRequirementDate({ i18n, requiredFrom }) {
  if (!requiredFrom) return null;
  const date = new Date(requiredFrom);
  if (!Number.isFinite(date.getTime())) return null;
  const isThisYear = date.getFullYear() === new Date().getFullYear();
  return i18n.date(date, {
    month: "short",
    day: "numeric",
    ...(isThisYear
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
  return MFA_BANNER_STATES.includes(mfaRequirement?.state);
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
  const isRequestPending = useRequestPending(currentUserID);
  const isCurrentUserReady =
    !!sessionUserID && sessionUserID === currentUserID && !isRequestPending;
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
  useRecoveryCodesListener({
    sessionUserID,
    currentUserID,
    onCodes: (recoveryCodesEvent) => {
      setCodes(recoveryCodesEvent.codes);
      setEntryName(recoveryCodesEvent.entryName);
      setIsConfirmingSetup(false);
      showSecurityView("codes");
    },
  });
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
    showOverviewWithMessage,
    renamePasskey,
    removePasskey,
    removeAuthenticator,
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
  const deliverSetupCodes = ({ codes, name }) => {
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
  const finishSetup = ({ codes, name = null, message }) => {
    if (codes) {
      deliverSetupCodes({ codes, name });
      return;
    }
    releasePending(sessionUserID);
    setIsConfirmingSetup(false);
    showOverviewWithMessage({ message });
  };
  const cancelSetup = () => {
    showOverview();
    refreshStatus();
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
  const {
    isMfaEnabled,
    hasAuthenticator,
    passkeysItems,
    hasPasskeys,
    hasOnlyPasskeys,
    canUsePasskey,
    canAddPasskeyHere,
    domainHere,
    passkeyDomains,
    needsRecentProof,
    isMfaSatisfied,
    remaining,
    recoveryCodeTotal,
    hasRecoveryCodes,
    isLowOnRecoveryCodes,
    addedDate,
    isMfaAvailable,
  } = describeSecurityStatus({ json, canUsePasskeysHere, translate, i18n });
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
            isMfaSatisfied={isMfaSatisfied}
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
            onCancel={cancelSetup}
            onConfirmingChange={activeView === "setup" ? handleConfirmingChange : undefined}
            onConfirmed={({ recoveryCodes, entryName }) =>
              finishSetup({
                codes: recoveryCodes,
                name: entryName,
                message: translate({ id: "EkBBhW" /* Authenticator app added. */ }),
              })
            }
          />
        ) : null}
        {activeView === "firstPasskey" ? (
          <MfaProofForm
            isFirstFactor={true}
            domain={domainHere}
            needsCode={false}
            onBusyChange={setIsPanelBusy}
            onConfirmingChange={handleConfirmingChange}
            onCancel={cancelSetup}
            onAdded={({ recoveryCodes }) =>
              finishSetup({
                codes: recoveryCodes,
                message: translate({ id: "vX10em" /* Passkey added. */ }),
              })
            }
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
                deliverSetupCodes({
                  codes: recoveryCodes,
                  name: null,
                });
                return;
              }
              showOverviewWithMessage({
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
          <RemovePasskeyPanel
            passkey={passkey}
            needsProof={needsProof}
            hasAuthenticator={hasAuthenticator}
            canUsePasskey={canUsePasskey}
            loading={loading}
            error={error}
            onConfirm={removePasskey}
            onCancel={showOverview}
          />
        ) : null}
        {activeView === "removeAuthenticator" ? (
          <RemoveAuthenticatorPanel
            needsProof={needsProof}
            canUsePasskey={canUsePasskey}
            loading={loading}
            error={error}
            onConfirm={removeAuthenticator}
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
