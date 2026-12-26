import { MfaMethodChooser } from "../../authentication/MfaMethodChooser.jsx";
import { MfaRecoveryCodesSetupPanel } from "../MfaRecoveryCodesPanel.jsx";
import { MfaProofForm } from "../../authentication/MfaProofForm.jsx";
import { nextRequestID } from "../recoveryCodesRequestState.ts";

/** The steps for adding a sign-in method: choosing one, an authenticator app, a first passkey or another passkey. */
export function MfaSetupViews({
  activeView,
  cancelSetup,
  handleConfirmingChange,
  finishSetup,
  translate,
  setIsPanelBusy,
  json,
  requestIDRef,
  deliverSetupCodes,
  status,
  requests,
}) {
  const { domainHere, needsRecentProof, canUsePasskey, hasAuthenticator } = status;
  const { showOverview, handleUpdateState, showOverviewWithMessage } = requests;
  return (
    <>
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
    </>
  );
}
