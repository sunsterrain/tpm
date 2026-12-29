import { OrgLoginPanel } from "./OrgLoginPanel.tsx";
import { CONNECTION_TRUST_DESTINATION_KEY } from "../authentication/authenticationConstants.ts";
import { useHostedUser } from "../account/HostedUserProvider.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { TrustConnection } from "../authentication/TrustConnection.tsx";
import { MfaLogin } from "../authentication/MfaLogin.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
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
  const { i18n, _: translate } = useLingui();
  const {
    loginFailure,
    setLoginFailure,
    email,
    setEmail,
    isCaptchaRequired,
    refreshKey,
    hasCaptchaError,
    updateTurnstileSkipped,
    handleCaptchaToken,
    isCodeSent,
    setIsCodeSent,
    loginCode,
    setLoginCode,
    isVerifyingCode,
    setIsVerifyingCode,
    useAltLogin,
    setUseAltLogin,
    isSsoSelected,
    setIsSsoSelected,
    emailLoginRequested,
    setEmailLoginRequested,
    unverifiedOrg,
    isSubmitting,
    mfaLogin,
    setMfaLogin,
    pendingTrust,
    setPendingTrust,
    loginCodeInputRef,
    emailInputRef,
    handleRefreshMethods,
    removeConnectionTrustFromURL,
    handleVerified,
    removeMfaFromURL,
    onSignedIn,
    passkeySignIn,
    resendVerificationEmail,
    verifyLoginCode,
    emailRef,
    isQueued,
    requestSend,
    cancelQueuedSend,
    handleCloudLoginCaptchaError,
  } = useOrganizationSignIn({
    defaultEmail,
    hostConfig,
    user,
    chatRuntimeContext,
    onLoggedIn,
    allowChangeEmail,
    i18n,
  });
  const isEmailLoginAllowed = hostConfig.allowLoginWithEmail || emailLoginRequested;
  const canChooseLoginMethod = !useAltLogin && !isCodeSent && !mfaLogin && !emailLoginRequested;
  const isOwnerEmailLinkVisible =
    !hostConfig.allowLoginWithEmail && !emailLoginRequested && !isSsoSelected;
  const requestLoginEmail = () => {
    if (email) {
      emailRef.current = email;
      requestSend();
    }
  };
  const signingIn = isVerifyingCode || passkeySignIn.signingIn;
  const allowPublicUse = hostConfig.allowPublicUse && hostConfig.publicModeAllowSignUp;
  let message = <Trans id="11JwGr" /* Login with email */ />;
  if (isQueued) {
    message = <Trans id="QOq-NN" /* Verifying… */ />;
  } else if (allowPublicUse) {
    message = <Trans id="FK_gUg" /* Login / Signup */ />;
  }
  const loginErrorMessage = loginFailure || passkeySignIn.error;
  if (pendingTrust) {
    return (
      <Stack mx="auto" fullWidth maxWidth="md">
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
      </Stack>
    );
  }
  if (mfaLogin) {
    return (
      <Stack mx="auto" fullWidth maxWidth="md">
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
      </Stack>
    );
  }
  return (
    <OrgLoginPanel
      isSsoSelected={isSsoSelected}
      hostConfig={hostConfig}
      canChooseLoginMethod={canChooseLoginMethod}
      showEmailLogin={isEmailLoginAllowed}
      isCodeSent={isCodeSent}
      email={email}
      loginCodeInputRef={loginCodeInputRef}
      isBusy={isVerifyingCode}
      loginCode={loginCode}
      setLoginCode={setLoginCode}
      verifyLoginCode={verifyLoginCode}
      useAltLogin={useAltLogin}
      setUseAltLogin={setUseAltLogin}
      setIsCodeSent={setIsCodeSent}
      organizationLoginFailedMessage={loginFailure}
      emailInputRef={emailInputRef}
      passkeySignIn={passkeySignIn}
      signingIn={signingIn}
      allowChangeEmail={allowChangeEmail}
      setEmail={setEmail}
      cancelQueuedSend={cancelQueuedSend}
      requestLoginEmail={requestLoginEmail}
      isCaptchaRequired={isCaptchaRequired}
      handleCloudLoginCaptchaVerify={handleCaptchaToken}
      handleCloudLoginCaptchaOff={updateTurnstileSkipped}
      handleCloudLoginCaptchaError={handleCloudLoginCaptchaError}
      refreshKey={refreshKey}
      unverifiedOrg={unverifiedOrg}
      onResendVerification={resendVerificationEmail}
      isSubmitting={isSubmitting}
      loginErrorMessage={loginErrorMessage}
      isQueued={isQueued}
      hasCaptchaError={hasCaptchaError}
      message={message}
      emailLoginRequested={emailLoginRequested}
      setEmailLoginRequested={setEmailLoginRequested}
      setLoginFailure={setLoginFailure}
      setIsSsoSelected={setIsSsoSelected}
      isOwnerEmailLinkVisible={isOwnerEmailLinkVisible}
    />
  );
}
