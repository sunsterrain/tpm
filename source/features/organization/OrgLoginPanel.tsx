import { Box } from "../../shared/ui/Box.tsx";
import { OrgLoginCodeStep } from "./OrgLoginCodeStep.tsx";
import { SsoConnectionList } from "./SsoConnectionList.tsx";
import { OrgLoginGoogleButton } from "./OrgLoginGoogleButton.tsx";
import { LoginOauthButton } from "../authentication/LoginOauthButton.tsx";

import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";

import { OrDivider } from "./ui/OrDivider.tsx";
import { Button } from "../../shared/ui/Button.tsx";

import { OrgLoginEmailStep } from "./OrgLoginEmailStep.tsx";
import { OrgLoginSsoSwitch } from "./OrgLoginSsoSwitch.tsx";
import type { HostConfig } from "../../shared/types";
import type { Dispatch, MouseEvent, ReactNode, RefObject, SetStateAction } from "react";

interface OrgLoginPanelProps {
  isSsoSelected: boolean;
  hostConfig: HostConfig;
  canChooseLoginMethod: boolean;
  showEmailLogin: boolean;
  isCodeSent: boolean;
  email: string;
  loginCodeInputRef: RefObject<HTMLInputElement | null>;
  isBusy: boolean;
  loginCode: string;
  setLoginCode: Dispatch<SetStateAction<string>>;
  verifyLoginCode: () => void;
  useAltLogin: boolean;
  setUseAltLogin: Dispatch<SetStateAction<boolean>>;
  setIsCodeSent: Dispatch<SetStateAction<boolean>>;
  organizationLoginFailedMessage: ReactNode;
  emailInputRef: RefObject<HTMLInputElement | null>;
  passkeySignIn: {
    available: boolean;
    signingIn: boolean;
    error: string;
    signInWithPasskey: () => Promise<void>;
    clearError: () => void;
  };
  signingIn: boolean;
  allowChangeEmail: boolean;
  setEmail: Dispatch<SetStateAction<string>>;
  cancelQueuedSend: () => void;
  requestLoginEmail: () => void;
  isCaptchaRequired: boolean;
  handleCloudLoginCaptchaVerify: (token: string) => void;
  handleCloudLoginCaptchaOff: () => void;
  handleCloudLoginCaptchaError: () => void;
  refreshKey: number;
  unverifiedOrg: any;
  onResendVerification: (event: MouseEvent<any>) => void;
  isSubmitting: boolean;
  loginErrorMessage: ReactNode;
  isQueued: boolean;
  hasCaptchaError: boolean;
  message: ReactNode;
  emailLoginRequested: boolean;
  setEmailLoginRequested: Dispatch<SetStateAction<boolean>>;
  setLoginFailure: (value: string) => void;
  setIsSsoSelected: Dispatch<SetStateAction<boolean>>;
  isOwnerEmailLinkVisible: boolean;
}

export function OrgLoginPanel({
  isSsoSelected,
  hostConfig,
  canChooseLoginMethod,
  showEmailLogin,
  isCodeSent,
  email,
  loginCodeInputRef,
  isBusy,
  loginCode,
  setLoginCode,
  verifyLoginCode,
  useAltLogin,
  setUseAltLogin,
  setIsCodeSent,
  organizationLoginFailedMessage,
  emailInputRef,
  passkeySignIn,
  signingIn,
  allowChangeEmail,
  setEmail,
  cancelQueuedSend,
  requestLoginEmail,
  isCaptchaRequired,
  handleCloudLoginCaptchaVerify,
  handleCloudLoginCaptchaOff,
  handleCloudLoginCaptchaError,
  refreshKey,
  unverifiedOrg,
  onResendVerification,
  isSubmitting,
  loginErrorMessage,
  isQueued,
  hasCaptchaError,
  message,
  emailLoginRequested,
  setEmailLoginRequested,
  setLoginFailure,
  setIsSsoSelected,
  isOwnerEmailLinkVisible,
}: OrgLoginPanelProps) {
  return (
    <Stack data-element-id="org-login-panel" mx="auto" fullWidth maxWidth="md">
      {isSsoSelected ? (
        <SsoConnectionList hostConfig={hostConfig} />
      ) : (
        <div>
          {hostConfig.allowGoogleLogin && canChooseLoginMethod ? (
            <Stack mt="4">
              <OrgLoginGoogleButton />
              {hostConfig.allowLoginWithEmail ? (
                <OrDivider>
                  <Trans id="BzEFor" /* or */ />
                </OrDivider>
              ) : null}
            </Stack>
          ) : null}
          {showEmailLogin ? (
            <>
              {isCodeSent ? (
                <OrgLoginCodeStep
                  email={email}
                  loginCodeInputRef={loginCodeInputRef}
                  isBusy={isBusy}
                  loginCode={loginCode}
                  setLoginCode={setLoginCode}
                  verifyLoginCode={verifyLoginCode}
                  hostConfig={hostConfig}
                  useAltLogin={useAltLogin}
                  setUseAltLogin={setUseAltLogin}
                  setIsCodeSent={setIsCodeSent}
                  organizationLoginFailedMessage={organizationLoginFailedMessage}
                />
              ) : (
                <OrgLoginEmailStep
                  email={email}
                  setEmail={setEmail}
                  emailInputRef={emailInputRef}
                  useAltLogin={useAltLogin}
                  setUseAltLogin={setUseAltLogin}
                  passkeySignIn={passkeySignIn}
                  signingIn={signingIn}
                  isSubmitting={isSubmitting}
                  allowChangeEmail={allowChangeEmail}
                  cancelQueuedSend={cancelQueuedSend}
                  requestLoginEmail={requestLoginEmail}
                  isCaptchaRequired={isCaptchaRequired}
                  handleCloudLoginCaptchaVerify={handleCloudLoginCaptchaVerify}
                  handleCloudLoginCaptchaOff={handleCloudLoginCaptchaOff}
                  handleCloudLoginCaptchaError={handleCloudLoginCaptchaError}
                  refreshKey={refreshKey}
                  unverifiedOrg={unverifiedOrg}
                  onResendVerification={onResendVerification}
                  loginErrorMessage={loginErrorMessage}
                  isBusy={isBusy}
                  isQueued={isQueued}
                  hasCaptchaError={hasCaptchaError}
                  message={message}
                  emailLoginRequested={emailLoginRequested}
                  setEmailLoginRequested={setEmailLoginRequested}
                  setLoginFailure={setLoginFailure}
                />
              )}
            </>
          ) : null}
          {hostConfig.oauthConnections?.length && canChooseLoginMethod ? (
            <Box mt={hostConfig.allowLoginWithEmail ? undefined : "4"}>
              {hostConfig.allowLoginWithEmail ? (
                <OrDivider>
                  <Trans id="BzEFor" /* or */ />
                </OrDivider>
              ) : null}
              {hostConfig.oauthConnections.map((oauthConnection: any) => (
                <LoginOauthButton connection={oauthConnection} key={oauthConnection.id} />
              ))}
            </Box>
          ) : null}
        </div>
      )}
      {hostConfig.allowSSOLogin && canChooseLoginMethod ? (
        <OrgLoginSsoSwitch
          hostConfig={hostConfig}
          isSsoSelected={isSsoSelected}
          setIsSsoSelected={setIsSsoSelected}
        />
      ) : null}
      {isOwnerEmailLinkVisible ? (
        <Stack
          data-element-id="org-login-owner-email-link-container"
          textAlign="center"
          mt="6"
          tone="body"
          textSize="sm"
        >
          <Button
            type="button"
            data-element-id="org-login-owner-email-link"
            hoverTone="strong"
            underline
            className="underline-offset-2"
            onClick={() => {
              setEmailLoginRequested(true);
              setLoginFailure("");
            }}
          >
            <Trans id="IqAWxf" /* Workspace owner? Sign in with email */ />
          </Button>
        </Stack>
      ) : null}
      {hostConfig.allowSSOLogin ||
      emailLoginRequested ||
      hostConfig.allowLoginWithEmail ||
      hostConfig.allowGoogleLogin ||
      hostConfig.oauthConnections?.length ? null : (
        <Stack textAlign="center" mt="4" surface="errorNotice">
          <Trans
            id="_6BsWs" /* There are no login options available. Please contact the admin of this instance for more i... */
          />
        </Stack>
      )}
    </Stack>
  );
}
