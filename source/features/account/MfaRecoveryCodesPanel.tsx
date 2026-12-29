import { type ComponentProps, type MouseEvent, useEffect, useState } from "react";

import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import { AuthenticatorSetupStep } from "./AuthenticatorSetupStep.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { DownloadIcon } from "../../shared/icons/DownloadIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { DialogSectionHeading } from "../../shared/ui/DialogSectionHeading.tsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";

import { requestMfaEndpoint } from "../authentication/requestMfaEndpoint.ts";
import {
  formatRecoveryCodesText,
  getMfaErrorMessage,
  MfaCodeForm,
} from "../authentication/MfaVerificationForm.tsx";
import { MfaProofFields } from "./MfaProofFields.tsx";

import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.tsx";
import { SmallClipboardIcon } from "./ui/SmallClipboardIcon.tsx";

interface MfaRecoveryCodesPanelProps {
  codes: any[];
  entryName: string | null;
  onDone: (event: MouseEvent<any>) => void;
  finishing?: boolean;
  inDialog?: boolean;
}

export function MfaRecoveryCodesPanel({
  codes,
  entryName,
  onDone,
  finishing = false,
  inDialog = false,
}: MfaRecoveryCodesPanelProps) {
  const { _: translate } = useLingui();
  const formattedRecoveryCodesText = formatRecoveryCodesText({
    entryName,
    codes,
  });
  const copyRecoveryCodes = async () => {
    try {
      await navigator.clipboard.writeText(formattedRecoveryCodesText);
      toast.success(translate("Recovery codes copied."));
    } catch (error) {
      console.error(error);
      toast.error(translate("Couldn't copy the codes. Download them instead."));
    }
  };
  return (
    <div className="flex flex-col" data-element-id="mfa-recovery-codes-panel">
      <div className="space-y-0.5 mb-5">
        <DialogSectionHeading inDialog={inDialog}>
          <Trans id="Save your recovery codes" />
        </DialogSectionHeading>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          <Trans id="If you can't use your passkey or authenticator app, each code lets you log in once. Keep them somewhere safe, such as a password manager. You won't see them again." />
        </p>
      </div>
      <MfaRecoveryCodesList
        data-element-id="mfa-recovery-codes-list"
        aria-label={translate("Recovery codes")}
      >
        {codes.map((code) => (
          <li
            data-element-id="mfa-recovery-code-item"
            data-element-key={code}
            className="break-all"
            key={code}
          >
            {code}
          </li>
        ))}
      </MfaRecoveryCodesList>
      <div className="flex flex-col mt-5 gap-2 sm:flex-row sm:items-center">
        <div className="flex gap-2">
          <ThemedButton
            data-element-id="mfa-recovery-codes-download-button"
            theme="light-slate"
            className="grow sm:grow-0"
            onClick={() => {
              const blob = new Blob([formattedRecoveryCodesText], {
                type: "text/plain",
              });
              const accountName = (entryName || "")
                .replace(/^TypingMind \((.*)\)$/, "$1")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");
              downloadBlob({
                blob,
                fileName: accountName
                  ? `typingmind-${accountName}-recovery-codes.txt`
                  : "typingmind-recovery-codes.txt",
              });
            }}
          >
            <DownloadIcon className="w-4 h-4 shrink-0" />
            <Trans id="Download" />
          </ThemedButton>
          <ThemedButton
            data-element-id="mfa-recovery-codes-copy-button"
            theme="light-slate"
            className="grow sm:grow-0"
            onClick={copyRecoveryCodes}
          >
            <SmallClipboardIcon />
            <Trans id="Copy" />
          </ThemedButton>
        </div>
        <ThemedButton
          data-element-id="mfa-recovery-codes-done-button"
          className="sm:ms-auto"
          disabled={finishing}
          onClick={onDone}
        >
          {finishing ? <LoadingSpinner /> : null}
          <Trans id="I saved them" />
        </ThemedButton>
      </div>
    </div>
  );
}

function getAccountNameFromTotpURL(url: string | URL) {
  try {
    return (
      decodeURIComponent(new URL(url).pathname.replace(/^\/+totp\//, "").replace(/^\//, "")).split(
        ":",
      )[0] || null
    );
  } catch (error) {
    return null;
  }
}

interface MfaRecoveryCodesSetupPanelProps {
  onConfirmed: (value: { recoveryCodes: any; entryName: string | null }) => void;
  onCancel: (event: MouseEvent<any>) => void;
  onConfirmingChange?: (isConfirming: boolean) => void;
  inDialog?: boolean;
  isSecondFactor?: boolean;
  needsProof?: boolean;
  canUsePasskeyProof?: boolean;
}

export function MfaRecoveryCodesSetupPanel({
  onConfirmed,
  onCancel,
  onConfirmingChange,
  inDialog = false,
  isSecondFactor = false,
  needsProof = false,
  canUsePasskeyProof = false,
}: MfaRecoveryCodesSetupPanelProps) {
  const { _: translate } = useLingui();
  const [setupStep, setSetupStep] = useState(needsProof ? "proof" : "scan");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [setupDetails, setSetupDetails] = useState<any>(null);
  const [qrCodeURL, setQrCodeURL] = useState<any>(null);
  const [isStarting, setIsStarting] = useState(!needsProof);
  const [mfaErrorMessage, setMfaErrorMessage] = useState<string | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [isSetupExpired, setIsSetupExpired] = useState(false);
  const [hasQRCodeFailed, setHasQRCodeFailed] = useState(false);
  const requestNewCodes = async (mfaProof?: any) => {
    if (needsProof && !mfaProof) {
      setSetupStep("proof");
      setError(null);
      return;
    }
    setIsStarting(true);
    setMfaErrorMessage(null);
    setRequestError(null);
    setIsSetupExpired(false);
    setQrCodeURL(null);
    setHasQRCodeFailed(false);
    const { ok, json } = await requestMfaEndpoint({
      path: "/totp/setup",
      body: mfaProof || undefined,
    });
    if (ok) {
      setSetupDetails(json);
      setSetupStep("scan");
      setIsStarting(false);
      return true;
    }
    if (mfaProof) {
      setError(
        getMfaErrorMessage({
          json,
          method: mfaProof.method,
        }),
      );
    } else if (json?.error === "code_required") {
      setSetupStep("proof");
    } else {
      setMfaErrorMessage(
        getMfaErrorMessage({
          json,
        }),
      );
    }
    setIsStarting(false);
    return false;
  };
  const handleSubmit = async (mfaProof: { confirmRotation: boolean }) => {
    setLoading(true);
    setError(null);
    await requestNewCodes(mfaProof);
    setLoading(false);
  };
  useMountEffect(() => {
    if (!needsProof) {
      requestNewCodes();
    }
  });
  useEffect(() => {
    if (!setupDetails?.otpauthURL) return;
    let isCancelled = false;
    import("qrcode")
      .then(({ default: qrCode }) =>
        qrCode.toDataURL(setupDetails.otpauthURL, {
          errorCorrectionLevel: "M",
          margin: 2,
          width: 320,
        }),
      )
      .then((result) => {
        if (!isCancelled) {
          setQrCodeURL(result);
        }
      })
      .catch((error) => {
        console.error(error);
        if (!isCancelled) {
          setHasQRCodeFailed(true);
        }
      });
    return () => {
      isCancelled = true;
    };
  }, [setupDetails?.otpauthURL]);
  const handleConfirmingChange = (confirming: boolean) => {
    setIsConfirming(confirming);
    onConfirmingChange?.(confirming);
  };
  const confirmAuthenticatorCode = async ({ code }: { code?: string }) => {
    handleConfirmingChange(true);
    setRequestError(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "/totp/confirm",
      body: {
        code,
      },
    });
    if (!ok) {
      setRequestError(
        getMfaErrorMessage({
          json,
          method: "totp",
        }),
      );
      setIsSetupExpired(json?.error === "setup_expired");
      handleConfirmingChange(false);
      return;
    }
    onConfirmed({
      recoveryCodes: json.recoveryCodes || null,
      entryName: getAccountNameFromTotpURL(setupDetails.otpauthURL),
    });
  };
  const copySetupSecret = async () => {
    try {
      await navigator.clipboard.writeText(setupDetails.secret);
      toast.success(translate("Setup key copied."));
    } catch (error) {
      console.error(error);
      toast.error(translate("Couldn't copy the key. Select it and copy it yourself."));
    }
  };
  return (
    <div className="flex flex-col" data-element-id="mfa-setup-panel">
      <div className="space-y-0.5 mb-5">
        <DialogSectionHeading inDialog={inDialog}>
          {isSecondFactor ? (
            <Trans id="Add an authenticator app" />
          ) : (
            <Trans id="Set up an authenticator app" />
          )}
        </DialogSectionHeading>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {setupStep === "proof" ? (
            <Trans id="Confirm it's you before you add an authenticator app." />
          ) : (
            <Trans id="Scan this QR code with an authenticator app on your phone, such as Google Authenticator, Microsoft Authenticator or 1Password." />
          )}
        </p>
      </div>
      {setupStep === "proof" ? (
        <MfaProofFields
          data-element-id="mfa-setup-proof-form"
          submitLabel={translate("Continue")}
          hasAuthenticator={false}
          canUsePasskey={canUsePasskeyProof}
          onSubmit={handleSubmit}
          onCancel={onCancel}
          loading={loading}
          error={error}
        />
      ) : null}
      {setupStep === "proof" ? null : mfaErrorMessage ? (
        <WarningAlert tone="error">
          <div className="min-w-0 flex-1">
            <div>{mfaErrorMessage}</div>
            <div className="flex mt-2 gap-2">
              <ThemedButton
                data-element-id="mfa-setup-retry-button"
                size="compact"
                theme="light-slate"
                onClick={() => requestNewCodes()}
              >
                <Trans id="Try again" />
              </ThemedButton>
              <ThemedButton
                data-element-id="mfa-setup-cancel-button"
                size="compact"
                theme="transparent"
                onClick={onCancel}
              >
                <Trans id="Cancel" />
              </ThemedButton>
            </div>
          </div>
        </WarningAlert>
      ) : (
        <>
          <AuthenticatorSetupStep
            qrCodeURL={qrCodeURL}
            isStarting={isStarting}
            hasQRCodeFailed={hasQRCodeFailed}
            setupDetails={setupDetails}
            copySetupSecret={copySetupSecret}
          />
          <div className="mt-5">
            <MfaCodeForm
              data-element-id="mfa-setup-form"
              allowRecoveryCode={false}
              submitLabel={
                isSecondFactor ? translate("Add authenticator app") : translate("Turn on 2FA")
              }
              onSubmit={confirmAuthenticatorCode}
              onCancel={onCancel}
              loading={isConfirming || isStarting}
              error={requestError}
              errorAction={
                isSetupExpired ? (
                  <ThemedButton
                    data-element-id="mfa-setup-restart-button"
                    size="compact"
                    theme="light-slate"
                    onClick={() => requestNewCodes()}
                  >
                    <Trans id="Start over" />
                  </ThemedButton>
                ) : null
              }
              key={setupDetails?.secret || "loading"}
            />
          </div>
        </>
      )}
    </div>
  );
}

function MfaRecoveryCodesList(props: ComponentProps<"ol">) {
  return (
    <ol
      className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 rounded-xl bg-slate-50 dark:bg-white/5 p-4 font-mono text-sm text-slate-900 dark:text-white"
      {...props}
    />
  );
}
