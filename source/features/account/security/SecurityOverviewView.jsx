import { SecurityOverview } from "./SecurityOverview.jsx";
import { AuthenticatorRow } from "./AuthenticatorRow.jsx";
import { PasskeyManagement } from "../PasskeyManagement.jsx";
import { RecoveryCodesStatusRow } from "./RecoveryCodesStatusRow.jsx";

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
}) {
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
