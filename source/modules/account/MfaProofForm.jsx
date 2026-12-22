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
import { Stack } from "../components/ui/Stack.jsx";
let items = [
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
  let { _: _ } = useLingui(),
    [state, setState] = React.useState(needsCode ? "code" : "intro"),
    [loading, setLoading] = React.useState(false),
    [error, setError] = React.useState(null),
    [state2, setState2] = React.useState(null),
    [state3, setState3] = React.useState(null),
    value = loading || state === "name";
  React.useEffect(() => {
    onBusyChange?.(value);
  }, [value, onBusyChange]);
  React.useEffect(() => () => onBusyChange?.(false), [onBusyChange]);
  let callback = ({ json, method }) =>
      json?.error === "passkey_cancelled"
        ? _({
            id: "K1UwrO",
          })
        : json?.error === "passkey_not_verified"
          ? _({
              id: "4bJvmQ",
            })
          : json?.error === "setup_expired"
            ? _({
                id: "T4PfLC",
              })
            : getMfaErrorMessage({
                json,
                method,
              }),
    callback2 = async (value2) => {
      let { ok: ok, json } = await handlePathBody({
        path: "/passkeys/setup",
        body: value2 || {},
      });
      if (!ok)
        return {
          error: json,
          method: value2?.method,
        };
      let state32 = {
        options: json.options,
        expiresAt: Date.now() + 1e3 * json.expiresInSeconds,
      };
      setState3(state32);
      return {
        setup: state32,
      };
    },
    handleSubmit = async (value2) => {
      setLoading(true);
      setError(null);
      let options =
        !value2 && state3 && state3.expiresAt - 15e3 > Date.now()
          ? {
              setup: state3,
            }
          : await callback2(value2);
      if (options.error)
        return (setLoading(false), options.error.error === "code_required")
          ? void setState("code")
          : void setError(
              getMfaErrorMessage({
                json: options.error,
                method: options.method,
              }),
            );
      setState("prompt");
      try {
        let state22 = await browserSupportsWebAuthnAutofill({
          optionsJSON: options.setup.options,
        });
        setState2(state22);
        setState("name");
      } catch (error2) {
        console.error(error2);
        setError(
          callback({
            json: getPasskeyErrorCode(error2),
          }),
        );
        setState("intro");
      } finally {
        setLoading(false);
      }
    },
    handleSubmit2 = async ({ name }) => {
      setLoading(true);
      setError(null);
      isFirstFactor && onConfirmingChange?.(true);
      let { ok: ok, json } = await handlePathBody({
        path: "/passkeys/confirm",
        body: {
          credential: state2,
          name,
        },
      });
      setLoading(false);
      if (!ok) {
        isFirstFactor && onConfirmingChange?.(false);
        setError(
          callback({
            json,
          }),
        );
        if (items.includes(json?.error)) {
          setState2(null);
          setState3(null);
          setState(needsCode ? "code" : "intro");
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
      <Stack space="0.5" mb="5">
        <DialogSectionHeading inDialog={inDialog}>
          {state === "name" ? (
            <Trans id="uc0BGW" />
          ) : isFirstFactor ? (
            <Trans id="ATqnD6" />
          ) : (
            <Trans id="Oa4IM-" />
          )}
        </DialogSectionHeading>
        <p className={MUTED_TEXT_CLASS}>
          {state === "name" && isFirstFactor && domain ? (
            <Trans
              id="MYXSnN"
              values={{
                domain,
              }}
            />
          ) : state === "name" ? (
            <Trans id="HLyVK-" />
          ) : state === "code" ? (
            <Trans id="O_6Ru0" />
          ) : (
            <Trans id="T0RvWL" />
          )}
        </p>
      </Stack>
      {state === "code" ? (
        <MfaProofCancelButtonView
          data-element-id="user-security-add-passkey-code-form"
          submitLabel={_({
            id: "xGVfLh",
          })}
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskeyProof}
          onSubmit={handleSubmit}
          onCancel={onCancel}
          loading={loading}
          error={error}
        />
      ) : null}
      {state === "intro" || state === "prompt" ? (
        <Stack layout="column" gap="3">
          {error ? (
            <Stack
              role="alert"
              layout="row"
              align="start"
              gap="2"
              className={joinClassNames(ERROR_NOTICE_CLASS)}
            >
              <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
              <Stack minZero grow>
                {error}
              </Stack>
            </Stack>
          ) : null}
          <Stack
            layout="row"
            className="flex-col-reverse"
            gap="2"
            responsiveRow
            extraClassName="sm:justify-end"
          >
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
              onClick={() => handleSubmit()}
            >
              {loading ? <LoadingSpinner /> : null}
              {error ? <Trans id="KDw4GX" /> : <Trans id="xGVfLh" />}
            </ThemedButton>
          </Stack>
        </Stack>
      ) : null}
      {state === "name" ? (
        <UserSecurityPasskeyNameFormView
          initialName={detectBrowserName()}
          submitLabel={
            isFirstFactor
              ? _({
                  id: "Mdgmj2",
                })
              : _({
                  id: "lI4Rqk",
                })
          }
          cancelLabel={_({
            id: "dEgA5A",
          })}
          onCancel={onCancel}
          loading={loading}
          error={error}
          onSubmit={handleSubmit2}
        />
      ) : null}
    </div>
  );
}
export { ChatUtilitiesApi, LoadingSpinnerApi };
export { MfaProofCancelButtonView };
export { UserSecurityPasskeyNameFormView };
export { MfaProofForm };
