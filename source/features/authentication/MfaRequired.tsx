import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { MfaProofForm } from "./MfaProofForm.tsx";
import {
  MfaRecoveryCodesPanel,
  MfaRecoveryCodesSetupPanel,
} from "../account/MfaRecoveryCodesPanel.tsx";
import { MfaMethodChooser } from "./MfaMethodChooser.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { requestMfaEndpoint } from "./requestMfaEndpoint.ts";
import {
  isPasskeySupported,
  getMfaErrorMessage,
  getUsablePasskeys,
} from "./MfaVerificationForm.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { MfaRequiredIntroPanel } from "./MfaRequiredIntroPanel.tsx";
import { MfaRequiredVerifyPanel } from "./MfaRequiredVerifyPanel.tsx";
import { MfaRecoveryCodesLeftPanel } from "./MfaRecoveryCodesLeftPanel.tsx";
import { MfaLogOutRow } from "./MfaLogOutRow.tsx";

function MfaRequiredHeading({ workspaceName }: { workspaceName: string }) {
  if (!workspaceName) {
    return <Trans id="Your workspace requires two-factor authentication" />;
  }
  return (
    <Trans
      id="{workspaceName} requires two-factor authentication"
      values={{
        workspaceName,
      }}
    />
  );
}

interface MfaRequiredProps {
  requirement: Record<string, any> | null | undefined;
  workspaceName: string;
  onLogout: () => void;
  logoutClearsLocalData?: boolean;
}

export function MfaRequired({
  requirement,
  workspaceName,
  onLogout,
  logoutClearsLocalData = false,
}: MfaRequiredProps) {
  const { _: translate } = useLingui();
  const mustVerify = requirement?.state === "verify_required";
  const [step, setStep] = useState(mustVerify ? "verify" : "intro");
  const [codes, setCodes] = useState<any>(null);
  const [entryName, setEntryName] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remainingCodes, setRemainingCodes] = useState<any>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [mfaStatus, setMfaStatus] = useState<any>(null);
  const [statusUnavailable, setStatusUnavailable] = useState(false);
  const [passkeysSupported, setPasskeysSupported] = useState(false);
  useEffect(() => {
    setIsOpen(true);
  }, []);
  const loadMfaStatus = async () => {
    setStatusUnavailable(false);
    const { ok, json } = await requestMfaEndpoint({
      path: "",
      method: "GET",
    });
    if (ok) {
      setMfaStatus(json);
    } else {
      setStatusUnavailable(true);
    }
  };
  useMountEffect(() => {
    setPasskeysSupported(isPasskeySupported());
    loadMfaStatus();
  });
  const hasTotp = !!mfaStatus?.totp;
  const canUsePasskey =
    passkeysSupported && (statusUnavailable || getUsablePasskeys(mfaStatus).length > 0);
  const passkeyIsOnAnotherDevice =
    !!mfaStatus && !hasTotp && (mfaStatus.passkeys?.items || []).length > 0 && !canUsePasskey;
  const canAddPasskeyHere = passkeysSupported && !!mfaStatus?.passkeys?.canAddHere;
  const hasLoadedStatus = !!mfaStatus || statusUnavailable;
  const showRecoveryCodes = ({ codes, name }: { codes: any; name: string | null }) => {
    if (codes) {
      setEntryName(name);
      setCodes(codes);
      setStep("codes");
    } else reloadPage();
  };
  const reloadPage = () => {
    setIsBusy(true);
    window.location.reload();
  };
  const signOut = async () => {
    if (
      !logoutClearsLocalData ||
      window.confirm(
        translate(
          "Logging out clears all local data on this device, including chats and drafts that haven't synced. Log out anyway?",
        ),
      )
    ) {
      setIsSigningOut(true);
      await onLogout();
    }
  };
  const verifyProof = async (body: { method: string; credential: any } | undefined) => {
    setIsVerifying(true);
    setError(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "/verify",
      body,
    });
    if (!ok) {
      setError(
        getMfaErrorMessage({
          json,
          method: body!.method,
        }),
      );
      setIsVerifying(false);
      return;
    }
    if (typeof json.recoveryCodesRemaining == "number") {
      setIsVerifying(false);
      setRemainingCodes(json.recoveryCodesRemaining);
      setStep("codesLeft");
      return;
    }
    reloadPage();
  };
  const workspaceLabel = workspaceName || "TypingMind";
  const activeMethod =
    selectedMethod ||
    (canUsePasskey ? "passkey" : hasTotp || statusUnavailable ? "totp" : "recovery_code");
  return (
    <div
      data-element-id="mfa-required-screen"
      className="bg-slate-50 min-h-[100svh] dark:bg-slate-950"
    >
      <AppDialog
        data-element-id="mfa-required-dialog"
        size="lg"
        open={isOpen}
        setOpen={() => {}}
        showCloseButton={false}
      >
        {step === "intro" ? (
          <MfaRequiredIntroPanel
            heading={<MfaRequiredHeading workspaceName={workspaceName} />}
            workspaceLabel={workspaceLabel}
            canAddPasskeyHere={canAddPasskeyHere}
            hasLoadedStatus={hasLoadedStatus}
            onSetUp={() => setStep(canAddPasskeyHere ? "choose" : "setup")}
            logOutRow={<MfaLogOutRow isSigningOut={isSigningOut} onLogOut={signOut} />}
          />
        ) : null}
        {step === "choose" ? (
          <MfaMethodChooser
            inDialog={true}
            passkeyDomain={mfaStatus?.passkeys?.domainHere}
            cancelLabel={translate("Back")}
            onCancel={() => setStep("intro")}
            onChoose={(method) => setStep(method === "passkey" ? "firstPasskey" : "setup")}
          />
        ) : null}
        {step === "setup" ? (
          <MfaRecoveryCodesSetupPanel
            inDialog={true}
            onCancel={() => setStep("intro")}
            onConfirmed={({ recoveryCodes, entryName }) =>
              showRecoveryCodes({
                codes: recoveryCodes,
                name: entryName,
              })
            }
          />
        ) : null}
        {step === "firstPasskey" ? (
          <MfaProofForm
            inDialog={true}
            isFirstFactor={true}
            domain={mfaStatus?.passkeys?.domainHere}
            needsCode={false}
            onCancel={() => setStep("intro")}
            onAdded={({ recoveryCodes }) =>
              showRecoveryCodes({
                codes: recoveryCodes,
                name: null,
              })
            }
          />
        ) : null}
        {step === "codes" && codes ? (
          <MfaRecoveryCodesPanel
            inDialog={true}
            codes={codes}
            entryName={entryName}
            onDone={reloadPage}
          />
        ) : null}
        {step === "verify" ? (
          <MfaRequiredVerifyPanel
            heading={<MfaRequiredHeading workspaceName={workspaceName} />}
            workspaceLabel={workspaceLabel}
            activeMethod={activeMethod}
            hasLoadedStatus={hasLoadedStatus}
            hasAuthenticator={hasTotp || statusUnavailable}
            canUsePasskey={canUsePasskey}
            passkeysSupported={passkeysSupported}
            passkeyIsOnAnotherDevice={passkeyIsOnAnotherDevice}
            onMethodChange={setSelectedMethod}
            onVerify={verifyProof}
            isLoading={isVerifying || isBusy}
            error={error}
            logOutRow={<MfaLogOutRow isSigningOut={isSigningOut} onLogOut={signOut} />}
          />
        ) : null}
        {step === "codesLeft" ? (
          <MfaRecoveryCodesLeftPanel
            remainingCodes={remainingCodes}
            isLoading={isBusy}
            onContinue={reloadPage}
          />
        ) : null}
      </AppDialog>
    </div>
  );
}
