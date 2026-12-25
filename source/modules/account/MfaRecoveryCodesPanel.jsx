import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ClipboardIcon } from "../icons/ClipboardIcon.jsx";
import { DownloadIcon } from "../icons/DownloadIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { DialogSectionHeading } from "../ui/DialogSectionHeading.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import {
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { FormLabel } from "../components/ui/FormLabel.jsx";
import { MutedText } from "../components/ui/MutedText.jsx";
import {
  formatRecoveryCodesText,
  handlePathBody,
  getMfaErrorMessage,
  MfaCodeForm,
} from "./MfaVerificationForm.jsx";
import { MfaProofCancelButtonView } from "./MfaProofForm.jsx";
import { useEffect, useState } from "react";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { WarningAlert } from "../components/blocks/WarningAlert.jsx";
import { CodeText } from "../components/ui/CodeText.jsx";
function MfaRecoveryCodesPanel({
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
      <ol
        data-element-id="mfa-recovery-codes-list"
        aria-label={_({
          id: "x5rgeJ" /* Recovery codes */,
        })}
        className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 rounded-xl bg-slate-50 dark:bg-white/5 p-4 font-mono text-sm text-slate-900 dark:text-white"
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
      </ol>
      <Column mt="5" gap="2" responsiveRow alignSm="center">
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
            <ClipboardIcon className="h-4 w-4 shrink-0" />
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
      </Column>
    </Column>
  );
}
function MfaRecoveryCodesSetupPanel({
  onConfirmed,
  onCancel,
  onConfirmingChange,
  inDialog = false,
  isSecondFactor = false,
  needsProof = false,
  canUsePasskeyProof = false,
}) {
  let secret;
  const { _ } = useLingui();
  const [state, setState] = useState(needsProof ? "proof" : "scan");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [json2, setJson2] = useState(null);
  const [src, setSrc] = useState(null);
  const [isStarting, setIsStarting] = useState(!needsProof);
  const [mfaErrorMessage, setMfaErrorMessage] = useState(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const [requestError, setError2] = useState(null);
  const [isSetupExpired, setIsSetupExpired] = useState(false);
  const [hasQRCodeFailed, setHasQRCodeFailed] = useState(false);
  const handleThemedButtonClick = async (mfaProof) => {
    if (needsProof && !mfaProof) {
      setState("proof");
      setError(null);
      return;
    }
    setIsStarting(true);
    setMfaErrorMessage(null);
    setError2(null);
    setIsSetupExpired(false);
    setSrc(null);
    setHasQRCodeFailed(false);
    const { ok, json } = await handlePathBody({
      path: "/totp/setup",
      body: mfaProof || undefined,
    });
    return ok
      ? (setJson2(json), setState("scan"), setIsStarting(false), true)
      : (mfaProof
          ? setError(
              getMfaErrorMessage({
                json,
                method: mfaProof.method,
              }),
            )
          : json?.error === "code_required"
            ? setState("proof")
            : setMfaErrorMessage(
                getMfaErrorMessage({
                  json,
                }),
              ),
        setIsStarting(false),
        false);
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
    setError2(null);
    const { ok, json } = await handlePathBody({
      path: "/totp/confirm",
      body: {
        code,
      },
    });
    if (!ok) {
      setError2(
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
      entryName: (function (url) {
        try {
          return (
            decodeURIComponent(
              new URL(url).pathname
                .replace(/^\/+totp\//, "")
                .replace(/^\//, ""),
            ).split(":")[0] || null
          );
        } catch (error) {
          return null;
        }
      })(json2.otpauthURL),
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
          {state === "proof" ? (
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
      {state === "proof" ? (
        <MfaProofCancelButtonView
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
      {state === "proof" ? null : mfaErrorMessage ? (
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
          <Column
            align="center"
            gap="3"
            responsiveRow
            className="sm:items-start"
            gapSm="5"
          >
            <Stack
              line="slateGlass"
              layout="row"
              align="center"
              justify="center"
              noShrink
              padding="1"
              rounded="xl"
              bordered
              fill="white"
              w="40"
              className="h-40"
            >
              {src && !isStarting ? (
                <img
                  src={src}
                  alt={_({
                    id: "fx_ldP" /* QR code to add TypingMind to your authenticator app */,
                  })}
                  className="h-full w-full"
                />
              ) : hasQRCodeFailed ? (
                <Paragraph
                  px="2"
                  layout="center"
                  scale="xs"
                  tone="captionSlate"
                >
                  <Trans
                    id="BO_nbg" /* Couldn't show the QR code. Enter the key instead. */
                  />
                </Paragraph>
              ) : (
                <LoadingSpinner />
              )}
            </Stack>
            <Stack minZero grow space="3" textSize="sm">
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
                <Row
                  mt="1.5"
                  gap="2"
                  rounded="xl"
                  fill="slateMist"
                  py="1"
                  extraClassName="ps-3 pe-1 dark:bg-white/10"
                >
                  <CodeText
                    data-element-id="mfa-setup-key"
                    tone="strong"
                    scale="sm"
                    minZero
                    grow
                    breakWords
                    mono
                    className="min-h-[2.5rem]"
                  >
                    {json2?.secret
                      ? ((secret = json2.secret),
                        secret
                          .replace(/\s/g, "")
                          .match(/.{1,4}/g)
                          ?.join(" ") || secret)
                      : " "}
                  </CodeText>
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
                    <ClipboardIcon className="h-4 w-4 shrink-0" />
                  </ThemedButton>
                </Row>
              </div>
            </Stack>
          </Column>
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
export { MfaRecoveryCodesPanel };
export { MfaRecoveryCodesSetupPanel };
