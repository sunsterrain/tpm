import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ClipboardIcon } from "../icons/ClipboardIcon.jsx";
import { DownloadIcon } from "../icons/DownloadIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { DialogSectionHeading } from "../ui/DialogSectionHeading.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import {
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
  FIELD_LABEL_CLASS,
} from "../ui/AccountFormStyles.jsx";
import {
  formatRecoveryCodesText,
  handlePathBody,
  getMfaErrorMessage,
} from "./MfaVerificationForm.jsx";
import { MfaCodeForm } from "./MfaVerificationForm.jsx";
import { MfaProofCancelButtonView } from "./MfaProofForm.jsx";
import * as React from "react";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
function MfaRecoveryCodesPanel({
  codes,
  entryName,
  onDone,
  finishing = false,
  inDialog = false,
}) {
  let { _: _ } = useLingui(),
    formatRecoveryCodesTextResult = formatRecoveryCodesText({
      entryName,
      codes,
    }),
    handleClick = async () => {
      try {
        await navigator.clipboard.writeText(formatRecoveryCodesTextResult);
        toast.success(
          _({
            id: "4bDV-F",
          }),
        );
      } catch (error) {
        console.error(error);
        toast.error(
          _({
            id: "O7fbjc",
          }),
        );
      }
    };
  return (
    <Stack data-element-id="mfa-recovery-codes-panel" layout="column">
      <Stack space="0.5" mb="5">
        <DialogSectionHeading inDialog={inDialog}>
          <Trans id="LFV6Vh" />
        </DialogSectionHeading>
        <p className={MUTED_TEXT_CLASS}>
          <Trans id="Atj50G" />
        </p>
      </Stack>
      <ol
        data-element-id="mfa-recovery-codes-list"
        aria-label={_({
          id: "x5rgeJ",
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
      <Stack
        mt="5"
        layout="column"
        gap="2"
        responsiveRow
        className="sm:items-center"
      >
        <Stack layout="row" gap="2">
          <ThemedButton
            data-element-id="mfa-recovery-codes-download-button"
            theme="light-slate"
            className="grow sm:grow-0"
            onClick={() => {
              let blob = new Blob([formatRecoveryCodesTextResult], {
                  type: "text/plain",
                }),
                objectUrl = URL.createObjectURL(blob),
                element = document.createElement("a");
              element.href = objectUrl;
              let replaced = (entryName || "")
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
            <Trans id="mzI_c-" />
          </ThemedButton>
          <ThemedButton
            data-element-id="mfa-recovery-codes-copy-button"
            theme="light-slate"
            className="grow sm:grow-0"
            onClick={handleClick}
          >
            <ClipboardIcon className="h-4 w-4 shrink-0" />
            <Trans id="he3ygx" />
          </ThemedButton>
        </Stack>
        <ThemedButton
          data-element-id="mfa-recovery-codes-done-button"
          className="sm:ms-auto"
          disabled={finishing}
          onClick={onDone}
        >
          {finishing ? <LoadingSpinner /> : null}
          <Trans id="fPORJ6" />
        </ThemedButton>
      </Stack>
    </Stack>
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
  var text;
  let { _: _ } = useLingui(),
    [state, setState] = React.useState(needsProof ? "proof" : "scan"),
    [loading, setLoading] = React.useState(false),
    [error, setError] = React.useState(null),
    [state2, setState2] = React.useState(null),
    [src, setSrc] = React.useState(null),
    [state3, setState3] = React.useState(!needsProof),
    [state4, setState4] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [error2, setError2] = React.useState(null),
    [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false),
    callback = async (value) => {
      if (needsProof && !value) {
        setState("proof");
        setError(null);
        return;
      }
      setState3(true);
      setState4(null);
      setError2(null);
      setFlag2(false);
      setSrc(null);
      setFlag3(false);
      let { ok: ok, json } = await handlePathBody({
        path: "/totp/setup",
        body: value || undefined,
      });
      return ok
        ? (setState2(json), setState("scan"), setState3(false), true)
        : (value
            ? setError(
                getMfaErrorMessage({
                  json,
                  method: value.method,
                }),
              )
            : json?.error === "code_required"
              ? setState("proof")
              : setState4(
                  getMfaErrorMessage({
                    json,
                  }),
                ),
          setState3(false),
          false);
    },
    handleSubmit = async (value) => {
      setLoading(true);
      setError(null);
      await callback(value);
      setLoading(false);
    };
  MountEffectHook(() => {
    needsProof || callback();
  });
  React.useEffect(() => {
    if (!state2?.otpauthURL) return;
    let flag4 = false;
    import("qrcode")
      .then(({ default: default2 }) =>
        default2.toDataURL(state2.otpauthURL, {
          errorCorrectionLevel: "M",
          margin: 2,
          width: 320,
        }),
      )
      .then((result) => {
        flag4 || setSrc(result);
      })
      .catch((error3) => {
        console.error(error3);
        flag4 || setFlag3(true);
      });
    return () => {
      flag4 = true;
    };
  }, [state2?.otpauthURL]);
  let callback2 = (flag4) => {
      setFlag(flag4);
      onConfirmingChange?.(flag4);
    },
    handleSubmit2 = async ({ code: code2 }) => {
      callback2(true);
      setError2(null);
      let { ok: ok, json } = await handlePathBody({
        path: "/totp/confirm",
        body: {
          code: code2,
        },
      });
      if (!ok) {
        setError2(
          getMfaErrorMessage({
            json,
            method: "totp",
          }),
        );
        setFlag2(json?.error === "setup_expired");
        callback2(false);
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
          } catch (error3) {
            return null;
          }
        })(state2.otpauthURL),
      });
    },
    handleClick = async () => {
      try {
        await navigator.clipboard.writeText(state2.secret);
        toast.success(
          _({
            id: "D7ndAq",
          }),
        );
      } catch (error3) {
        console.error(error3);
        toast.error(
          _({
            id: "jmfGSu",
          }),
        );
      }
    };
  return (
    <Stack data-element-id="mfa-setup-panel" layout="column">
      <Stack space="0.5" mb="5">
        <DialogSectionHeading inDialog={inDialog}>
          {isSecondFactor ? <Trans id="ULm7Fz" /> : <Trans id="gHXLSB" />}
        </DialogSectionHeading>
        <p className={MUTED_TEXT_CLASS}>
          {state === "proof" ? <Trans id="bQXkWP" /> : <Trans id="T2RepC" />}
        </p>
      </Stack>
      {state === "proof" ? (
        <MfaProofCancelButtonView
          data-element-id="mfa-setup-proof-form"
          submitLabel={_({
            id: "xGVfLh",
          })}
          hasAuthenticator={false}
          canUsePasskey={canUsePasskeyProof}
          onSubmit={handleSubmit}
          onCancel={onCancel}
          loading={loading}
          error={error}
        />
      ) : null}
      {state === "proof" ? null : state4 ? (
        <Stack
          role="alert"
          layout="row"
          align="start"
          gap="2"
          className={joinClassNames(ERROR_NOTICE_CLASS)}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <Stack minZero grow>
            <div>{state4}</div>
            <Stack mt="2" layout="row" gap="2">
              <ThemedButton
                data-element-id="mfa-setup-retry-button"
                size="compact"
                theme="light-slate"
                onClick={() => callback()}
              >
                <Trans id="KDw4GX" />
              </ThemedButton>
              <ThemedButton
                data-element-id="mfa-setup-cancel-button"
                size="compact"
                theme="transparent"
                onClick={onCancel}
              >
                <Trans id="dEgA5A" />
              </ThemedButton>
            </Stack>
          </Stack>
        </Stack>
      ) : (
        <ReactJsxRuntime.Fragment>
          <Stack
            layout="column"
            align="center"
            gap="3"
            responsiveRow
            className="sm:items-start"
            gapSm="5"
          >
            <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10">
              {src && !state3 ? (
                <img
                  src={src}
                  alt={_({
                    id: "fx_ldP",
                  })}
                  className="h-full w-full"
                />
              ) : flag3 ? (
                <Text
                  as="p"
                  px="2"
                  layout="center"
                  scale="xs"
                  className="text-slate-600"
                >
                  <Trans id="BO_nbg" />
                </Text>
              ) : (
                <LoadingSpinner />
              )}
            </div>
            <Stack minZero grow space="3" textSize="sm">
              <div>
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="5Onwpd" />
                </div>
                <Text
                  as="p"
                  mt="0.5"
                  className={joinClassNames(MUTED_TEXT_CLASS)}
                >
                  <Trans id="SaiVRo" />
                </Text>
                <Stack
                  mt="1.5"
                  layout="row"
                  align="center"
                  gap="2"
                  rounded="xl"
                  className="bg-slate-100"
                  py="1"
                  extraClassName="ps-3 pe-1 dark:bg-white/10"
                >
                  <code
                    data-element-id="mfa-setup-key"
                    className="min-h-[2.5rem] min-w-0 flex-1 break-words font-mono text-sm text-slate-900 dark:text-white"
                  >
                    {state2?.secret
                      ? ((text = state2.secret),
                        text
                          .replace(/\s/g, "")
                          .match(/.{1,4}/g)
                          ?.join(" ") || text)
                      : " "}
                  </code>
                  <ThemedButton
                    data-element-id="mfa-setup-copy-key-button"
                    size="compact"
                    theme="transparent"
                    onClick={handleClick}
                    disabled={!state2?.secret}
                    aria-label={_({
                      id: "PeJVpn",
                    })}
                  >
                    <ClipboardIcon className="h-4 w-4 shrink-0" />
                  </ThemedButton>
                </Stack>
              </div>
            </Stack>
          </Stack>
          <Stack mt="5">
            <MfaCodeForm
              data-element-id="mfa-setup-form"
              allowRecoveryCode={false}
              submitLabel={
                isSecondFactor
                  ? _({
                      id: "axoxGF",
                    })
                  : _({
                      id: "Mdgmj2",
                    })
              }
              onSubmit={handleSubmit2}
              onCancel={onCancel}
              loading={flag || state3}
              error={error2}
              errorAction={
                flag2 ? (
                  <ThemedButton
                    data-element-id="mfa-setup-restart-button"
                    size="compact"
                    theme="light-slate"
                    onClick={() => callback()}
                  >
                    <Trans id="i88wdJ" />
                  </ThemedButton>
                ) : null
              }
              key={state2?.secret || "loading"}
            />
          </Stack>
        </ReactJsxRuntime.Fragment>
      )}
    </Stack>
  );
}
export { MfaRecoveryCodesPanel };
export { MfaRecoveryCodesSetupPanel };
