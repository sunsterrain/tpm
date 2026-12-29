import { useRequestPending } from "./useRequestPending.ts";
import { useRecoveryCodesListener } from "./useRecoveryCodesListener.ts";
import { describeSecurityStatus } from "./securityStatus.ts";
import {
  applyRecoveryCodesFromRequest,
  clearCachedRecoveryCodes,
  getCachedRecoveryCodes,
  setSignedInUserID,
} from "./recoveryCodesRequestState.ts";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { AccountSecurityCard } from "./security/AccountSecurityCard.tsx";
import { VerifyIdentityPanel } from "./security/VerifyIdentityPanel.tsx";
import { MfaRecoveryCodesPanel } from "./MfaRecoveryCodesPanel.tsx";
import { AccountProfileSection } from "./AccountProfileSection.tsx";
import { useLingui } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { useHostedUser } from "./HostedUserProvider.tsx";
import { isPasskeySupported } from "../authentication/MfaVerificationForm.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { useMfaStatus } from "./useMfaStatus.ts";
import { useSecurityViewScroll } from "./useSecurityViewScroll.ts";
import { useSecurityRequests } from "./useSecurityRequests.ts";
import { createSetupHandlers } from "./security/createSetupHandlers.ts";
import { SecurityOverviewView } from "./security/SecurityOverviewView.tsx";
import { MfaSetupViews } from "./security/MfaSetupViews.tsx";
import { MethodManagementViews } from "./security/MethodManagementViews.tsx";
import type { I18n } from "@lingui/core";

const MFA_BANNER_STATES = ["setup_required", "verify_required"];

export function formatMfaRequirementDate({
  i18n,
  requiredFrom,
}: {
  i18n: I18n;
  requiredFrom: string | number | Date;
}) {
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

interface GetMfaBannerDismissedKeyInput {
  orgID: boolean;
  userID: boolean;
  requiredFrom: boolean;
}

export function getMfaBannerDismissedKey({
  orgID,
  userID,
  requiredFrom,
}: GetMfaBannerDismissedKeyInput) {
  return `TM_ORG_MFA_BANNER_DISMISSED:${orgID || ""}:${userID || ""}:${requiredFrom || ""}`;
}

export function isMfaRequirementBannerState(mfaRequirement: any) {
  return MFA_BANNER_STATES.includes(mfaRequirement?.state);
}

interface AccountSecurityProps {
  initialView?: string;
  showLoadingPlaceholder?: boolean;
  onBusyChange?: (busy: boolean) => void;
}

interface DeliverRecoveryCodesInput {
  requestID?: number;
  codes?: any;
  entryName?: string;
}

function AccountSecurity({
  initialView = "overview",
  showLoadingPlaceholder = false,
  onBusyChange,
}: AccountSecurityProps) {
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
  const deliverRecoveryCodes = ({ requestID, codes, entryName }: DeliverRecoveryCodesInput) =>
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
  const [error, setError] = useState<string | null>(null);
  const [finishing, setFinishing] = useState(false);
  const [passkey, setPasskey] = useState<any>(null);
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
  const requests = useSecurityRequests({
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
  const {
    showOverview,
    handleUpdateState,
    requestNewCodes,
    submitSecurityForm,
    openPasskeyView,
    showOverviewWithMessage,
  } = requests;
  const { deliverSetupCodes, finishSetup, cancelSetup, handleConfirmingChange } =
    createSetupHandlers({
      sessionUserID,
      setIsConfirmingSetup,
      deliverRecoveryCodes,
      requestIDRef,
      setEntryName,
      setCodes,
      showSecurityView,
      showOverviewWithMessage,
      showOverview,
      refreshStatus,
    });
  const onDone = async () => {
    setFinishing(true);
    await refreshStatus();
    setFinishing(false);
    clearCachedRecoveryCodes(sessionUserID);
    setCodes(null);
    handleUpdateState("overview");
  };
  const status = describeSecurityStatus({ json, canUsePasskeysHere, translate, i18n });
  const { hasAuthenticator, canUsePasskey, passkeyDomains, isMfaAvailable } = status;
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
          <SecurityOverviewView
            json={json}
            isRequestPending={isRequestPending}
            mfaErrorMessage={mfaErrorMessage}
            isCurrentUserReady={isCurrentUserReady}
            handleUpdateState={handleUpdateState}
            setNeedsProof={setNeedsProof}
            canUsePasskeysHere={canUsePasskeysHere}
            openPasskeyView={openPasskeyView}
            refreshStatus={refreshStatus}
            status={status}
          />
        ) : null}
        <MfaSetupViews
          activeView={activeView}
          cancelSetup={cancelSetup}
          handleConfirmingChange={handleConfirmingChange}
          finishSetup={finishSetup}
          translate={translate}
          setIsPanelBusy={setIsPanelBusy}
          json={json}
          requestIDRef={requestIDRef}
          deliverSetupCodes={deliverSetupCodes}
          status={status}
          requests={requests}
        />
        <MethodManagementViews
          activeView={activeView}
          passkey={passkey}
          loading={loading}
          error={error}
          needsProof={needsProof}
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskey}
          requests={requests}
        />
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

interface AccountSecuritySectionProps {
  showSecurity: boolean;
  focusSection?: "security" | "profile";
  initialSecurityView?: "overview" | "newCodes";
  onBusyChange?: (busy: boolean) => void;
}

export function AccountSecuritySection({
  showSecurity,
  focusSection = "profile",
  initialSecurityView = "overview",
  onBusyChange,
}: AccountSecuritySectionProps) {
  const divRef = useRef<any>(null);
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
