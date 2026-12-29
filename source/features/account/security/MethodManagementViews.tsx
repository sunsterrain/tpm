import type { Passkey } from "../../../shared/types";
import { RenamePasskeyPanel } from "./RenamePasskeyPanel.tsx";
import { RemovePasskeyPanel } from "./RemovePasskeyPanel.tsx";
import { RemoveMethodPanel } from "./RemoveMethodPanel.tsx";
import { Trans, useLingui } from "@lingui/react";
import type { ReactNode, ComponentProps } from "react";

/** Asks to confirm removing the authenticator app. */
function RemoveAuthenticatorPanel({
  ...props
}: WithDefaults<
  ComponentProps<typeof RemoveMethodPanel>,
  "elementID" | "proofFormElementID" | "title" | "description" | "confirmLabel"
>) {
  const { _: translate } = useLingui();
  return (
    <RemoveMethodPanel
      elementID="user-security-remove-authenticator"
      proofFormElementID="user-security-remove-authenticator-proof-form"
      title={<Trans id="6cnTsp" /* Remove the authenticator app? */ />}
      description={
        <Trans
          id="hHcHgR" /* You won't be able to log in with codes from it. Your passkeys and recovery codes keep work... */
        />
      }
      confirmLabel={translate({ id: "OH33zi" /* Remove authenticator app */ })}
      hasAuthenticator={true}
      {...props}
    />
  );
}

interface MethodManagementViewsProps {
  activeView: string;
  passkey: Passkey | null | undefined;
  loading: boolean;
  error: ReactNode;
  needsProof: boolean;
  hasAuthenticator: boolean;
  canUsePasskey: boolean;
  requests: { renamePasskey: any; showOverview: any; removePasskey: any; removeAuthenticator: any };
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
