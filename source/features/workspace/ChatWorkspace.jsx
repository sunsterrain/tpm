import { Button } from "../../shared/ui/Button.jsx";
import {
  ThirdPartyCookiesNotice,
  InsecureOriginNotice,
  MfaRequiredScreen,
  WorkspaceLoginScreen,
  CustomBodyCode,
} from "./StartupScreens.jsx";
import { WorkspaceDialogList } from "./WorkspaceDialogList.jsx";
import { WorkspaceTips } from "./WorkspaceTips.jsx";
import { WorkspaceLoginError } from "./WorkspaceLoginError.jsx";

import { WorkspaceLayout } from "./WorkspaceLayout.jsx";
import { ReloadAfterDelay } from "./ReloadAfterDelay.jsx";
import { BuyLicensePage } from "../account/BuyLicenseDialog.jsx";
import { ChatRuntimeContextProvider } from "../chat/ChatRuntimeContext.jsx";
import { isMfaRequirementBannerState } from "../account/AccountSecuritySection.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { InitialContextErrorDialog } from "../agents/InitialContextErrorDialog.jsx";

import { useChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";

export function ChatWorkspace({ fatalError = false }) {
  const workspace = useChatWorkspaceView();
  const {
    cloudTokenPayload,
    findCharacterByID,
    areThirdPartyCookiesBlocked,
    isInsecureOrigin,
    workspaceActions,
    workspaceSession,
    hostConfig,
    logout,
    sentFirstMessage,
    setOpenBuy,
    setInitialChatSystemMessage,
    userCharacters,
  } = workspace;
  if (fatalError) return <ReloadAfterDelay />;
  if (hostConfig.externalAuthError) {
    const type =
      hostConfig.externalAuthConfig?.type ||
      i18n._({
        id: "rtir7c" /* unknown */,
      });
    return <WorkspaceLoginError hostConfig={hostConfig} type={type} />;
  }
  if (areThirdPartyCookiesBlocked) return <ThirdPartyCookiesNotice />;
  if (isInsecureOrigin) return <InsecureOriginNotice />;
  if (isMfaRequirementBannerState(hostConfig.mfaRequirement)) {
    return <MfaRequiredScreen hostConfig={hostConfig} onLogout={logout} />;
  }
  if (hostConfig.loginRequired) {
    return <WorkspaceLoginScreen hostConfig={hostConfig} />;
  }
  return (
    <ChatRuntimeContextProvider licenseContext={workspaceActions.licenseContext}>
      <InitialContextErrorDialog
        findCharacterByID={findCharacterByID}
        userCharactersLoaded={userCharacters !== null}
        onInitialSystemMessageLoaded={setInitialChatSystemMessage}
        onNewChatRequested={workspaceSession.chatActions.handleNewChatRequested}
      />
      <noscript>
        <BuyLicensePage />
      </noscript>
      <WorkspaceLayout workspace={workspace} />
      <CustomBodyCode hostConfig={hostConfig} />
      <Button
        data-element-id="nav-buy-button"
        type="button"
        id="nav-buy-button"
        hidden
        onClick={() => {
          setOpenBuy(true);
        }}
      >
        <Trans id="nUFPp3" /* Buy A License */ />
      </Button>
      <WorkspaceDialogList workspace={workspace} />

      <WorkspaceTips
        cloudUserID={cloudTokenPayload?.user?.id}
        hasSentFirstMessage={sentFirstMessage}
      />
    </ChatRuntimeContextProvider>
  );
}
