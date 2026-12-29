import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { Trans } from "@lingui/react";

import { OrDivider } from "./ui/OrDivider.tsx";
import { BackArrowIcon } from "./ui/BackArrowIcon.tsx";
import type { HostConfig } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface OrgLoginSsoSwitchProps {
  hostConfig: HostConfig;
  isSsoSelected: boolean;
  setIsSsoSelected: Dispatch<SetStateAction<boolean>>;
}

/** Switches between single sign-on and the other ways to log in. */
export function OrgLoginSsoSwitch({
  hostConfig,
  isSsoSelected,
  setIsSsoSelected,
}: OrgLoginSsoSwitchProps) {
  return isSsoSelected ? (
    <div className={hostConfig.allowLoginWithEmail ? "" : "mt-8"}>
      {hostConfig.allowLoginWithEmail ? (
        <OrDivider>
          <Trans id="or" />
        </OrDivider>
      ) : null}
      <ThemedButton
        data-element-id="org-login-use-email-button"
        className="w-full !text-sm !h-11"
        theme="slate"
        onClick={() => setIsSsoSelected(false)}
      >
        {hostConfig.allowLoginWithEmail ? (
          <>
            <span>
              <Trans id="Login with email" />
            </span>
          </>
        ) : (
          <>
            <BackArrowIcon />
            <span>
              <Trans id="Back to options" />
            </span>
          </>
        )}
      </ThemedButton>
    </div>
  ) : (
    <div className="mt-4">
      <ThemedButton
        data-element-id="org-login-use-sso-button"
        className="w-full !text-sm !h-11"
        theme="outline"
        onClick={() => setIsSsoSelected(true)}
      >
        <span>
          <Trans id="Use single sign-on (SSO)" />
        </span>
      </ThemedButton>
    </div>
  );
}
