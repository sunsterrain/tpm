import { RenamePasskeyPanel } from "./RenamePasskeyPanel.jsx";
import { RemovePasskeyPanel } from "./RemovePasskeyPanel.jsx";
import { RemoveAuthenticatorPanel } from "./RemoveAuthenticatorPanel.jsx";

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
}) {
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
