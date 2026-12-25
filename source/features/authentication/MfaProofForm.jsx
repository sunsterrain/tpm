import { AddPasskeyPanel } from "./AddPasskeyPanel.jsx";

import { useLingui } from "@lingui/react";
import { browserSupportsWebAuthnAutofill } from "@simplewebauthn/browser";
import { useEffect, useState } from "react";

import { requestMfaEndpoint } from "./requestMfaEndpoint.js";
import {
  getMfaErrorMessage,
  getPasskeyErrorCode,
} from "./MfaVerificationForm.jsx";

const items = [
  "setup_expired",
  "passkey_not_verified",
  "passkey_already_registered",
  "mfa_not_enabled",
];

export function MfaProofForm({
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
  const [proofStep, setProofStep] = useState(needsCode ? "code" : "intro");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [credential, setCredential] = useState(null);
  const [setup, setSetup] = useState(null);
  const isBusy = loading || proofStep === "name";
  useEffect(() => {
    onBusyChange?.(isBusy);
  }, [isBusy, onBusyChange]);
  useEffect(() => () => onBusyChange?.(false), [onBusyChange]);
  const getPasskeySetupError = ({ json, method }) => {
    if (json?.error === "passkey_cancelled")
      return _({
        id: "K1UwrO" /* Your browser's passkey window was closed or timed out, so no passkey was added. Try again. */,
      });
    if (json?.error === "passkey_not_verified")
      return _({
        id: "4bJvmQ" /* The passkey couldn't be added. Try again. */,
      });
    if (json?.error === "setup_expired")
      return _({
        id: "T4PfLC" /* Adding this passkey took too long. Try again. */,
      });
    return getMfaErrorMessage({
      json,
      method,
    });
  };
  const requestPasskeySetup = async (mfaProof) => {
    const { ok, json } = await requestMfaEndpoint({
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
        : await requestPasskeySetup(mfaProof);
    if (options.error) {
      setLoading(false);
      if (options.error.error === "code_required") {
        setProofStep("code");
        return;
      }
      setError(
        getMfaErrorMessage({
          json: options.error,
          method: options.method,
        }),
      );
      return;
    }
    setProofStep("prompt");
    try {
      const proofCredential = await browserSupportsWebAuthnAutofill({
        optionsJSON: options.setup.options,
      });
      setCredential(proofCredential);
      setProofStep("name");
    } catch (error) {
      console.error(error);
      setError(
        getPasskeySetupError({
          json: getPasskeyErrorCode(error),
        }),
      );
      setProofStep("intro");
    } finally {
      setLoading(false);
    }
  };
  const savePasskeyName = async ({ name }) => {
    setLoading(true);
    setError(null);
    if (isFirstFactor) {
      onConfirmingChange?.(true);
    }
    const { ok, json } = await requestMfaEndpoint({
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
        getPasskeySetupError({
          json,
        }),
      );
      if (items.includes(json?.error)) {
        setCredential(null);
        setSetup(null);
        setProofStep(needsCode ? "code" : "intro");
      }
      return;
    }
    onAdded({
      passkey: json.passkey,
      recoveryCodes: json.recoveryCodes || null,
    });
  };
  return (
    <AddPasskeyPanel
      inDialog={inDialog}
      proofStep={proofStep}
      isFirstFactor={isFirstFactor}
      domain={domain}
      hasAuthenticator={hasAuthenticator}
      canUsePasskeyProof={canUsePasskeyProof}
      handleSubmit={handleSubmit}
      onCancel={onCancel}
      loading={loading}
      error={error}
      savePasskeyName={savePasskeyName}
    />
  );
}
