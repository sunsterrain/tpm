import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "../ChatPage.jsx";
import { MfaProofCancelButtonView } from "../account/MfaProofForm.jsx";
import { MfaRecoveryCodesPanel } from "../account/MfaRecoveryCodesPanel.jsx";
import { MfaProofForm } from "../account/MfaProofForm.jsx";
import { MfaRecoveryCodesSetupPanel } from "../account/MfaRecoveryCodesPanel.jsx";
import { MfaMethodChooser } from "../account/MfaMethodChooser.jsx";
import { AppDialog } from "../Dialog.jsx";
import {
  LINK_BUTTON_CLASS,
  MUTED_TEXT_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  handlePathBody,
  isPasskeySupported,
  MfaVerificationForm__,
  getMfaErrorMessage,
  LOW_RECOVERY_CODES_THRESHOLD,
} from "../account/MfaVerificationForm.jsx";
import { useLingui, Trans } from "@lingui/react";
import { DialogTitle } from "@headlessui/react";
import * as React from "react";
export function MfaRequired({
  requirement,
  workspaceName,
  onLogout,
  logoutClearsLocalData = false,
}) {
  let { _: n } = useLingui(),
    i = requirement?.state === "verify_required",
    [r, l] = React.useState(i ? "verify" : "intro"),
    [codes, setCodes] = React.useState(null),
    [entryName, setEntryName] = React.useState(null),
    [m, x] = React.useState(false),
    [error, setError] = React.useState(null),
    [b, j] = React.useState(null),
    [v, w] = React.useState(false),
    [y, k] = React.useState(false),
    [N, C] = React.useState(false),
    [_, O] = React.useState(null),
    [S, L] = React.useState(null),
    [M, I] = React.useState(false),
    [A, P] = React.useState(false);
  React.useEffect(() => {
    C(true);
  }, []);
  let D = async () => {
    I(false);
    let { ok: e, json } = await handlePathBody({
      path: "",
      method: "GET",
    });
    e ? L(json) : I(true);
  };
  MountEffectHook(() => {
    P(isPasskeySupported());
    D();
  });
  let U = !!S?.totp,
    z = A && (M || MfaVerificationForm__(S).length > 0),
    F = !!S && !U && (S.passkeys?.items || []).length > 0 && !z,
    B = A && !!S?.passkeys?.canAddHere,
    q = !!S || M,
    W = ({ codes: e, name }) => {
      if (e) {
        setEntryName(name);
        setCodes(e);
        l("codes");
      } else G();
    },
    G = () => {
      w(true);
      window.location.reload();
    },
    K = async () => {
      if (
        !logoutClearsLocalData ||
        window.confirm(
          n({
            id: "R446Bm",
          }),
        )
      ) {
        k(true);
        await onLogout();
      }
    },
    V = async (e) => {
      x(true);
      setError(null);
      let { ok: t, json } = await handlePathBody({
        path: "/verify",
        body: e,
      });
      if (!t) {
        setError(
          getMfaErrorMessage({
            json,
            method: e.method,
          }),
        );
        x(false);
        return;
      }
      if ("number" == typeof json.recoveryCodesRemaining) {
        x(false);
        j(json.recoveryCodesRemaining);
        l("codesLeft");
        return;
      }
      G();
    },
    Y = workspaceName || "TypingMind",
    J = _ || (z ? "passkey" : U || M ? "totp" : "recovery_code"),
    Z = workspaceName ? (
      <Trans
        id="3hDrj-"
        values={{
          workspaceName,
        }}
      />
    ) : (
      <Trans id="z5n1Xp" />
    ),
    X = (
      <button
        type="button"
        data-element-id="mfa-required-log-out-button"
        className={joinClassNames(LINK_BUTTON_CLASS, "-my-2.5 py-2.5")}
        disabled={y}
        onClick={K}
      >
        {y ? <LoadingSpinner /> : null}
        <Trans id="FgAxTj" />
      </button>
    );
  return (
    <div
      data-element-id="mfa-required-screen"
      className="min-h-[100svh] bg-slate-50 dark:bg-slate-950"
    >
      <AppDialog
        data-element-id="mfa-required-dialog"
        wide={true}
        open={N}
        setOpen={() => {}}
        showCloseButton={false}
      >
        {"intro" === r ? (
          <div data-element-id="mfa-required-intro-panel">
            <ShieldIcon
              aria-hidden="true"
              className="mb-3 h-6 w-6 text-slate-500 dark:text-slate-400"
            />
            <DialogTitle
              as="h2"
              className="break-words text-xl font-semibold text-slate-900 dark:text-white"
            >
              {Z}
            </DialogTitle>
            <p className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
              {B ? (
                <Trans
                  id="uiB1qy"
                  values={{
                    workspaceLabel: Y,
                  }}
                />
              ) : (
                <Trans
                  id="H8qvcU"
                  values={{
                    workspaceLabel: Y,
                  }}
                />
              )}
            </p>
            <ThemedButton
              data-element-id="mfa-required-set-up-button"
              className="mt-5 w-full"
              disabled={!q}
              onClick={() => l(B ? "choose" : "setup")}
            >
              <Trans id="TqD3H5" />
            </ThemedButton>
            <div className="mt-4 flex justify-end">{X}</div>
          </div>
        ) : null}
        {"choose" === r ? (
          <MfaMethodChooser
            inDialog={true}
            passkeyDomain={S?.passkeys?.domainHere}
            cancelLabel={n({
              id: "iH8pgl",
            })}
            onCancel={() => l("intro")}
            onChoose={(e) => l("passkey" === e ? "firstPasskey" : "setup")}
          />
        ) : null}
        {"setup" === r ? (
          <MfaRecoveryCodesSetupPanel
            inDialog={true}
            onCancel={() => l("intro")}
            onConfirmed={({ recoveryCodes, entryName: t }) =>
              W({
                codes: recoveryCodes,
                name: t,
              })
            }
          />
        ) : null}
        {"firstPasskey" === r ? (
          <MfaProofForm
            inDialog={true}
            isFirstFactor={true}
            domain={S?.passkeys?.domainHere}
            needsCode={false}
            onCancel={() => l("intro")}
            onAdded={({ recoveryCodes }) =>
              W({
                codes: recoveryCodes,
                name: null,
              })
            }
          />
        ) : null}
        {"codes" === r && codes ? (
          <MfaRecoveryCodesPanel
            inDialog={true}
            codes={codes}
            entryName={entryName}
            onDone={G}
          />
        ) : null}
        {"verify" === r ? (
          <div data-element-id="mfa-required-verify-panel">
            <ShieldIcon
              aria-hidden="true"
              className="mb-3 h-6 w-6 text-slate-500 dark:text-slate-400"
            />
            <DialogTitle
              as="h2"
              className="break-words text-xl font-semibold text-slate-900 dark:text-white"
            >
              {Z}
            </DialogTitle>
            <p className={joinClassNames(MUTED_TEXT_CLASS, "mt-1 mb-4")}>
              {q ? (
                "passkey" === J ? (
                  <Trans id="hxKpuw" />
                ) : "recovery_code" === J ? (
                  <Trans id="Cdqn2p" />
                ) : (
                  <Trans id="rgS32K" />
                )
              ) : null}
            </p>
            {q ? (
              <MfaProofCancelButtonView
                data-element-id="mfa-required-verify-form"
                submitLabel={n({
                  id: "xGVfLh",
                })}
                showHelp={false}
                hasAuthenticator={U || M}
                canUsePasskey={z}
                onMethodChange={O}
                fullWidthSubmit={true}
                onSubmit={V}
                loading={m || v}
                error={error}
              />
            ) : (
              <div
                role="status"
                aria-label={n({
                  id: "yQE2r9",
                })}
                className="flex min-h-[8rem] items-center justify-center"
              >
                <LoadingSpinner />
              </div>
            )}
            {F ? (
              <p
                data-element-id="mfa-required-passkey-elsewhere-note"
                className={joinClassNames(MUTED_TEXT_CLASS, "mt-4")}
              >
                {A ? (
                  <Trans
                    id="UwgguB"
                    values={{
                      workspaceLabel: Y,
                    }}
                  />
                ) : (
                  <Trans
                    id="60xVyt"
                    values={{
                      workspaceLabel: Y,
                    }}
                  />
                )}
              </p>
            ) : null}
            {q && "recovery_code" === J ? (
              <p
                className={joinClassNames(
                  MUTED_TEXT_CLASS,
                  "mt-4 border-t border-slate-200 pt-4 dark:border-white/10",
                )}
              >
                <Trans
                  id="BQbOTn"
                  values={{
                    workspaceLabel: Y,
                  }}
                />
              </p>
            ) : null}
            <div className="mt-4 flex justify-end">{X}</div>
          </div>
        ) : null}
        {"codesLeft" === r ? (
          <div data-element-id="mfa-required-codes-left-panel">
            <DialogTitle
              as="h2"
              className="text-xl font-semibold text-slate-900 dark:text-white"
            >
              {0 === b ? (
                <Trans id="DKqNKj" />
              ) : 1 === b ? (
                <Trans id="B39-9u" />
              ) : (
                <Trans
                  id="WEtkTA"
                  values={{
                    remainingCodes: b,
                  }}
                />
              )}
            </DialogTitle>
            {b <= LOW_RECOVERY_CODES_THRESHOLD ? (
              <p className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                <Trans id="OFrY7i" />
              </p>
            ) : null}
            <ThemedButton
              data-element-id="mfa-required-continue-button"
              className="mt-5 w-full"
              disabled={v}
              onClick={G}
            >
              {v ? <LoadingSpinner /> : null}
              <Trans id="xGVfLh" />
            </ThemedButton>
          </div>
        ) : null}
      </AppDialog>
    </div>
  );
}
