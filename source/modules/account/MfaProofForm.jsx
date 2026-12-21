import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { DialogSectionHeading } from "../ui/DialogSectionHeading.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as SimplewebauthnBrowserPackage from "@simplewebauthn/browser";
const SimplewebauthnBrowserImport = SimplewebauthnBrowserPackage;
import * as SimplewebauthnBrowserPackage2 from "@simplewebauthn/browser";
const SimplewebauthnBrowserImport2 = {
  f: SimplewebauthnBrowserPackage2["browserSupportsWebAuthnAutofill"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { DialogSectionHeadingApi as DialogSectionHeadingApiImport } from "../ui/DialogSectionHeading.jsx";
import { MfaVerificationFormApi as MfaVerificationFormApiImport } from "./MfaVerificationForm.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { WarningTriangleIconApi as WarningTriangleIconApiImport } from "../icons/WarningTriangleIcon.jsx";
import { AccountFormStylesApi as AccountFormStylesApiImport } from "../ui/AccountFormStyles.jsx";
import { MfaVerificationFormSection1 as MfaVerificationFormSection1Import } from "./MfaVerificationForm.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { StyledTextInputApi as StyledTextInputApiImport } from "../ui/StyledTextInput.jsx";
let MfaProofFormSection2;
let MfaProofFormSection1;
let MfaProofFormApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
SimplewebauthnBrowserImport;
var SimplewebauthnBrowser = SimplewebauthnBrowserImport2;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var DialogSectionHeadingApi = DialogSectionHeadingApiImport;
var MfaVerificationFormApi = MfaVerificationFormApiImport;
var React = ReactImport;
var ThemedButtonApi = ThemedButtonApiImport;
var WarningTriangleIconApi = WarningTriangleIconApiImport;
var AccountFormStylesApi = AccountFormStylesApiImport;
var MfaVerificationFormSection1 = MfaVerificationFormSection1Import;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import { MfaProofCancelButtonView } from "./MfaProofFormParts/MfaProofCancelButtonView.jsx";
MfaProofFormSection2 = {
  f: MfaProofCancelButtonView
};
var StyledTextInputApi = StyledTextInputApiImport;
import { UserSecurityPasskeyNameFormView } from "./MfaProofFormParts/UserSecurityPasskeyNameFormView.jsx";
MfaProofFormSection1 = {
  f: UserSecurityPasskeyNameFormView
};
let p = ["setup_expired", "passkey_not_verified", "passkey_already_registered", "mfa_not_enabled"];
MfaProofFormApi = {
  f: function ({
    needsCode,
    onAdded,
    onCancel,
    onBusyChange,
    onConfirmingChange,
    inDialog = false,
    isFirstFactor = false,
    domain,
    hasAuthenticator = true,
    canUsePasskeyProof = false
  }) {
    let {
        _: N
      } = (0, LinguiReact.z)(),
      [C, O] = (0, React.useState)(needsCode ? "code" : "intro"),
      [loading, setLoading] = (0, React.useState)(false),
      [error, setError] = (0, React.useState)(null),
      [E, R] = (0, React.useState)(null),
      [T, I] = (0, React.useState)(null),
      P = loading || "name" === C;
    (0, React.useEffect)(() => {
      onBusyChange?.(P);
    }, [P, onBusyChange]), (0, React.useEffect)(() => () => onBusyChange?.(false), [onBusyChange]);
    let B = ({
        json,
        method
      }) => json?.error === "passkey_cancelled" ? N({
        id: "K1UwrO"
      }) : json?.error === "passkey_not_verified" ? N({
        id: "4bJvmQ"
      }) : json?.error === "setup_expired" ? N({
        id: "T4PfLC"
      }) : (0, MfaVerificationFormSection1.G)({
        json,
        method
      }),
      H = async e => {
        let {
          ok: t,
          json
        } = await (0, MfaVerificationFormSection1.K)({
          path: "/passkeys/setup",
          body: e || {}
        });
        if (!t) return {
          error: json,
          method: e?.method
        };
        let a = {
          options: json.options,
          expiresAt: Date.now() + 1e3 * json.expiresInSeconds
        };
        return I(a), {
          setup: a
        };
      },
      M = async e => {
        setLoading(true), setError(null);
        let t = !e && T && T.expiresAt - 15e3 > Date.now() ? {
          setup: T
        } : await H(e);
        if (t.error) return (setLoading(false), "code_required" === t.error.error) ? void O("code") : void setError((0, MfaVerificationFormSection1.G)({
          json: t.error,
          method: t.method
        }));
        O("prompt");
        try {
          let e = await (0, SimplewebauthnBrowser.f)({
            optionsJSON: t.setup.options
          });
          R(e), O("name");
        } catch (e) {
          console.error(e), setError(B({
            json: (0, MfaVerificationFormSection1.Y)(e)
          })), O("intro");
        } finally {
          setLoading(false);
        }
      },
      D = async ({
        name
      }) => {
        setLoading(true), setError(null), isFirstFactor && onConfirmingChange?.(true);
        let {
          ok: s,
          json
        } = await (0, MfaVerificationFormSection1.K)({
          path: "/passkeys/confirm",
          body: {
            credential: E,
            name
          }
        });
        if (setLoading(false), !s) {
          isFirstFactor && onConfirmingChange?.(false), setError(B({
            json
          })), p.includes(json?.error) && (R(null), I(null), O(needsCode ? "code" : "intro"));
          return;
        }
        onAdded({
          passkey: json.passkey,
          recoveryCodes: json.recoveryCodes || null
        });
      };
    return <div data-element-id={"user-security-add-passkey-panel"}>
        {[<div className={"space-y-0.5 mb-5"}>
            {[<DialogSectionHeading inDialog={inDialog}>
                {"name" === C ? <LinguiReact.O id={"uc0BGW"} /> : isFirstFactor ? <LinguiReact.O id={"ATqnD6"} /> : <LinguiReact.O id={"Oa4IM-"} />}
              </DialogSectionHeading>, <p className={AccountFormStylesApi.k}>
                {"name" === C && isFirstFactor && domain ? <LinguiReact.O id={"MYXSnN"} values={{
            domain
          }} /> : "name" === C ? <LinguiReact.O id={"HLyVK-"} /> : "code" === C ? <LinguiReact.O id={"O_6Ru0"} /> : <LinguiReact.O id={"T0RvWL"} />}
              </p>]}
          </div>, "code" === C ? <MfaProofCancelButtonView data-element-id={"user-security-add-passkey-code-form"} submitLabel={N({
        id: "xGVfLh"
      })} hasAuthenticator={hasAuthenticator} canUsePasskey={canUsePasskeyProof} onSubmit={M} onCancel={onCancel} loading={loading} error={error} /> : null, "intro" === C || "prompt" === C ? <div className={"flex flex-col gap-3"}>
              {[error ? <div role={"alert"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.w, "flex items-start gap-2")}>
                    {[<WarningTriangleIcon className={"mt-0.5 h-4 w-4 shrink-0"} />, <div className={"min-w-0 flex-1"}>{error}</div>]}
                  </div> : null, <div className={"flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"}>
                  {[<ThemedButton data-element-id={"user-security-add-passkey-cancel-button"} theme={"light-slate"} disabled={loading} onClick={onCancel}>
                      {<LinguiReact.O id={"dEgA5A"} />}
                    </ThemedButton>, <ThemedButton data-element-id={"user-security-add-passkey-continue-button"} disabled={loading} onClick={() => M()}>
                      {[loading ? <LoadingSpinner /> : null, error ? <LinguiReact.O id={"KDw4GX"} /> : <LinguiReact.O id={"xGVfLh"} />]}
                    </ThemedButton>]}
                </div>]}
            </div> : null, "name" === C ? <UserSecurityPasskeyNameFormView initialName={(0, MfaVerificationFormSection1.q)()} submitLabel={isFirstFactor ? N({
        id: "Mdgmj2"
      }) : N({
        id: "lI4Rqk"
      })} cancelLabel={N({
        id: "dEgA5A"
      })} onCancel={onCancel} loading={loading} error={error} onSubmit={D} /> : null]}
      </div>;
  }
};
export { MfaProofFormApi, MfaProofFormSection1, MfaProofFormSection2 };
export { MfaVerificationFormSection1, ChatUtilitiesApi, AccountFormStylesApi, WarningTriangleIconApi, ThemedButtonApi, LinguiReact, MfaVerificationFormApi, LoadingSpinnerApi, StyledTextInputApi };
