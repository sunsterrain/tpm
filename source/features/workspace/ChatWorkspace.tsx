import { Button } from "../../shared/ui/Button.tsx";
import {
  ThirdPartyCookiesNotice,
  InsecureOriginNotice,
  MfaRequiredScreen,
  WorkspaceLoginScreen,
  CustomBodyCode,
} from "./StartupScreens.tsx";
import { WorkspaceDialogList } from "./WorkspaceDialogList.tsx";
import { WorkspaceTips } from "./WorkspaceTips.tsx";
import { WorkspaceLoginError } from "./WorkspaceLoginError.tsx";

import { WorkspaceLayout } from "./WorkspaceLayout.tsx";
import { ReloadAfterDelay } from "./ReloadAfterDelay.tsx";
import { BuyLicensePage } from "../account/BuyLicenseDialog.tsx";
import { ChatRuntimeContextProvider } from "../chat/ChatRuntimeContext.tsx";
import { isMfaRequirementBannerState } from "../account/AccountSecuritySection.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { InitialContextErrorDialog } from "../agents/InitialContextErrorDialog.tsx";

import { WorkspaceContext } from "./WorkspaceContext.ts";
import { useChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";

export function ChatWorkspace({ fatalError = false }: { fatalError?: boolean }) {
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
    const type = hostConfig.externalAuthConfig?.type || i18n._("unknown");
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
    <WorkspaceContext.Provider value={workspace}>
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
        <WorkspaceLayout />
        <CustomBodyCode hostConfig={hostConfig} />
        <Button
          data-element-id="nav-buy-button"
          type="button"
          id="nav-buy-button"
          className="hidden"
          onClick={() => {
            setOpenBuy(true);
          }}
        >
          <Trans id="Buy A License" />
        </Button>
        <WorkspaceDialogList />

        <WorkspaceTips
          cloudUserID={cloudTokenPayload?.user?.id}
          hasSentFirstMessage={sentFirstMessage}
        />
      </ChatRuntimeContextProvider>
    </WorkspaceContext.Provider>
  );
}
