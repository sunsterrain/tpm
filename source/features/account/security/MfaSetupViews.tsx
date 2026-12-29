import type { Translate } from "../../../shared/types";
import { MfaMethodChooser } from "../../authentication/MfaMethodChooser.tsx";
import { MfaRecoveryCodesSetupPanel } from "../MfaRecoveryCodesPanel.tsx";
import { MfaProofForm } from "../../authentication/MfaProofForm.tsx";
import { nextRequestID } from "../recoveryCodesRequestState.ts";
import type { describeSecurityStatus } from "../securityStatus.ts";
import type { useSecurityRequests } from "../useSecurityRequests.ts";
import type { Dispatch, MouseEvent, RefObject, SetStateAction } from "react";

interface MfaSetupViewsProps {
  activeView: string;
  cancelSetup: (event: MouseEvent<any>) => void;
  handleConfirmingChange: (isConfirming: boolean) => void;
  finishSetup: (value: any) => void;
  translate: Translate;
  setIsPanelBusy: Dispatch<SetStateAction<boolean>>;
  json: any;
  requestIDRef: RefObject<number>;
  deliverSetupCodes: (value: { codes: any; name: null }) => void;
  status: ReturnType<typeof describeSecurityStatus>;
  requests: ReturnType<typeof useSecurityRequests>;
}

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
}: MfaSetupViewsProps) {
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
