import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { WorkspaceLayout } from "./WorkspaceLayout.jsx";
import { ReloadAfterDelay } from "./ReloadAfterDelay.jsx";
import { BuyLicensePage } from "../account/BuyLicenseDialog.jsx";
import { ShareChatDialog } from "../chat/sharing/ShareChatDialog.jsx";
import { KbWelcomeDialog } from "../chat/composer/KbWelcomeDialog.jsx";
import { TipSlot } from "./TipSlot.js";
import { CloudLoginForm } from "../authentication/CloudLoginForm.jsx";
import { ProviderSettings } from "../providers/ProviderSettings.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { ChatRuntimeContextProvider } from "../chat/ChatRuntimeContext.jsx";
import { isMfaRequirementBannerState } from "../account/AccountSecuritySection.jsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Tooltip } from "react-tooltip";
import { PageMetadata } from "../marketing/PageMetadata.jsx";
import { MfaRequired } from "../authentication/MfaRequired.jsx";
import { LoginPageLayout } from "../authentication/LoginPageLayout.jsx";
import { InitialContextErrorDialog } from "../agents/InitialContextErrorDialog.jsx";
import { PluginsDialog } from "../plugins/PluginsDialog.jsx";
import { AccountDialog } from "../account/AccountDialog.jsx";
import { BackupReminder } from "../backup/BackupReminder.jsx";
import { FirstSyncDialog } from "../backup/FirstSyncDialog.jsx";
import { FirstSyncScreen } from "../backup/FirstSyncScreen.jsx";
import { ShareAgent } from "../agents/ShareAgent.jsx";
import { FeedbackSupportItem } from "./FeedbackSupportItem.jsx";
import { DataModeSelection } from "../backup/DataModeSelection.jsx";
import { ProjectSettingsDialog } from "../chat/sidebar/ProjectSettingsDialog.jsx";
import { ImportAgentsDialog } from "../agents/ImportAgentsDialog.jsx";
import { OauthCallbackDialog } from "../plugins/OauthCallbackDialog.jsx";
import { ExitIntentDialog } from "../marketing/ExitIntentDialog.jsx";
import { UnsyncedChatsDialog } from "../backup/UnsyncedChatsDialog.jsx";
import { SyncErrorDialog } from "../backup/SyncErrorDialog.jsx";
import { AdminSessionExpiredDialog } from "../authentication/AdminSessionExpiredDialog.jsx";
import { ReviewWidget } from "../marketing/ReviewWidget.jsx";
import { MobileAppTipDismissButton } from "../account/MobileAppTipDismissButton.jsx";
import { ReferralPrompt } from "../account/ReferralPrompt.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { SetappReloadButton } from "../account/SetappReloadButton.jsx";
import { CloudLoginPrivacyLink } from "../authentication/CloudLoginPrivacyLink.jsx";
import { useChatWorkspaceView } from "./hooks/useChatWorkspaceView.js";
import { Box } from "../../shared/ui/Box.jsx";
import { CenteredNoticeText } from "./ui/CenteredNoticeText.jsx";
import { FullScreenMessage } from "./ui/FullScreenMessage.jsx";
import { FullScreenNotice } from "./ui/FullScreenNotice.jsx";
import { PingingDot } from "../../shared/ui/layout/PingingDot.jsx";
import {
  AuthErrorDetails,
  CloningConversationCenteredActions,
  TemporaryErrorSection,
  UnableToCloneConversationSection,
  WorkspaceErrorAdvice,
  WorkspaceErrorDetails,
  WorkspaceErrorPanel,
  WorkspaceMessageColumn,
} from "./ChatWorkspaceElements.jsx";

export function ChatWorkspace({ fatalError = false }) {
  const workspace = useChatWorkspaceView();
  const {
    character,
    chatID2,
    cloudTokenPayload,
    currentOpenProjectSettingsPopup,
    findCharacterByID,
    areThirdPartyCookiesBlocked,
    isInsecureOrigin,
    isSyncScreenOpen,
    workspaceActions,
    workspaceSession,
    hostConfig,
    isOpen: isPluginsDialogOpen,
    isUnsyncedChatsDialogOpen,
    isKbWelcomeDialogOpen,
    isForkingChat,
    isBackupReminderOpen,
    isInitialSyncPending,
    openSupportPopup,
    openAPIKeysPopup,
    isDataModeDialogOpen,
    openCloudLoginPopup,
    isImportAgentsDialogOpen,
    isExitIntentDialogOpen,
    licenseKey,
    licensePayload,
    loadCloudSyncTokenFromCookie,
    logout,
    plugin,
    requiresManagedProvider,
    scheduleSync,
    sentFirstMessage,
    serverHostConfig,
    setCharacter,
    setChatID,
    setCurrentOpenProjectSettingsPopup,
    setOpenBuy,
    setIsSyncScreenOpen,
    setOpenBackupSync,
    setInitialChatSystemMessage,
    setIsOpen,
    setIsUnsyncedChatsDialogOpen,
    setKBWelcomePopup,
    setIsForkingChat,
    setIsBackupReminderOpen,
    setOpenSupportPopup,
    setOpenAPIKeysPopup,
    setIsDataModeDialogOpen,
    setOpenCloudLoginPopup,
    setIsImportAgentsDialogOpen,
    setIsExitIntentDialogOpen,
    setTarget,
    setForkError,
    setSyncInitiatedOnDevice,
    target,
    forkError,
    user,
    userCharacters,
  } = workspace;
  if (fatalError) return <ReloadAfterDelay />;
  if (hostConfig.externalAuthError) {
    const type =
      hostConfig.externalAuthConfig?.type ||
      i18n._({
        id: "rtir7c" /* unknown */,
      });
    return (
      <FullScreenMessage gap="2" className="bg-[#f2edeb]">
        {hostConfig.externalAuthConfig?.type === "setapp" ? (
          <CenteredRow gap="2">
            <img src="/assets/setapp-logo-vector.svg" className="h-48" />
          </CenteredRow>
        ) : null}
        <WorkspaceErrorPanel>
          <span>
            <Trans
              id="mX4AEN"
              /* There was a problem when trying to authenticate your session ({externalAuthType}). */ values={{
                externalAuthType: type,
              }}
            />
          </span>
          <br />
          <br />
          <WorkspaceErrorAdvice>
            <Trans id="cQKduU" /* Please try to reload the app. */ />
          </WorkspaceErrorAdvice>
          <br />
          <br />
          <Trans id="xZ40r1" /* If this problem persists, please contact support. */ />
          <br />
          <br />
        </WorkspaceErrorPanel>
        <details className="max-w-lg mx-auto space-y-2">
          <summary className="text-gray-500">
            <Text weight="semibold" cursor="pointer" underlineOnHover>
              <Trans id="dxFcof" /* View Full Error */ />
            </Text>
          </summary>
          <Stack fullWidth space="2" tone="blackPlain">
            <Stack weight="semibold" textSize="sm">
              {hostConfig.externalAuthError?.message}
            </Stack>
            {hostConfig.externalAuthError?.endpoint ? (
              <WorkspaceErrorDetails>
                <Box box="2" rounded="full" fill="dot">
                  <PingingDot />
                </Box>
                <div>
                  {hostConfig.externalAuthError?.endpoint}
                  {" ("}
                  {hostConfig.externalAuthError?.status})
                </div>
              </WorkspaceErrorDetails>
            ) : null}
            <AuthErrorDetails>{hostConfig.externalAuthError?.reason}</AuthErrorDetails>
          </Stack>
        </details>
        {hostConfig.externalAuthConfig?.type === "setapp" ? (
          <TemporaryErrorSection>
            <Stack textSize="xs" tone="captionGray" my="4">
              <Trans
                id="M1bUR8" /* This is a temporary error with Setapp authentication. If it takes too long, you can still... */
              />
            </Stack>
            <SetappReloadButton />
          </TemporaryErrorSection>
        ) : null}
      </FullScreenMessage>
    );
  }
  if (areThirdPartyCookiesBlocked)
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
  if (isInsecureOrigin) {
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
  if (isMfaRequirementBannerState(hostConfig.mfaRequirement)) {
    return (
      <div className="custom-theme">
        <PageMetadata hostConfig={hostConfig} />
        <MfaRequired
          requirement={hostConfig.mfaRequirement}
          workspaceName={hostConfig.name}
          onLogout={logout}
          logoutClearsLocalData={true}
        />
      </div>
    );
  }
  if (hostConfig.loginRequired) {
    return (
      <>
        <div className="custom-theme">
          <PageMetadata hostConfig={hostConfig} />
          <LoginPageLayout hostConfig={hostConfig} />
        </div>
        {hostConfig.customCode?.bodyCode ? (
          <div
            dangerouslySetInnerHTML={{
              __html: hostConfig.customCode.bodyCode,
            }}
          />
        ) : null}
      </>
    );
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
      {hostConfig.customCode?.bodyCode ? (
        <div
          dangerouslySetInnerHTML={{
            __html: hostConfig.customCode.bodyCode,
          }}
        />
      ) : null}
      <button
        data-element-id="nav-buy-button"
        type="button"
        id="nav-buy-button"
        className="hidden"
        onClick={() => {
          setOpenBuy(true);
        }}
      >
        <Trans id="nUFPp3" /* Buy A License */ />
      </button>
      <PluginsDialog open={isPluginsDialogOpen} setOpen={setIsOpen} plugin={plugin} />
      {serverHostConfig?.managed ? (
        <AccountDialog
          target={isInitialSyncPending ? null : target}
          setTarget={setTarget}
          opensAfterLogin={true}
        />
      ) : null}
      <BackupReminder
        open={isBackupReminderOpen}
        setOpen={setIsBackupReminderOpen}
        setOpenBackupSync={setOpenBackupSync}
      />
      <AppDialog
        data-element-id="fork-chat-dialog"
        open={isForkingChat}
        setOpen={() => {}}
        wide={true}
        showCloseButton={false}
      >
        <Stack textAlign="center">
          {forkError ? (
            <>
              <UnableToCloneConversationSection>
                <Trans id="jlkjMY" /* Unable to Clone Conversation */ />
              </UnableToCloneConversationSection>
              <div>
                <Trans
                  id="ofDolX"
                  /* There is an error while cloning the conversation. <0/>Please try again or contact support... */ components={{
                    0: <br />,
                  }}
                />
              </div>
              <Stack mt="5" mtSm="6">
                <ThemedButton
                  data-element-id="close-modal-button"
                  type="button"
                  theme="slate"
                  onClick={() => {
                    setIsForkingChat(false);
                    setForkError(null);
                  }}
                >
                  <Trans id="yz7wBu" /* Close */ />
                </ThemedButton>
              </Stack>
            </>
          ) : (
            <>
              <CloningConversationCenteredActions>
                <LoadingSpinner />
                <span>
                  <Trans id="WG6tc6" /* Cloning Conversation... */ />
                </span>
              </CloningConversationCenteredActions>
              <div>
                <Trans
                  id="8jBuvz"
                  /* Preparing your new conversation from the current chat. <0/> This may take a moment. */ components={{
                    0: <br />,
                  }}
                />
              </div>
            </>
          )}
        </Stack>
      </AppDialog>
      <FirstSyncDialog
        open={isSyncScreenOpen && user?.externalUserID !== "anonymous" && !isInitialSyncPending}
        onClose={() => setIsSyncScreenOpen(false)}
        onPutToBackground={() => {
          setIsSyncScreenOpen(false);
          setSyncInitiatedOnDevice(true);
        }}
      />
      <FirstSyncScreen open={isInitialSyncPending} />
      <Tooltip
        className="hidden sm:block"
        id="global"
        effect="solid"
        style={{
          zIndex: 9999,
          fontSize: "13px",
          borderRadius: "7px",
          padding: "5px 10px",
        }}
      />
      <AppDialog
        data-element-id="share-character-dialog"
        wide={true}
        open={!!character}
        setOpen={() => setCharacter(null)}
      >
        <ShareAgent
          character={character}
          onOpenManageSharedLinks={() => {
            setCharacter(null);
            workspaceActions.handleOpenManageSharedLinks();
          }}
          showManageSharedLinks={!!workspaceActions.handleOpenManageSharedLinks}
        />
      </AppDialog>
      <AppDialog
        data-element-id="support-dialog"
        open={openSupportPopup}
        setOpen={setOpenSupportPopup}
        wide={true}
      >
        <FeedbackSupportItem />
      </AppDialog>
      <AppDialog
        data-element-id="api-keys-dialog"
        open={openAPIKeysPopup}
        setOpen={setOpenAPIKeysPopup}
        showCloseButton={false}
        extraWide={true}
      >
        <DialogHeading weight="bold">
          <Trans id="faXgrj" /* Manage your API keys */ />
        </DialogHeading>
        <ProviderSettings
          isAPIKeyOptional={hostConfig?.isAPIKeyOptional}
          onCompleted={() => {
            setOpenAPIKeysPopup(false);
          }}
        />
      </AppDialog>
      <AppDialog
        data-element-id="data-mode-dialog"
        open={isDataModeDialogOpen}
        setOpen={() => {}}
        showCloseButton={false}
        extraWide={true}
        position="top"
      >
        <DataModeSelection
          licensePayload={licensePayload}
          savedLicenseKey={licenseKey}
          onLocalOnlyModeConfirmed={() => {
            setIsDataModeDialogOpen(false);
          }}
          onCloudSyncDone={() => {
            setIsDataModeDialogOpen(false);
            loadCloudSyncTokenFromCookie();
            scheduleSync();
          }}
        />
      </AppDialog>
      <AppDialog
        data-element-id="cloud-login-dialog"
        open={openCloudLoginPopup}
        setOpen={setOpenCloudLoginPopup}
        showCloseButton={false}
        max={true}
        padding={false}
      >
        <WorkspaceMessageColumn>
          <div className="sm:w-1/2">
            <CloudLoginPrivacyLink />
          </div>
          <CenteredRow className="sm:w-1/2" padding="4">
            <CloudLoginForm
              defaultEmail={licensePayload?.payload?.email}
              onLoggedIn={() => {
                setOpenCloudLoginPopup(false);
                loadCloudSyncTokenFromCookie();
                scheduleSync({
                  debounceMs: 200,
                });
              }}
            />
          </CenteredRow>
        </WorkspaceMessageColumn>
      </AppDialog>
      {isChatFeatureEnabled("useProjectSettings", hostConfig.chatFeatures) ? (
        <ProjectSettingsDialog
          currentOpenProjectSettingsPopup={currentOpenProjectSettingsPopup}
          setCurrentOpenProjectSettingsPopup={setCurrentOpenProjectSettingsPopup}
        />
      ) : null}
      <ImportAgentsDialog
        open={isImportAgentsDialogOpen}
        setOpen={setIsImportAgentsDialogOpen}
        selectCharacter={(character) =>
          workspaceSession.chatActions.handleNewChatRequested({
            character,
          })
        }
      />
      <OauthCallbackDialog />
      <ExitIntentDialog
        open={isExitIntentDialogOpen}
        setOpen={setIsExitIntentDialogOpen}
        setOpenBuy={setOpenBuy}
      />
      <ShareChatDialog
        chatID={chatID2}
        open={!!chatID2}
        setOpen={() => setChatID(null)}
        onOpenManageSharedLinks={workspaceActions.handleOpenManageSharedLinks}
      />
      <UnsyncedChatsDialog
        open={isUnsyncedChatsDialogOpen}
        setOpen={setIsUnsyncedChatsDialogOpen}
        onChatSelected={(event) => {
          workspaceSession.chatActions.updateCurrentTab("chat");
          workspaceSession.openChat(event);
        }}
        onExportChats={workspaceActions.handleExportChats}
      />
      <KbWelcomeDialog
        open={isKbWelcomeDialogOpen}
        setOpen={setKBWelcomePopup}
        onGotoKBClicked={() => workspaceSession.chatActions.updateCurrentTab("files")}
      />
      <SyncErrorDialog
        onOpenSync={() => {
          setOpenBackupSync(true);
        }}
      />
      {requiresManagedProvider ? (
        <AdminSessionExpiredDialog
          open={workspaceSession.isCloudLoginOpen}
          setOpen={() => {}}
          email={cloudTokenPayload?.user?.email}
        />
      ) : null}
      <TipSlot>
        {({ requestShowTip }) => (
          <>
            <ReviewWidget requestShowTip={requestShowTip} />
            <MobileAppTipDismissButton requestShowTip={requestShowTip} />
            <ReferralPrompt
              cloudUserID={cloudTokenPayload?.user?.id}
              hasSentFirstMessage={sentFirstMessage}
              isStreaming={false}
              isInCheckout={false}
              requestShowTip={requestShowTip}
            />
          </>
        )}
      </TipSlot>
    </ChatRuntimeContextProvider>
  );
}
