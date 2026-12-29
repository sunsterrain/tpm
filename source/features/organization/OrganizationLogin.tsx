import { OrgLoginPanel } from "./OrgLoginPanel.tsx";
import { CONNECTION_TRUST_DESTINATION_KEY } from "../authentication/authenticationConstants.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui } from "@lingui/react";
import { TrustConnection } from "../authentication/TrustConnection.tsx";
import { MfaLogin } from "../authentication/MfaLogin.tsx";

import { useOrganizationSignIn } from "./useOrganizationSignIn.ts";
import type { HostConfig } from "../../shared/types";

interface OrganizationLoginProps {
  hostConfig: HostConfig;
  onLoggedIn: () => void;
  defaultEmail?: string;
  allowChangeEmail?: boolean;
}

export function OrganizationLogin({
  hostConfig,
  onLoggedIn,
  defaultEmail = "",
  allowChangeEmail = true,
}: OrganizationLoginProps) {
  const chatRuntimeContext = useChatRuntimeContext();
  const { user } = useHostedUser();
  const { i18n } = useLingui();
  const signIn = useOrganizationSignIn({
    defaultEmail,
    hostConfig,
    user,
    chatRuntimeContext,
    onLoggedIn,
    allowChangeEmail,
    i18n,
  });
  const {
    setLoginFailure,
    setIsCodeSent,
    setLoginCode,
    setIsVerifyingCode,
    mfaLogin,
    setMfaLogin,
    pendingTrust,
    setPendingTrust,
    handleRefreshMethods,
    removeConnectionTrustFromURL,
    handleVerified,
    removeMfaFromURL,
    onSignedIn,
  } = signIn;
  if (pendingTrust) {
    return (
      <div className="mx-auto w-full max-w-md">
        <TrustConnection
          maskedEmail={pendingTrust.maskedEmail}
          connectionType={pendingTrust.connectionType}
          connectionName={pendingTrust.connectionName}
          onVerified={handleVerified}
          onStartOver={() => {
            setPendingTrust(null);
            removeConnectionTrustFromURL();
          }}
        />
      </div>
    );
  }
  if (mfaLogin) {
    return (
      <div className="mx-auto w-full max-w-md">
        <MfaLogin
          workspaceName={hostConfig.name}
          adminContactEmail={mfaLogin.adminContactEmail}
          methods={mfaLogin.methods}
          onRefreshMethods={handleRefreshMethods}
          lostAccessHelp={mfaLogin.lostAccessHelp}
          onStartOver={() => {
            setMfaLogin(null);
            setLoginCode("");
            setIsCodeSent(false);
            setIsVerifyingCode(false);
            setLoginFailure("");
            removeMfaFromURL();
            window.sessionStorage.removeItem(CONNECTION_TRUST_DESTINATION_KEY);
          }}
          onVerified={(event) => {
            removeMfaFromURL();
            const redirectPath =
              event?.redirectPath ||
              window.sessionStorage.getItem(CONNECTION_TRUST_DESTINATION_KEY);
            window.sessionStorage.removeItem(CONNECTION_TRUST_DESTINATION_KEY);
            if (redirectPath) {
              window.location.href = redirectPath;
              return;
            }
            onSignedIn();
          }}
        />
      </div>
    );
  }
  return (
    <OrgLoginPanel hostConfig={hostConfig} allowChangeEmail={allowChangeEmail} signIn={signIn} />
  );
}
