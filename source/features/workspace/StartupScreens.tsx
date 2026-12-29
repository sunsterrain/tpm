import { Trans } from "@lingui/react";
import { PageMetadata } from "../marketing/PageMetadata.tsx";
import { MfaRequired } from "../authentication/MfaRequired.tsx";
import { LoginPageLayout } from "../authentication/LoginPageLayout.tsx";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { CenteredNoticeText } from "./ui/CenteredNoticeText.tsx";

import { FullScreenNotice } from "./ui/FullScreenNotice.tsx";
import type { HostConfig } from "../../shared/types";

/** Shown when the app is embedded in a page and the browser blocks third-party cookies. */
export function ThirdPartyCookiesNotice() {
  return (
    <FullScreenNotice>
      <div className="font-medium text-center text-gray-700">
        <Trans id="Sorry, your browser does not support embedded content. (Third-party cookies are disabled)" />
      </div>
      <LinkButton
        data-element-id="embed-open-popup-button"
        onClick={() => {
          window.open(
            window.location.href,
            "TypingMind",
            `width=${window.innerWidth},height=${window.innerHeight}`,
          );
        }}
        className="font-medium text-sm text-center"
      >
        <Trans id="Open in new Popup" />
      </LinkButton>
      <LinkButton
        data-element-id="embed-open-tab-button"
        onClick={() => {
          window.open(window.location.href, "_blank");
        }}
        className="font-medium text-sm text-center"
      >
        <Trans id="Open in new Tab" />
      </LinkButton>
    </FullScreenNotice>
  );
}

/** Shown when the app is opened over plain HTTP, where the browser blocks features it needs. */
export function InsecureOriginNotice() {
  const { protocol, hostname } = window.location;
  return (
    <FullScreenNotice>
      <CenteredNoticeText>
        <Trans
          id={
            'The app must be deployed on a server with HTTPS protocol or on a "localhost" hostname. Please update your server settings and reload the app.'
          }
        />
      </CenteredNoticeText>
      <CenteredNoticeText>
        <div>
          <Trans
            id={'Current protocol: "{protocol}"'}
            values={{
              protocol,
            }}
          />
        </div>
        <div>
          <Trans
            id={'Current hostname: "{hostname}"'}
            values={{
              hostname,
            }}
          />
        </div>
      </CenteredNoticeText>
    </FullScreenNotice>
  );
}

/** Shown when the workspace asks for two-factor authentication before anything else. */
export function MfaRequiredScreen({
  hostConfig,
  onLogout,
}: {
  hostConfig: HostConfig;
  onLogout: () => void;
}) {
  return (
    <div className="custom-theme">
      <PageMetadata hostConfig={hostConfig} />
      <MfaRequired
        requirement={hostConfig.mfaRequirement}
        workspaceName={hostConfig.name}
        onLogout={onLogout}
        logoutClearsLocalData={true}
      />
    </div>
  );
}

/** The login page of a workspace that needs a login. */
export function WorkspaceLoginScreen({ hostConfig }: { hostConfig: HostConfig }) {
  return (
    <>
      <div className="custom-theme">
        <PageMetadata hostConfig={hostConfig} />
        <LoginPageLayout hostConfig={hostConfig} />
      </div>
      <CustomBodyCode hostConfig={hostConfig} />
    </>
  );
}

/** The extra page code a workspace owner added in the admin panel. */
export function CustomBodyCode({ hostConfig }: { hostConfig: HostConfig }) {
  return hostConfig.customCode?.bodyCode ? (
    <div
      dangerouslySetInnerHTML={{
        __html: hostConfig.customCode.bodyCode,
      }}
    />
  ) : null;
}
