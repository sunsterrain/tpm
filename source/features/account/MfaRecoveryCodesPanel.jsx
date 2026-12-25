import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { DownloadIcon } from "../../shared/icons/DownloadIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { DialogSectionHeading } from "../../shared/ui/DialogSectionHeading.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import {
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
} from "../../shared/ui/AccountFormStyles.js";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { MutedText } from "../../shared/ui/MutedText.jsx";
import { requestMfaEndpoint } from "../authentication/requestMfaEndpoint.js";
import {
  formatRecoveryCodesText,
  getMfaErrorMessage,
  MfaCodeForm,
} from "../authentication/MfaVerificationForm.jsx";
import { MfaProofCancelButton } from "./MfaProofCancelButton.jsx";
import { useEffect, useState } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.jsx";
import { SmallClipboardIcon } from "../../shared/ui/icons/SmallClipboardIcon.jsx";
import {
  DownloadColumn,
  ManualKeyRow,
  MfaRecoveryCodesListol,
  MfaSetupKeyCodeText,
  QrCodeErrorText,
  QrCodeFrame,
  RecoveryCodesColumn,
  SetupKeySection,
} from "./MfaRecoveryCodesPanelElements.jsx";

export function MfaRecoveryCodesPanel({
  codes,
  entryName,
  onDone,
  finishing = false,
  inDialog = false,
}) {
  const { _ } = useLingui();
  const formatRecoveryCodesTextResult = formatRecoveryCodesText({
    entryName,
    codes,
  });
  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(formatRecoveryCodesTextResult);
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
      <MfaRecoveryCodesListol
        data-element-id="mfa-recovery-codes-list"
        aria-label={_({
          id: "x5rgeJ" /* Recovery codes */,
        })}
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
      </MfaRecoveryCodesListol>
      <DownloadColumn>
        <Row gap="2" align="none">
          <ThemedButton
            data-element-id="mfa-recovery-codes-download-button"
            theme="light-slate"
            grow="fill"
            className="sm:grow-0"
            onClick={() => {
              const blob = new Blob([formatRecoveryCodesTextResult], {
                type: "text/plain",
              });
              const objectUrl = URL.createObjectURL(blob);
              const element = document.createElement("a");
              element.href = objectUrl;
              const replaced = (entryName || "")
                .replace(/^TypingMind \((.*)\)$/, "$1")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");
              element.download = replaced
                ? `typingmind-${replaced}-recovery-codes.txt`
                : "typingmind-recovery-codes.txt";
              document.body.appendChild(element);
              element.click();
              element.remove();
              URL.revokeObjectURL(objectUrl);
            }}
          >
            <DownloadIcon className="h-4 w-4 shrink-0" />
            <Trans id="mzI_c-" /* Download */ />
          </ThemedButton>
          <ThemedButton
            data-element-id="mfa-recovery-codes-copy-button"
            theme="light-slate"
            grow="fill"
            className="sm:grow-0"
            onClick={handleClick}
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

function getAccountNameFromTotpURL(url) {
  try {
    return (
      decodeURIComponent(
        new URL(url).pathname.replace(/^\/+totp\//, "").replace(/^\//, ""),
      ).split(":")[0] || null
    );
  } catch (error) {
    return null;
  }
}

export function MfaRecoveryCodesSetupPanel({
  onConfirmed,
  onCancel,
  onConfirmingChange,
  inDialog = false,
  isSecondFactor = false,
  needsProof = false,
  canUsePasskeyProof = false,
}) {
  const { _ } = useLingui();
  const [setupStep, setSetupStep] = useState(needsProof ? "proof" : "scan");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [json2, setJson] = useState(null);
  const [src, setSrc] = useState(null);
  const [isStarting, setIsStarting] = useState(!needsProof);
  const [mfaErrorMessage, setMfaErrorMessage] = useState(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const [requestError, setRequestError] = useState(null);
  const [isSetupExpired, setIsSetupExpired] = useState(false);
  const [hasQRCodeFailed, setHasQRCodeFailed] = useState(false);
  const handleThemedButtonClick = async (mfaProof) => {
    if (needsProof && !mfaProof) {
      setSetupStep("proof");
      setError(null);
      return;
    }
    setIsStarting(true);
    setMfaErrorMessage(null);
    setRequestError(null);
    setIsSetupExpired(false);
    setSrc(null);
    setHasQRCodeFailed(false);
    const { ok, json } = await requestMfaEndpoint({
      path: "/totp/setup",
      body: mfaProof || undefined,
    });
    if (ok) {
      setJson(json);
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
  const handleSubmit = async (mfaProof) => {
    setLoading(true);
    setError(null);
    await handleThemedButtonClick(mfaProof);
    setLoading(false);
  };
  useMountEffect(() => {
    if (!needsProof) {
      handleThemedButtonClick();
    }
  });
  useEffect(() => {
    if (!json2?.otpauthURL) return;
    let isCancelled = false;
    import("qrcode")
      .then(({ default: default2 }) =>
        default2.toDataURL(json2.otpauthURL, {
          errorCorrectionLevel: "M",
          margin: 2,
          width: 320,
        }),
      )
      .then((result) => {
        if (!isCancelled) {
          setSrc(result);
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
  }, [json2?.otpauthURL]);
  const handleConfirmingChange = (confirming) => {
    setIsConfirming(confirming);
    onConfirmingChange?.(confirming);
  };
  const handleSubmit2 = async ({ code }) => {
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
      entryName: getAccountNameFromTotpURL(json2.otpauthURL),
    });
  };
  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(json2.secret);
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
            <Trans
              id="bQXkWP" /* Confirm it's you before you add an authenticator app. */
            />
          ) : (
            <Trans
              id="T2RepC" /* Scan this QR code with an authenticator app on your phone, such as Google Authenticator, M... */
            />
          )}
        </MutedText>
      </Stack>
      {setupStep === "proof" ? (
        <MfaProofCancelButton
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
        <WarningAlert className={joinClassNames(ERROR_NOTICE_CLASS)}>
          <Stack minZero grow>
            <div>{mfaErrorMessage}</div>
            <Row mt="2" gap="2" align="none">
              <ThemedButton
                data-element-id="mfa-setup-retry-button"
                size="compact"
                theme="light-slate"
                onClick={() => handleThemedButtonClick()}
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
          <RecoveryCodesColumn>
            <QrCodeFrame>
              {src && !isStarting ? (
                <img
                  src={src}
                  alt={_({
                    id: "fx_ldP" /* QR code to add TypingMind to your authenticator app */,
                  })}
                  className="h-full w-full"
                />
              ) : hasQRCodeFailed ? (
                <QrCodeErrorText>
                  <Trans
                    id="BO_nbg" /* Couldn't show the QR code. Enter the key instead. */
                  />
                </QrCodeErrorText>
              ) : (
                <LoadingSpinner />
              )}
            </QrCodeFrame>
            <SetupKeySection>
              <div>
                <FormLabel as="div">
                  <Trans id="5Onwpd" /* Setup key */ />
                </FormLabel>
                <Paragraph
                  mt="0.5"
                  className={joinClassNames(MUTED_TEXT_CLASS)}
                >
                  <Trans
                    id="SaiVRo" /* If you can't scan the QR code, enter this key in your authenticator app. */
                  />
                </Paragraph>
                <ManualKeyRow>
                  <MfaSetupKeyCodeText data-element-id="mfa-setup-key">
                    {json2?.secret
                      ? json2.secret
                          .replace(/\s/g, "")
                          .match(/.{1,4}/g)
                          ?.join(" ") || json2.secret
                      : " "}
                  </MfaSetupKeyCodeText>
                  <ThemedButton
                    data-element-id="mfa-setup-copy-key-button"
                    size="compact"
                    theme="transparent"
                    onClick={handleClick}
                    disabled={!json2?.secret}
                    aria-label={_({
                      id: "PeJVpn" /* Copy setup key */,
                    })}
                  >
                    <SmallClipboardIcon />
                  </ThemedButton>
                </ManualKeyRow>
              </div>
            </SetupKeySection>
          </RecoveryCodesColumn>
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
              onSubmit={handleSubmit2}
              onCancel={onCancel}
              loading={isConfirming || isStarting}
              error={requestError}
              errorAction={
                isSetupExpired ? (
                  <ThemedButton
                    data-element-id="mfa-setup-restart-button"
                    size="compact"
                    theme="light-slate"
                    onClick={() => handleThemedButtonClick()}
                  >
                    <Trans id="i88wdJ" /* Start over */ />
                  </ThemedButton>
                ) : null
              }
              key={json2?.secret || "loading"}
            />
          </Stack>
        </>
      )}
    </Column>
  );
}
