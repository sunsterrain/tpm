import { SecurityOverview } from "./SecurityOverview.tsx";
import { AuthenticatorRow } from "./AuthenticatorRow.tsx";
import { PasskeyManagement } from "../PasskeyManagement.tsx";
import { RecoveryCodesStatusRow } from "./RecoveryCodesStatusRow.tsx";
import type { describeSecurityStatus } from "../securityStatus.ts";
import type { Dispatch, MouseEvent, ReactNode, SetStateAction } from "react";

interface SecurityOverviewViewProps {
  json: any;
  isRequestPending: boolean;
  mfaErrorMessage: ReactNode;
  isCurrentUserReady: boolean;
  handleUpdateState: (nextView: string) => void;
  setNeedsProof: Dispatch<SetStateAction<boolean>>;
  canUsePasskeysHere: boolean;
  openPasskeyView: (value: any) => void;
  refreshStatus: (event: MouseEvent<any>) => void;
  status: ReturnType<typeof describeSecurityStatus>;
}

export function SecurityOverviewView({
  json,
  isRequestPending,
  mfaErrorMessage,
  isCurrentUserReady,
  handleUpdateState,
  setNeedsProof,
  canUsePasskeysHere,
  openPasskeyView,
  refreshStatus,
  status,
}: SecurityOverviewViewProps) {
  const {
    isMfaAvailable,
    isMfaEnabled,
    isMfaSatisfied,
    canAddPasskeyHere,
    hasAuthenticator,
    addedDate,
    hasOnlyPasskeys,
    hasPasskeys,
    needsRecentProof,
    passkeysItems,
    hasRecoveryCodes,
    remaining,
    recoveryCodeTotal,
    isLowOnRecoveryCodes,
  } = status;
  return (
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
  );
}
