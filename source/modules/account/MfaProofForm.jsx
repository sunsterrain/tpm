import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { DialogSectionHeading } from "../ui/DialogSectionHeading.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as SimplewebauthnBrowserImport from "@simplewebauthn/browser";
import { browserSupportsWebAuthnAutofill } from "@simplewebauthn/browser";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import * as React from "react";
import {
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import {
  getMfaErrorMessage,
  handlePathBody,
  getPasskeyErrorCode,
  detectBrowserName,
} from "./MfaVerificationForm.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import "../ui/StyledTextInput.jsx";
SimplewebauthnBrowserImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import { MfaProofCancelButtonView } from "./MfaProofFormParts/MfaProofCancelButtonView.jsx";
import { UserSecurityPasskeyNameFormView } from "./MfaProofFormParts/UserSecurityPasskeyNameFormView.jsx";
let p = [
  "setup_expired",
  "passkey_not_verified",
  "passkey_already_registered",
  "mfa_not_enabled",
];
function MfaProofForm({
  needsCode,
  onAdded,
  onCancel,
  onBusyChange,
  onConfirmingChange,
  inDialog = false,
  isFirstFactor = false,
  domain,
  hasAuthenticator = true,
  canUsePasskeyProof = false,
}) {
  let { _: N } = useLingui(),
    [C, O] = React.useState(needsCode ? "code" : "intro"),
    [loading, setLoading] = React.useState(false),
    [error, setError] = React.useState(null),
    [E, R] = React.useState(null),
    [T, I] = React.useState(null),
    P = loading || "name" === C;
  React.useEffect(() => {
    onBusyChange?.(P);
  }, [P, onBusyChange]);
  React.useEffect(() => () => onBusyChange?.(false), [onBusyChange]);
  let B = ({ json, method }) =>
      json?.error === "passkey_cancelled"
        ? N({
            id: "K1UwrO",
          })
        : json?.error === "passkey_not_verified"
          ? N({
              id: "4bJvmQ",
            })
          : json?.error === "setup_expired"
            ? N({
                id: "T4PfLC",
              })
            : getMfaErrorMessage({
                json,
                method,
              }),
    H = async (e) => {
      let { ok: t, json } = await handlePathBody({
        path: "/passkeys/setup",
        body: e || {},
      });
      if (!t)
        return {
          error: json,
          method: e?.method,
        };
      let a = {
        options: json.options,
        expiresAt: Date.now() + 1e3 * json.expiresInSeconds,
      };
      I(a);
      return {
        setup: a,
      };
    },
    M = async (e) => {
      setLoading(true);
      setError(null);
      let t =
        !e && T && T.expiresAt - 15e3 > Date.now()
          ? {
              setup: T,
            }
          : await H(e);
      if (t.error)
        return (setLoading(false), "code_required" === t.error.error)
          ? void O("code")
          : void setError(
              getMfaErrorMessage({
                json: t.error,
                method: t.method,
              }),
            );
      O("prompt");
      try {
        let e = await browserSupportsWebAuthnAutofill({
          optionsJSON: t.setup.options,
        });
        R(e);
        O("name");
      } catch (e) {
        console.error(e);
        setError(
          B({
            json: getPasskeyErrorCode(e),
          }),
        );
        O("intro");
      } finally {
        setLoading(false);
      }
    },
    D = async ({ name }) => {
      setLoading(true);
      setError(null);
      isFirstFactor && onConfirmingChange?.(true);
      let { ok: s, json } = await handlePathBody({
        path: "/passkeys/confirm",
        body: {
          credential: E,
          name,
        },
      });
      setLoading(false);
      if (!s) {
        isFirstFactor && onConfirmingChange?.(false);
        setError(
          B({
            json,
          }),
        );
        if (p.includes(json?.error)) {
          R(null);
          I(null);
          O(needsCode ? "code" : "intro");
        }
        return;
      }
      onAdded({
        passkey: json.passkey,
        recoveryCodes: json.recoveryCodes || null,
      });
    };
  return (
    <div data-element-id="user-security-add-passkey-panel">
      <div className="space-y-0.5 mb-5">
        <DialogSectionHeading inDialog={inDialog}>
          {"name" === C ? (
            <Trans id="uc0BGW" />
          ) : isFirstFactor ? (
            <Trans id="ATqnD6" />
          ) : (
            <Trans id="Oa4IM-" />
          )}
        </DialogSectionHeading>
        <p className={MUTED_TEXT_CLASS}>
          {"name" === C && isFirstFactor && domain ? (
            <Trans
              id="MYXSnN"
              values={{
                domain,
              }}
            />
          ) : "name" === C ? (
            <Trans id="HLyVK-" />
          ) : "code" === C ? (
            <Trans id="O_6Ru0" />
          ) : (
            <Trans id="T0RvWL" />
          )}
        </p>
      </div>
      {"code" === C ? (
        <MfaProofCancelButtonView
          data-element-id="user-security-add-passkey-code-form"
          submitLabel={N({
            id: "xGVfLh",
          })}
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskeyProof}
          onSubmit={M}
          onCancel={onCancel}
          loading={loading}
          error={error}
        />
      ) : null}
      {"intro" === C || "prompt" === C ? (
        <div className="flex flex-col gap-3">
          {error ? (
            <div
              role="alert"
              className={joinClassNames(
                ERROR_NOTICE_CLASS,
                "flex items-start gap-2",
              )}
            >
              <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="min-w-0 flex-1">{error}</div>
            </div>
          ) : null}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <ThemedButton
              data-element-id="user-security-add-passkey-cancel-button"
              theme="light-slate"
              disabled={loading}
              onClick={onCancel}
            >
              <Trans id="dEgA5A" />
            </ThemedButton>
            <ThemedButton
              data-element-id="user-security-add-passkey-continue-button"
              disabled={loading}
              onClick={() => M()}
            >
              {loading ? <LoadingSpinner /> : null}
              {error ? <Trans id="KDw4GX" /> : <Trans id="xGVfLh" />}
            </ThemedButton>
          </div>
        </div>
      ) : null}
      {"name" === C ? (
        <UserSecurityPasskeyNameFormView
          initialName={detectBrowserName()}
          submitLabel={
            isFirstFactor
              ? N({
                  id: "Mdgmj2",
                })
              : N({
                  id: "lI4Rqk",
                })
          }
          cancelLabel={N({
            id: "dEgA5A",
          })}
          onCancel={onCancel}
          loading={loading}
          error={error}
          onSubmit={D}
        />
      ) : null}
    </div>
  );
}
export { ChatUtilitiesApi, LoadingSpinnerApi };
export { MfaProofCancelButtonView };
export { UserSecurityPasskeyNameFormView };
export { MfaProofForm };
