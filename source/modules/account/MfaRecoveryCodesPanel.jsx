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
function MfaRecoveryCodesPanel({
  codes,
  entryName,
  onDone,
  finishing = false,
  inDialog = false,
}) {
  let { _: f } = useLingui(),
    p = formatRecoveryCodesText({
      entryName,
      codes,
    }),
    b = async () => {
      try {
        await navigator.clipboard.writeText(p);
        toast.success(
          f({
            id: "4bDV-F",
          }),
        );
      } catch (error) {
        console.error(error);
        toast.error(
          f({
            id: "O7fbjc",
          }),
        );
      }
    };
  return (
    <div data-element-id="mfa-recovery-codes-panel" className="flex flex-col">
      <div className="space-y-0.5 mb-5">
        <DialogSectionHeading inDialog={inDialog}>
          <Trans id="LFV6Vh" />
        </DialogSectionHeading>
        <p className={MUTED_TEXT_CLASS}>
          <Trans id="Atj50G" />
        </p>
      </div>
      <ol
        data-element-id="mfa-recovery-codes-list"
        aria-label={f({
          id: "x5rgeJ",
        })}
        className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 rounded-xl bg-slate-50 dark:bg-white/5 p-4 font-mono text-sm text-slate-900 dark:text-white"
      >
        {codes.map((e) => (
          <li
            data-element-id="mfa-recovery-code-item"
            data-element-key={e}
            className="break-all"
            key={e}
          >
            {e}
          </li>
        ))}
      </ol>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex gap-2">
          <ThemedButton
            data-element-id="mfa-recovery-codes-download-button"
            theme="light-slate"
            className="grow sm:grow-0"
            onClick={() => {
              let e = new Blob([p], {
                  type: "text/plain",
                }),
                t = URL.createObjectURL(e),
                s = document.createElement("a");
              s.href = t;
              let a = (entryName || "")
                .replace(/^TypingMind \((.*)\)$/, "$1")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");
              s.download = a
                ? `typingmind-${a}-recovery-codes.txt`
                : "typingmind-recovery-codes.txt";
              document.body.appendChild(s);
              s.click();
              s.remove();
              URL.revokeObjectURL(t);
            }}
          >
            <DownloadIcon className="h-4 w-4 shrink-0" />
            <Trans id="mzI_c-" />
          </ThemedButton>
          <ThemedButton
            data-element-id="mfa-recovery-codes-copy-button"
            theme="light-slate"
            className="grow sm:grow-0"
            onClick={b}
          >
            <ClipboardIcon className="h-4 w-4 shrink-0" />
            <Trans id="he3ygx" />
          </ThemedButton>
        </div>
        <ThemedButton
          data-element-id="mfa-recovery-codes-done-button"
          className="sm:ms-auto"
          disabled={finishing}
          onClick={onDone}
        >
          {finishing ? <LoadingSpinner /> : null}
          <Trans id="fPORJ6" />
        </ThemedButton>
      </div>
    </div>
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
  var k;
  let { _: N } = useLingui(),
    [C, O] = React.useState(needsProof ? "proof" : "scan"),
    [loading, setLoading] = React.useState(false),
    [error, setError] = React.useState(null),
    [E, R] = React.useState(null),
    [T, I] = React.useState(null),
    [P, B] = React.useState(!needsProof),
    [H, M] = React.useState(null),
    [D, U] = React.useState(false),
    [error2, setError2] = React.useState(null),
    [G, q] = React.useState(false),
    [F, K] = React.useState(false),
    Z = async (e) => {
      if (needsProof && !e) {
        O("proof");
        setError(null);
        return;
      }
      B(true);
      M(null);
      setError2(null);
      q(false);
      I(null);
      K(false);
      let { ok: t, json } = await handlePathBody({
        path: "/totp/setup",
        body: e || void 0,
      });
      return t
        ? (R(json), O("scan"), B(false), true)
        : (e
            ? setError(
                getMfaErrorMessage({
                  json,
                  method: e.method,
                }),
              )
            : json?.error === "code_required"
              ? O("proof")
              : M(
                  getMfaErrorMessage({
                    json,
                  }),
                ),
          B(false),
          false);
    },
    V = async (e) => {
      setLoading(true);
      setError(null);
      await Z(e);
      setLoading(false);
    };
  MountEffectHook(() => {
    needsProof || Z();
  });
  React.useEffect(() => {
    if (!E?.otpauthURL) return;
    let t = false;
    import("qrcode")
      .then(({ default: e }) =>
        e.toDataURL(E.otpauthURL, {
          errorCorrectionLevel: "M",
          margin: 2,
          width: 320,
        }),
      )
      .then((e) => {
        t || I(e);
      })
      .catch((e) => {
        console.error(e);
        t || K(true);
      });
    return () => {
      t = true;
    };
  }, [E?.otpauthURL]);
  let Q = (e) => {
      U(e);
      onConfirmingChange?.(e);
    },
    $ = async ({ code: code2 }) => {
      Q(true);
      setError2(null);
      let { ok: t, json } = await handlePathBody({
        path: "/totp/confirm",
        body: {
          code: code2,
        },
      });
      if (!t) {
        setError2(
          getMfaErrorMessage({
            json,
            method: "totp",
          }),
        );
        q(json?.error === "setup_expired");
        Q(false);
        return;
      }
      onConfirmed({
        recoveryCodes: json.recoveryCodes || null,
        entryName: (function (e) {
          try {
            return (
              decodeURIComponent(
                new URL(e).pathname
                  .replace(/^\/+totp\//, "")
                  .replace(/^\//, ""),
              ).split(":")[0] || null
            );
          } catch (e) {
            return null;
          }
        })(E.otpauthURL),
      });
    },
    J = async () => {
      try {
        await navigator.clipboard.writeText(E.secret);
        toast.success(
          N({
            id: "D7ndAq",
          }),
        );
      } catch (e) {
        console.error(e);
        toast.error(
          N({
            id: "jmfGSu",
          }),
        );
      }
    };
  return (
    <div data-element-id="mfa-setup-panel" className="flex flex-col">
      <div className="space-y-0.5 mb-5">
        <DialogSectionHeading inDialog={inDialog}>
          {isSecondFactor ? <Trans id="ULm7Fz" /> : <Trans id="gHXLSB" />}
        </DialogSectionHeading>
        <p className={MUTED_TEXT_CLASS}>
          {"proof" === C ? <Trans id="bQXkWP" /> : <Trans id="T2RepC" />}
        </p>
      </div>
      {"proof" === C ? (
        <MfaProofCancelButtonView
          data-element-id="mfa-setup-proof-form"
          submitLabel={N({
            id: "xGVfLh",
          })}
          hasAuthenticator={false}
          canUsePasskey={canUsePasskeyProof}
          onSubmit={V}
          onCancel={onCancel}
          loading={loading}
          error={error}
        />
      ) : null}
      {"proof" === C ? null : H ? (
        <div
          role="alert"
          className={joinClassNames(
            ERROR_NOTICE_CLASS,
            "flex items-start gap-2",
          )}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="min-w-0 flex-1">
            <div>{H}</div>
            <div className="mt-2 flex gap-2">
              <ThemedButton
                data-element-id="mfa-setup-retry-button"
                size="compact"
                theme="light-slate"
                onClick={() => Z()}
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
            </div>
          </div>
        </div>
      ) : (
        <ReactJsxRuntime.Fragment>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:gap-5">
            <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10">
              {T && !P ? (
                <img
                  src={T}
                  alt={N({
                    id: "fx_ldP",
                  })}
                  className="h-full w-full"
                />
              ) : F ? (
                <p className="px-2 text-center text-xs text-slate-600">
                  <Trans id="BO_nbg" />
                </p>
              ) : (
                <LoadingSpinner />
              )}
            </div>
            <div className="min-w-0 flex-1 space-y-3 text-sm">
              <div>
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="5Onwpd" />
                </div>
                <p className={joinClassNames(MUTED_TEXT_CLASS, "mt-0.5")}>
                  <Trans id="SaiVRo" />
                </p>
                <div className="mt-1.5 flex items-center gap-2 rounded-xl bg-slate-100 py-1 ps-3 pe-1 dark:bg-white/10">
                  <code
                    data-element-id="mfa-setup-key"
                    className="min-h-[2.5rem] min-w-0 flex-1 break-words font-mono text-sm text-slate-900 dark:text-white"
                  >
                    {E?.secret
                      ? ((k = E.secret),
                        k
                          .replace(/\s/g, "")
                          .match(/.{1,4}/g)
                          ?.join(" ") || k)
                      : " "}
                  </code>
                  <ThemedButton
                    data-element-id="mfa-setup-copy-key-button"
                    size="compact"
                    theme="transparent"
                    onClick={J}
                    disabled={!E?.secret}
                    aria-label={N({
                      id: "PeJVpn",
                    })}
                  >
                    <ClipboardIcon className="h-4 w-4 shrink-0" />
                  </ThemedButton>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-5">
            <MfaCodeForm
              data-element-id="mfa-setup-form"
              allowRecoveryCode={false}
              submitLabel={
                isSecondFactor
                  ? N({
                      id: "axoxGF",
                    })
                  : N({
                      id: "Mdgmj2",
                    })
              }
              onSubmit={$}
              onCancel={onCancel}
              loading={D || P}
              error={error2}
              errorAction={
                G ? (
                  <ThemedButton
                    data-element-id="mfa-setup-restart-button"
                    size="compact"
                    theme="light-slate"
                    onClick={() => Z()}
                  >
                    <Trans id="i88wdJ" />
                  </ThemedButton>
                ) : null
              }
              key={E?.secret || "loading"}
            />
          </div>
        </ReactJsxRuntime.Fragment>
      )}
    </div>
  );
}
export { MfaRecoveryCodesPanel };
export { MfaRecoveryCodesSetupPanel };
