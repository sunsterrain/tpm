import { Box } from "../../shared/ui/Box.tsx";
import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import { AuthenticatorSetupStep } from "./AuthenticatorSetupStep.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { DownloadIcon } from "../../shared/icons/DownloadIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { DialogSectionHeading } from "../../shared/ui/DialogSectionHeading.tsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";

import { MutedText } from "../../shared/ui/MutedText.tsx";
import { requestMfaEndpoint } from "../authentication/requestMfaEndpoint.ts";
import {
  formatRecoveryCodesText,
  getMfaErrorMessage,
  MfaCodeForm,
} from "../authentication/MfaVerificationForm.tsx";
import { MfaProofFields } from "./MfaProofFields.tsx";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";

import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.tsx";
import { SmallClipboardIcon } from "./ui/SmallClipboardIcon.tsx";
import { DownloadColumn, MfaRecoveryCodesList } from "./MfaRecoveryCodesPanelElements.tsx";
import type { MouseEvent } from "react";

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
  const { _ } = useLingui();
  const formattedRecoveryCodesText = formatRecoveryCodesText({
    entryName,
    codes,
  });
  const copyRecoveryCodes = async () => {
    try {
      await navigator.clipboard.writeText(formattedRecoveryCodesText);
      toast.success(
        _({
          id: "4bDV-F" /* Recovery codes copied. */,
        }),
      );
    } catch (error) {
      console.error(error);
      toast.error(
        _({
          id: "O7fbjc" /* Couldn't copy the codes. Download them instead. */,
        }),
      );
    }
  };
  return (
    <Column data-element-id="mfa-recovery-codes-panel">
      <Stack space="0.5" mb="5">
        <DialogSectionHeading inDialog={inDialog}>
          <Trans id="LFV6Vh" /* Save your recovery codes */ />
        </DialogSectionHeading>
        <MutedText as="p">
          <Trans
            id="Atj50G" /* If you can't use your passkey or authenticator app, each code lets you log in once. Keep t... */
          />
        </MutedText>
      </Stack>
      <MfaRecoveryCodesList
        data-element-id="mfa-recovery-codes-list"
        aria-label={_({
          id: "x5rgeJ" /* Recovery codes */,
        })}
      >
        {codes.map((code) => (
          <Box
            as="li"
            data-element-id="mfa-recovery-code-item"
            data-element-key={code}
            breakAll
            key={code}
          >
            {code}
          </Box>
        ))}
      </MfaRecoveryCodesList>
      <DownloadColumn>
        <Row gap="2" align="none">
          <ThemedButton
            data-element-id="mfa-recovery-codes-download-button"
            theme="light-slate"
            grow="fill"
            className="sm:grow-0"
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
            <DownloadIcon size="4" noShrink />
            <Trans id="mzI_c-" /* Download */ />
          </ThemedButton>
          <ThemedButton
            data-element-id="mfa-recovery-codes-copy-button"
            theme="light-slate"
            grow="fill"
            className="sm:grow-0"
            onClick={copyRecoveryCodes}
          >
            <SmallClipboardIcon />
            <Trans id="he3ygx" /* Copy */ />
          </ThemedButton>
        </Row>
        <ThemedButton
          data-element-id="mfa-recovery-codes-done-button"
          className="sm:ms-auto"
          disabled={finishing}
          onClick={onDone}
        >
          {finishing ? <LoadingSpinner /> : null}
          <Trans id="fPORJ6" /* I saved them */ />
        </ThemedButton>
      </DownloadColumn>
    </Column>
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
  const { _ } = useLingui();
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
      toast.success(
        _({
          id: "D7ndAq" /* Setup key copied. */,
        }),
      );
    } catch (error) {
      console.error(error);
      toast.error(
        _({
          id: "jmfGSu" /* Couldn't copy the key. Select it and copy it yourself. */,
        }),
      );
    }
  };
  return (
    <Column data-element-id="mfa-setup-panel">
      <Stack space="0.5" mb="5">
        <DialogSectionHeading inDialog={inDialog}>
          {isSecondFactor ? (
            <Trans id="ULm7Fz" /* Add an authenticator app */ />
          ) : (
            <Trans id="gHXLSB" /* Set up an authenticator app */ />
          )}
        </DialogSectionHeading>
        <MutedText as="p">
          {setupStep === "proof" ? (
            <Trans id="bQXkWP" /* Confirm it's you before you add an authenticator app. */ />
          ) : (
            <Trans
              id="T2RepC" /* Scan this QR code with an authenticator app on your phone, such as Google Authenticator, M... */
            />
          )}
        </MutedText>
      </Stack>
      {setupStep === "proof" ? (
        <MfaProofFields
          data-element-id="mfa-setup-proof-form"
          submitLabel={_({
            id: "xGVfLh" /* Continue */,
          })}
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
          <Stack minZero grow>
            <div>{mfaErrorMessage}</div>
            <Row mt="2" gap="2" align="none">
              <ThemedButton
                data-element-id="mfa-setup-retry-button"
                size="compact"
                theme="light-slate"
                onClick={() => requestNewCodes()}
              >
                <Trans id="KDw4GX" /* Try again */ />
              </ThemedButton>
              <ThemedButton
                data-element-id="mfa-setup-cancel-button"
                size="compact"
                theme="transparent"
                onClick={onCancel}
              >
                <Trans id="dEgA5A" /* Cancel */ />
              </ThemedButton>
            </Row>
          </Stack>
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
          <Stack mt="5">
            <MfaCodeForm
              data-element-id="mfa-setup-form"
              allowRecoveryCode={false}
              submitLabel={
                isSecondFactor
                  ? _({
                      id: "axoxGF" /* Add authenticator app */,
                    })
                  : _({
                      id: "Mdgmj2" /* Turn on 2FA */,
                    })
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
                    <Trans id="i88wdJ" /* Start over */ />
                  </ThemedButton>
                ) : null
              }
              key={setupDetails?.secret || "loading"}
            />
          </Stack>
        </>
      )}
    </Column>
  );
}
