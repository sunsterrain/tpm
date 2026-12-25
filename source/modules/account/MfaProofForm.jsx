import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { DialogSectionHeading } from "../ui/DialogSectionHeading.jsx";
import { useLingui, Trans } from "@lingui/react";
import { browserSupportsWebAuthnAutofill } from "@simplewebauthn/browser";
import { useEffect, useState } from "react";
import { ERROR_NOTICE_CLASS } from "../ui/AccountFormStyles.jsx";
import { MutedText } from "../components/ui/MutedText.jsx";
import {
  getMfaErrorMessage,
  handlePathBody,
  getPasskeyErrorCode,
  detectBrowserName,
} from "./MfaVerificationForm.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import "../ui/StyledTextInput.jsx";
import { MfaProofCancelButton as MfaProofCancelButtonView } from "./MfaProofFormParts/MfaProofCancelButton.jsx";
import { UserSecurityPasskeyNameForm as UserSecurityPasskeyNameFormView } from "./MfaProofFormParts/UserSecurityPasskeyNameForm.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WarningAlert } from "../components/blocks/WarningAlert.jsx";
const items = [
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
  const { _ } = useLingui();
  const [state, setState] = useState(needsCode ? "code" : "intro");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [credential, setCredential] = useState(null);
  const [setup, setSetup] = useState(null);
  const loading2 = loading || state === "name";
  useEffect(() => {
    onBusyChange?.(loading2);
  }, [loading2, onBusyChange]);
  useEffect(() => () => onBusyChange?.(false), [onBusyChange]);
  const getMfaErrorMessage2 = ({ json, method }) =>
    json?.error === "passkey_cancelled"
      ? _({
          id: "K1UwrO" /* Your browser's passkey window was closed or timed out, so no passkey was added. Try again. */,
        })
      : json?.error === "passkey_not_verified"
        ? _({
            id: "4bJvmQ" /* The passkey couldn't be added. Try again. */,
          })
        : json?.error === "setup_expired"
          ? _({
              id: "T4PfLC" /* Adding this passkey took too long. Try again. */,
            })
          : getMfaErrorMessage({
              json,
              method,
            });
  const updateState = async (mfaProof) => {
    const { ok, json } = await handlePathBody({
      path: "/passkeys/setup",
      body: mfaProof || {},
    });
    if (!ok)
      return {
        error: json,
        method: mfaProof?.method,
      };
    const setup = {
      options: json.options,
      expiresAt: Date.now() + 1e3 * json.expiresInSeconds,
    };
    setSetup(setup);
    return {
      setup,
    };
  };
  const handleSubmit = async (mfaProof) => {
    setLoading(true);
    setError(null);
    const options =
      !mfaProof && setup && setup.expiresAt - 15e3 > Date.now()
        ? {
            setup,
          }
        : await updateState(mfaProof);
    if (options.error) {
      setLoading(false);
      return options.error.error === "code_required"
        ? void setState("code")
        : void setError(
            getMfaErrorMessage({
              json: options.error,
              method: options.method,
            }),
          );
    }
    setState("prompt");
    try {
      const proofCredential = await browserSupportsWebAuthnAutofill({
        optionsJSON: options.setup.options,
      });
      setCredential(proofCredential);
      setState("name");
    } catch (error) {
      console.error(error);
      setError(
        getMfaErrorMessage2({
          json: getPasskeyErrorCode(error),
        }),
      );
      setState("intro");
    } finally {
      setLoading(false);
    }
  };
  const handleSubmit2 = async ({ name }) => {
    setLoading(true);
    setError(null);
    if (isFirstFactor) {
      onConfirmingChange?.(true);
    }
    const { ok, json } = await handlePathBody({
      path: "/passkeys/confirm",
      body: {
        credential,
        name,
      },
    });
    setLoading(false);
    if (!ok) {
      if (isFirstFactor) {
        onConfirmingChange?.(false);
      }
      setError(
        getMfaErrorMessage2({
          json,
        }),
      );
      if (items.includes(json?.error)) {
        setCredential(null);
        setSetup(null);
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
            <Trans id="uc0BGW" /* Name your passkey */ />
          ) : isFirstFactor ? (
            <Trans id="ATqnD6" /* Set up a passkey */ />
          ) : (
            <Trans id="Oa4IM-" /* Add a passkey */ />
          )}
        </DialogSectionHeading>
        <MutedText as="p">
          {state === "name" && isFirstFactor && domain ? (
            <Trans
              id="MYXSnN"
              /* Name this passkey to turn on 2FA. It works only at {domain}. To log in in the desktop app... */ values={{
                domain,
              }}
            />
          ) : state === "name" ? (
            <Trans id="HLyVK-" /* Name this passkey to finish adding it. */ />
          ) : state === "code" ? (
            <Trans
              id="O_6Ru0" /* Confirm it's you before you add a passkey. */
            />
          ) : (
            <Trans
              id="T0RvWL" /* Your browser will ask for your fingerprint, face, screen lock or a security key. */
            />
          )}
        </MutedText>
      </Stack>
      {state === "code" ? (
        <MfaProofCancelButtonView
          data-element-id="user-security-add-passkey-code-form"
          submitLabel={_({
            id: "xGVfLh" /* Continue */,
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
        <Column gap="3">
          {error ? (
            <WarningAlert className={joinClassNames(ERROR_NOTICE_CLASS)}>
              <Stack minZero grow>
                {error}
              </Stack>
            </WarningAlert>
          ) : null}
          <Row
            className="flex-col-reverse"
            gap="2"
            responsiveRow
            extraClassName="sm:justify-end"
            align="none"
          >
            <ThemedButton
              data-element-id="user-security-add-passkey-cancel-button"
              theme="light-slate"
              disabled={loading}
              onClick={onCancel}
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="user-security-add-passkey-continue-button"
              disabled={loading}
              onClick={() => handleSubmit()}
            >
              {loading ? <LoadingSpinner /> : null}
              {error ? (
                <Trans id="KDw4GX" /* Try again */ />
              ) : (
                <Trans id="xGVfLh" /* Continue */ />
              )}
            </ThemedButton>
          </Row>
        </Column>
      ) : null}
      {state === "name" ? (
        <UserSecurityPasskeyNameFormView
          initialName={detectBrowserName()}
          submitLabel={
            isFirstFactor
              ? _({
                  id: "Mdgmj2" /* Turn on 2FA */,
                })
              : _({
                  id: "lI4Rqk" /* Save passkey */,
                })
          }
          cancelLabel={_({
            id: "dEgA5A" /* Cancel */,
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
export { MfaProofCancelButtonView };
export { UserSecurityPasskeyNameFormView };
export { MfaProofForm };
