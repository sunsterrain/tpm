import type { Message, Translate } from "../../shared/types";
import { nextRequestID, setPendingUserID, releasePending } from "./recoveryCodesRequestState.ts";
import { requestMfaEndpoint } from "../authentication/requestMfaEndpoint.ts";
import { getMfaErrorMessage } from "../authentication/MfaVerificationForm.tsx";
import { toast } from "react-hot-toast";
import type { ReactElement, Dispatch, SetStateAction } from "react";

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
}: {
  setError: Dispatch<any>;
  showSecurityView: (nextView: string) => void;
  isCurrentUserReady: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  sessionUserID: string;
  refreshStatus: () => Promise<void>;
  deliverRecoveryCodes: (value: { requestID: number; codes: any; entryName: string }) => boolean;
  entryName: string;
  setCodes: Dispatch<any>;
  translate: Translate;
  setPasskey: (value: boolean | null) => void;
  setNeedsProof: Dispatch<SetStateAction<boolean>>;
  json: Record<string, any>;
  passkey: any;
}) {
  const showOverview = () => handleUpdateState("overview");
  const handleUpdateState = (nextView: string) => {
    setError(null);
    showSecurityView(nextView);
  };
  const requestNewCodes = async ({
    confirmRotation,
    ...rest
  }: {
    confirmRotation: any;
    [name: string]: any;
  }) => {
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
  const submitSecurityForm = async (body: any) => {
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
  const openPasskeyView = ({ nextView, passkey }: { nextView: string; passkey: boolean }) => {
    setPasskey(passkey || null);
    setNeedsProof(!json?.canChangePasskeysWithoutCode);
    handleUpdateState(nextView);
  };
  const showOverviewWithMessage = async ({
    message,
  }: {
    message: string | ReactElement | ((arg: any) => string | ReactElement | null);
  }) => {
    toast.success(message);
    setLoading(true);
    await refreshStatus();
    setLoading(false);
    handleUpdateState("overview");
    setPasskey(null);
  };
  const handleMissingPasskey = async ({ json }: { json: Record<string, any> }) => {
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
  const renamePasskey = async ({ name }: { name: string }) => {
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
    await showOverviewWithMessage({
      message: translate({
        id: "E14hKK" /* Passkey renamed. */,
      }),
    });
  };
  const removePasskey = async (mfaProof: any) => {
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
      await showOverviewWithMessage({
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
  const removeAuthenticator = async (mfaProof: any) => {
    setLoading(true);
    setError(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "/totp/remove",
      body: mfaProof || {},
    });
    setLoading(false);
    if (ok) {
      await showOverviewWithMessage({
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
    showOverviewWithMessage,
    renamePasskey,
    removePasskey,
    removeAuthenticator,
  };
}
