import { nextRequestID, setPendingUserID, releasePending } from "./recoveryCodesRequestState.js";
import { requestMfaEndpoint } from "../authentication/requestMfaEndpoint.js";
import { getMfaErrorMessage } from "../authentication/MfaVerificationForm.jsx";
import { toast } from "react-hot-toast";

/** The requests behind the buttons of the security screens. */
export function useSecurityRequests({
  setError,
  showSecurityView,
  isCurrentUserReady,
  setLoading,
  sessionUserID,
  refreshStatus,
  deliverRecoveryCodes,
  entryName,
  setCodes,
  translate,
  setPasskey,
  setNeedsProof,
  json,
  passkey,
}) {
  const showOverview = () => handleUpdateState("overview");
  const handleUpdateState = (nextView) => {
    setError(null);
    showSecurityView(nextView);
  };
  const requestNewCodes = async ({ confirmRotation, ...rest }) => {
    if (!isCurrentUserReady) return;
    setLoading(true);
    setError(null);
    const currentRequestID = nextRequestID();
    setPendingUserID(sessionUserID);
    const { ok, json } = await requestMfaEndpoint({
      path: "/recovery-codes",
      body: {
        ...rest,
        confirmRotation,
      },
    });
    releasePending(sessionUserID);
    setLoading(false);
    if (!ok) {
      setError(
        getMfaErrorMessage({
          json,
          method: rest.method,
        }),
      );
      if (!rest.method) {
        await refreshStatus();
      }
      return;
    }
    if (
      deliverRecoveryCodes({
        requestID: currentRequestID,
        codes: json.recoveryCodes,
        entryName,
      })
    ) {
      setCodes(json.recoveryCodes);
      showSecurityView("codes");
    }
  };
  const submitSecurityForm = async (body) => {
    setLoading(true);
    setError(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "/disable",
      body,
    });
    setLoading(false);
    if (ok) {
      toast.success(
        translate({
          id: "2uXa5J" /* Two-factor authentication turned off. */,
        }),
      );
      await refreshStatus();
      handleUpdateState("overview");
    } else
      setError(
        getMfaErrorMessage({
          json,
          method: body.method,
        }),
      );
  };
  const openPasskeyView = ({ nextView, passkey }) => {
    setPasskey(passkey || null);
    setNeedsProof(!json?.canChangePasskeysWithoutCode);
    handleUpdateState(nextView);
  };
  const handleRefreshStatus = async ({ message }) => {
    toast.success(message);
    setLoading(true);
    await refreshStatus();
    setLoading(false);
    handleUpdateState("overview");
    setPasskey(null);
  };
  const handleMissingPasskey = async ({ json }) => {
    if (json?.error !== "passkey_not_found") return false;
    toast.error(
      getMfaErrorMessage({
        json,
      }),
    );
    setLoading(true);
    await refreshStatus();
    setLoading(false);
    handleUpdateState("overview");
    setPasskey(null);
    return true;
  };
  const renamePasskey = async ({ name }) => {
    setLoading(true);
    setError(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "/passkeys/rename",
      body: {
        passkeyID: passkey.id,
        name,
      },
    });
    setLoading(false);
    if (!ok) {
      if (
        await handleMissingPasskey({
          json,
        })
      )
        return;
      setError(
        getMfaErrorMessage({
          json,
        }),
      );
      return;
    }
    await handleRefreshStatus({
      message: translate({
        id: "E14hKK" /* Passkey renamed. */,
      }),
    });
  };
  const handleMfaProofCancelButtonSubmit = async (mfaProof) => {
    setLoading(true);
    setError(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "/passkeys/remove",
      body: {
        passkeyID: passkey.id,
        ...mfaProof,
      },
    });
    setLoading(false);
    if (ok) {
      await handleRefreshStatus({
        message: translate({
          id: "fdadZs" /* Passkey removed. */,
        }),
      });
    } else if (
      !(await handleMissingPasskey({
        json,
      }))
    ) {
      if (json?.error === "code_required") {
        setNeedsProof(true);
      } else {
        setError(
          getMfaErrorMessage({
            json,
            method: mfaProof?.method,
          }),
        );
      }
    }
  };
  const createRecoveryCodes = async (mfaProof) => {
    setLoading(true);
    setError(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "/totp/remove",
      body: mfaProof || {},
    });
    setLoading(false);
    if (ok) {
      await handleRefreshStatus({
        message: translate({
          id: "OBswWE" /* Authenticator app removed. */,
        }),
      });
    } else if (json?.error === "code_required") {
      setNeedsProof(true);
    } else {
      setError(
        getMfaErrorMessage({
          json,
          method: mfaProof?.method,
        }),
      );
    }
  };
  return {
    showOverview,
    handleUpdateState,
    requestNewCodes,
    submitSecurityForm,
    openPasskeyView,
    handleRefreshStatus,
    renamePasskey,
    handleMfaProofCancelButtonSubmit,
    createRecoveryCodes,
  };
}
