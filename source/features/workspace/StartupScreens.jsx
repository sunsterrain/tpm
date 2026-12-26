import { Trans } from "@lingui/react";
import { PageMetadata } from "../marketing/PageMetadata.jsx";
import { MfaRequired } from "../authentication/MfaRequired.jsx";
import { LoginPageLayout } from "../authentication/LoginPageLayout.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

import { LinkButton } from "../../shared/ui/LinkButton.jsx";

import { CenteredNoticeText } from "./ui/CenteredNoticeText.jsx";

import { FullScreenNotice } from "./ui/FullScreenNotice.jsx";

/** Shown when the app is embedded in a page and the browser blocks third-party cookies. */
export function ThirdPartyCookiesNotice() {
  return (
    <FullScreenNotice>
      <Stack weight="medium" textAlign="center" tone="grayPlain">
        <Trans
          id="F7-g6U" /* Sorry, your browser does not support embedded content. (Third-party cookies are disabled) */
        />
      </Stack>
      <LinkButton
        data-element-id="embed-open-popup-button"
        onClick={() => {
          window.open(
            window.location.href,
            "TypingMind",
            `width=${window.innerWidth},height=${window.innerHeight}`,
          );
        }}
        weight="medium"
        scale="sm"
        align="center"
      >
        <Trans id="EItKmT" /* Open in new Popup */ />
      </LinkButton>
      <LinkButton
        data-element-id="embed-open-tab-button"
        onClick={() => {
          window.open(window.location.href, "_blank");
        }}
        weight="medium"
        scale="sm"
        align="center"
      >
        <Trans id="3b_hU4" /* Open in new Tab */ />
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
          id="mtOkiP" /* The app must be deployed on a server with HTTPS protocol or on a "localhost" hostname. Ple... */
        />
      </CenteredNoticeText>
      <CenteredNoticeText>
        <div>
          <Trans
            id="GQEJXn"
            /* Current protocol: "{protocol}" */ values={{
              protocol,
            }}
          />
        </div>
        <div>
          <Trans
            id="ptSjT1"
            /* Current hostname: "{hostname}" */ values={{
              hostname,
            }}
          />
        </div>
      </CenteredNoticeText>
    </FullScreenNotice>
  );
}

/** Shown when the workspace asks for two-factor authentication before anything else. */
export function MfaRequiredScreen({ hostConfig, onLogout }) {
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
export function WorkspaceLoginScreen({ hostConfig }) {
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
export function CustomBodyCode({ hostConfig }) {
  return hostConfig.customCode?.bodyCode ? (
    <div
      dangerouslySetInnerHTML={{
        __html: hostConfig.customCode.bodyCode,
      }}
    />
  ) : null;
}
