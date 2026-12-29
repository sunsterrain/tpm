import type { OrganizationSignIn } from "./useOrganizationSignIn.ts";
import { OrgLoginCodeStep } from "./OrgLoginCodeStep.tsx";
import { SsoConnectionList } from "./SsoConnectionList.tsx";
import { OrgLoginGoogleButton } from "./OrgLoginGoogleButton.tsx";
import { LoginOauthButton } from "../authentication/LoginOauthButton.tsx";

import { Trans } from "@lingui/react";

import { OrDivider } from "./ui/OrDivider.tsx";
import { Button } from "../../shared/ui/Button.tsx";

import { OrgLoginEmailStep } from "./OrgLoginEmailStep.tsx";
import { OrgLoginSsoSwitch } from "./OrgLoginSsoSwitch.tsx";
import type { HostConfig } from "../../shared/types";

interface OrgLoginPanelProps {
  hostConfig: HostConfig;
  allowChangeEmail: boolean;
  signIn: OrganizationSignIn;
}

export function OrgLoginPanel({ hostConfig, allowChangeEmail, signIn }: OrgLoginPanelProps) {
  const {
    setLoginFailure,
    isCodeSent,
    useAltLogin,
    isSsoSelected,
    setIsSsoSelected,
    emailLoginRequested,
    setEmailLoginRequested,
  } = signIn;
  const showEmailLogin = hostConfig.allowLoginWithEmail || emailLoginRequested;
  const canChooseLoginMethod = !useAltLogin && !isCodeSent && !emailLoginRequested;
  const isOwnerEmailLinkVisible =
    !hostConfig.allowLoginWithEmail && !emailLoginRequested && !isSsoSelected;
  return (
    <div data-element-id="org-login-panel" className="mx-auto w-full max-w-md">
      {isSsoSelected ? (
        <SsoConnectionList hostConfig={hostConfig} />
      ) : (
        <div>
          {hostConfig.allowGoogleLogin && canChooseLoginMethod ? (
            <div className="mt-4">
              <OrgLoginGoogleButton />
              {hostConfig.allowLoginWithEmail ? (
                <OrDivider>
                  <Trans id="or" />
                </OrDivider>
              ) : null}
            </div>
          ) : null}
          {showEmailLogin ? (
            <>
              {isCodeSent ? (
                <OrgLoginCodeStep hostConfig={hostConfig} signIn={signIn} />
              ) : (
                <OrgLoginEmailStep
                  hostConfig={hostConfig}
                  allowChangeEmail={allowChangeEmail}
                  signIn={signIn}
                />
              )}
            </>
          ) : null}
          {hostConfig.oauthConnections?.length && canChooseLoginMethod ? (
            <div className={hostConfig.allowLoginWithEmail ? "" : "mt-4"}>
              {hostConfig.allowLoginWithEmail ? (
                <OrDivider>
                  <Trans id="or" />
                </OrDivider>
              ) : null}
              {hostConfig.oauthConnections.map((oauthConnection: any) => (
                <LoginOauthButton connection={oauthConnection} key={oauthConnection.id} />
              ))}
            </div>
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
        <div
          data-element-id="org-login-owner-email-link-container"
          className="text-center mt-6 text-slate-600 dark:text-slate-400 text-sm"
        >
          <Button
            type="button"
            data-element-id="org-login-owner-email-link"
            className="hover:text-slate-900 dark:hover:text-white underline underline-offset-2"
            onClick={() => {
              setEmailLoginRequested(true);
              setLoginFailure("");
            }}
          >
            <Trans id="Workspace owner? Sign in with email" />
          </Button>
        </div>
      ) : null}
      {hostConfig.allowSSOLogin ||
      emailLoginRequested ||
      hostConfig.allowLoginWithEmail ||
      hostConfig.allowGoogleLogin ||
      hostConfig.oauthConnections?.length ? null : (
        <div className="text-center mt-4 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400">
          <Trans id="There are no login options available. Please contact the admin of this instance for more information." />
        </div>
      )}
    </div>
  );
}
