import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import * as React from "react";
import { MfaVerificationFormSection1, ChatUtilitiesApi, AccountFormStylesApi, WarningTriangleIconApi, ThemedButtonApi, LinguiReact, MfaVerificationFormApi, LoadingSpinnerApi } from "../MfaProofForm.jsx";
export function MfaProofCancelButtonView({
  submitLabel,
  submitTheme = "blue",
  onSubmit,
  onCancel,
  loading,
  error,
  errorAction,
  hasAuthenticator,
  canUsePasskey,
  allowRecoveryCode = true,
  fullWidthSubmit = false,
  showHelp = true,
  onMethodChange,
  disabled = false,
  unavailableMessage,
  "data-element-id": O
}) {
  let S = hasAuthenticator || allowRecoveryCode,
    [_, L] = (0, React.useState)(canUsePasskey ? "passkey" : "code"),
    [A, E] = (0, React.useState)(false),
    [R, T] = (0, React.useState)(null),
    [I, P] = (0, React.useState)(false),
    B = I ? null : error,
    H = async e => {
      P(false), await onSubmit(e);
    },
    M = e => {
      (T(null), P(true), L(e), "passkey" === e) ? onMethodChange?.("passkey") : onMethodChange?.(hasAuthenticator ? "totp" : "recovery_code");
    },
    D = async () => {
      E(true), T(null);
      let {
        proof,
        error: t
      } = await (0, MfaVerificationFormSection1.L)();
      (E(false), t) ? T((0, MfaVerificationFormSection1.G)({
        json: t
      })) : await H(proof);
    };
  if (!canUsePasskey && !S) return <div data-element-id={O} className={"flex flex-col gap-3"}>
        {[<div role={"alert"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.E, "flex items-start gap-2")}>
            {[<WarningTriangleIcon className={"mt-0.5 h-4 w-4 shrink-0"} />, <div className={"min-w-0 flex-1"}>{unavailableMessage}</div>]}
          </div>, onCancel ? <div className={"flex justify-end"}>
              {<ThemedButton data-element-id={"mfa-proof-cancel-button"} theme={"light-slate"} onClick={onCancel}>
                  {<LinguiReact.O id={"dEgA5A"} />}
                </ThemedButton>}
            </div> : null]}
      </div>;
  if ("code" === _ || !canUsePasskey) return <MfaVerificationFormApi.f data-element-id={O} submitLabel={submitLabel} submitTheme={submitTheme} onSubmit={H} onCancel={onCancel} loading={loading} error={B} errorAction={errorAction} allowRecoveryCode={allowRecoveryCode} allowAuthenticator={hasAuthenticator} fullWidthSubmit={fullWidthSubmit} showHelp={showHelp} onMethodChange={onMethodChange} disabled={disabled} extraMethodAction={canUsePasskey ? <button type={"button"} data-element-id={"mfa-use-passkey-button"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "py-1")} disabled={loading || disabled} onClick={() => M("passkey")}>
              {<LinguiReact.O id={"IPYRha"} />}
            </button> : null} />;
  let U = loading || A,
    z = R || B;
  return <div data-element-id={O} className={"flex flex-col gap-2"}>
      {[showHelp ? <p className={AccountFormStylesApi.k}>{<LinguiReact.O id={"5gGH3B"} />}</p> : null, S ? <div className={"flex flex-col items-start"}>
            {<button type={"button"} data-element-id={"mfa-use-code-button"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "-my-2.5 py-2.5")} disabled={U || disabled} onClick={() => M("code")}>
                {hasAuthenticator ? <LinguiReact.O id={"ThpfvJ"} /> : <LinguiReact.O id={"8wYUzl"} />}
              </button>}
          </div> : null, z ? <div role={"alert"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.w, "mt-2 flex items-start gap-2")}>
            {[<WarningTriangleIcon className={"mt-0.5 h-4 w-4 shrink-0"} />, <div className={"min-w-0 flex-1"}>
                {[<div>{z}</div>, errorAction && !R ? <div className={"mt-2"}>{errorAction}</div> : null]}
              </div>]}
          </div> : null, <div className={(0, ChatUtilitiesApi.joinClassNames)("mt-2 flex gap-2", fullWidthSubmit ? "flex-col" : "flex-col-reverse sm:flex-row sm:justify-end")}>
          {[onCancel && !fullWidthSubmit ? <ThemedButton data-element-id={"mfa-proof-cancel-button"} theme={"light-slate"} onClick={onCancel} disabled={U}>
                {<LinguiReact.O id={"dEgA5A"} />}
              </ThemedButton> : null, <ThemedButton data-element-id={"mfa-proof-passkey-button"} theme={submitTheme} disabled={U || disabled} className={fullWidthSubmit ? "w-full !h-11" : ""} onClick={D}>
              {[U ? <LoadingSpinner /> : null, submitLabel]}
            </ThemedButton>, onCancel && fullWidthSubmit ? <ThemedButton data-element-id={"mfa-proof-cancel-button"} theme={"transparent"} className={"w-full !h-11"} onClick={onCancel} disabled={U}>
                {<LinguiReact.O id={"dEgA5A"} />}
              </ThemedButton> : null]}
        </div>]}
    </div>;
}
