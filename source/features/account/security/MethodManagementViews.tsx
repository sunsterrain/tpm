import { RenamePasskeyPanel } from "./RenamePasskeyPanel.tsx";
import { RemovePasskeyPanel } from "./RemovePasskeyPanel.tsx";
import { RemoveAuthenticatorPanel } from "./RemoveAuthenticatorPanel.tsx";
import type { ReactNode } from "react";

interface MethodManagementViewsProps {
  activeView: string;
  passkey: any;
  loading: boolean;
  error: ReactNode;
  needsProof: boolean;
  hasAuthenticator: boolean;
  canUsePasskey: boolean;
  requests: any;
}

/** Renaming or removing a passkey, and removing the authenticator app. */
export function MethodManagementViews({
  activeView,
  passkey,
  loading,
  error,
  needsProof,
  hasAuthenticator,
  canUsePasskey,
  requests,
}: MethodManagementViewsProps) {
  const { renamePasskey, showOverview, removePasskey, removeAuthenticator } = requests;
  return (
    <>
      {activeView === "renamePasskey" && passkey ? (
        <RenamePasskeyPanel
          name={passkey.name}
          loading={loading}
          error={error}
          onSubmit={renamePasskey}
          onCancel={showOverview}
        />
      ) : null}
      {activeView === "removePasskey" && passkey ? (
        <RemovePasskeyPanel
          passkey={passkey}
          needsProof={needsProof}
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskey}
          loading={loading}
          error={error}
          onConfirm={removePasskey}
          onCancel={showOverview}
        />
      ) : null}
      {activeView === "removeAuthenticator" ? (
        <RemoveAuthenticatorPanel
          needsProof={needsProof}
          canUsePasskey={canUsePasskey}
          loading={loading}
          error={error}
          onConfirm={removeAuthenticator}
          onCancel={showOverview}
        />
      ) : null}
    </>
  );
}
