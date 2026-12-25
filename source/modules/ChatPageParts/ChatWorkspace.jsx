import "../icons/CheckCircleFilledIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ui/MountEffectHook.jsx";
import "../ui/ObjectPathPatcher.jsx";
import { WorkspaceLayout } from "./ChatWorkspaceViews/WorkspaceLayout.jsx";
import {
  ReloadAfterDelay,
  DescriptionIntroView,
  ShareChatDialog,
  KbWelcomeDialog,
  TipSlot,
} from "../ChatPage.jsx";
import { CloudLoginForm } from "../account/CloudLoginForm.jsx";
import "../icons/ReactIconsLargeSolidPack.jsx";
import { ProviderSettings } from "../ProviderSettings.jsx";
import { AppDialog } from "../Dialog.jsx";
import { ChatRuntimeContextProvider } from "../chat/ChatRuntimeContext.jsx";
import { isMfaRequirementBannerState } from "../account/AccountSecuritySection.jsx";
import "../LocaleCookie.jsx";
import "../state/RuntimeEnvironment.jsx";
import "../state/RuntimeEnvironment.jsx";
import "../state/ApplicationConstants.jsx";
import "../state/ClientCache.jsx";
import "../state/SharedEnvironment.jsx";
import "../Account.jsx";
import "../Localization.jsx";
import "../Storage.jsx";
import "../attachments/PresignedResourceFetch.jsx";
import "../attachments/SyncBlobPresigning.jsx";
import "../ChatStorage.jsx";
import "../ChatStorage.jsx";
import "../agents/MemoryCommandRuntime.jsx";
import "../agents/UserCharactersHook.jsx";
import "../account/HostedUserProvider.jsx";
import "../Theme.jsx";
import "../Session.jsx";
import "../Session.jsx";
import "../state/ScreenWakeLockAndIcon.jsx";
import "../providers/InstalledModelsHook.jsx";
import "../ModelResponse.jsx";
import "../providers/ProviderSettingsHook.jsx";
import "../ChatStorage.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import "../state/ServerHostConfigContext.jsx";
import "@sentry/browser";
import { i18n } from "@lingui/core";
import "react-hot-toast";
import { Trans } from "@lingui/react";
import "date-fns";
import { Tooltip } from "react-tooltip";
import "next/router";
import { PageMetadata } from "./PageMetadata.jsx";
import { MfaRequired } from "./MfaRequired.jsx";
import { LoginPageLayout } from "./LoginPageLayout.jsx";
import { InitialContextErrorDialog } from "./InitialContextErrorDialog.jsx";
import "./Navigation.jsx";
import "./WorkspaceBar.jsx";
import "./MfaRequiredBanner.jsx";
import "./SharedChatMessages.jsx";
import "./ChatComposer.jsx";
import "./DelayedTransition.jsx";
import "./LandingPage.jsx";
import "./PurchaseConfirmation.jsx";
import "./CustomLicenseBuyDialog.jsx";
import "./CustomLicenseReminderDialog.jsx";
import "./LicenseReminderDialog.jsx";
import "./MacAppDialog.jsx";
import "./ManageSharedLinks.jsx";
import "./ImportDataDialog.jsx";
import "./CloudStorageLimitDialog.jsx";
import "./ExampleChatsLoader.jsx";
import "./InitializeDefaultPlugins.jsx";
import "./DecryptKeysDialog.jsx";
import "./AdminAuthDialog.jsx";
import "./UnsupportedBrowserDialog.jsx";
import "./ProfileSettings.jsx";
import "./SidebarColorDialog.jsx";
import { PluginsDialog } from "./PluginsDialog.jsx";
import { AccountDialog } from "./AccountDialog.jsx";
import { BackupReminder } from "./BackupReminder.jsx";
import { FirstSyncDialog } from "./FirstSyncDialog.jsx";
import { FirstSyncScreen } from "./FirstSyncScreen.jsx";
import { ShareAgent } from "./ShareAgent.jsx";
import { FeedbackSupportItem } from "./FeedbackSupportItem.jsx";
import { DataModeSelection } from "./DataModeSelection.jsx";
import { ProjectSettingsDialog } from "./ProjectSettingsDialog.jsx";
import { ImportAgentsDialog } from "./ImportAgentsDialog.jsx";
import { OauthCallbackDialog } from "./OauthCallbackDialog.jsx";
import { ExitIntentDialog } from "./ExitIntentDialog.jsx";
import { UnsyncedChatsDialog } from "./UnsyncedChatsDialog.jsx";
import { SyncErrorDialog } from "./SyncErrorDialog.jsx";
import { AdminSessionExpiredDialog } from "./AdminSessionExpiredDialog.jsx";
import { ReviewWidget } from "./ReviewWidget.jsx";
import { MobileAppTipDismissButton } from "./MobileAppTipDismissButton.jsx";
import { CloudUserIDHasSentFirstMessageView } from "./CloudUserIDHasSentFirstMessageView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import "../components/ui/TextLink.jsx";
import "./ChatWorkspaceHandlers/saveSharedChatCopy.jsx";
import "./ChatWorkspaceHandlers/forkChatAtMessage.jsx";
import "./ChatWorkspaceHandlers/restoreChatSnapshot.jsx";
import "./ChatWorkspaceHandlers/chatWorkspaceMountEffect.jsx";
import "./ChatWorkspaceHandlers/chatWorkspaceEffect.jsx";
import "./ChatWorkspaceHandlers/verifyLicensePeriodically.jsx";
import "./ChatWorkspaceHandlers/exportChats.jsx";
import { SetappReloadButton } from "./ChatWorkspaceSections/SetappReloadButton.jsx";
import { CloudLoginPrivacyLink } from "./ChatWorkspaceSections/CloudLoginPrivacyLink.jsx";
import "./ChatWorkspaceHooks/useChatWorkspaceHandleNewChatRequested.jsx";
import "./ChatWorkspaceHooks/useChatWorkspaceRecord.jsx";
import "./ChatWorkspaceHooks/useChatWorkspacePart.jsx";
import "./ChatWorkspaceHooks/useChatWorkspaceHandleExportChats.jsx";
import "./ChatWorkspaceHooks/useChatWorkspaceHandleNewChatRequestedResult.jsx";
import { useChatWorkspaceView } from "./ChatWorkspaceHooks/useChatWorkspaceView.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Preformatted } from "../components/ui/Preformatted.jsx";
export function ChatWorkspace({ fatalError = false }) {
  const {
    character,
    chatControllersRef,
    chatID,
    chatID2,
    chatStoreRef,
    chats,
    chatsLoaded,
    cloudTokenPayload,
    count,
    createGenerator,
    currentOpenProjectSettingsPopup,
    currentTab,
    data,
    chatWorkspaceViewData,
    defaultEdittingIndex,
    findCharacterByID,
    chatWorkspaceViewFlag,
    chatWorkspaceViewFlag2,
    chatWorkspaceViewFlag3,
    chatWorkspaceViewFlag4,
    chatWorkspaceViewFlag5,
    chatWorkspaceViewFlag6,
    chatWorkspaceViewFlag7,
    chatWorkspaceViewFlag8,
    chatWorkspaceViewFlag9,
    chatWorkspaceViewFlag10,
    chatWorkspaceViewFlag11,
    chatWorkspaceViewFlag12,
    chatWorkspaceViewFlag13,
    chatWorkspaceViewFlag14,
    chatWorkspaceViewFlag15,
    chatWorkspaceViewFlag16,
    chatWorkspaceViewFlag17,
    chatWorkspaceViewFlag18,
    chatWorkspaceViewFlag19,
    chatWorkspaceViewFlag20,
    chatWorkspaceViewFlag21,
    getChatController,
    getModelInfo,
    globalLoading,
    handleExportChatsResult,
    handleNewChatRequestedResultResult,
    hasValidActiveProvider,
    hostConfig,
    initialChatSystemMessage,
    initialGithubUrl,
    initialType,
    isOpen,
    isOpen10,
    isOpen11,
    isOpen12,
    isOpen2,
    isOpen3,
    isOpen4,
    isOpen5,
    isOpen6,
    isOpen7,
    isOpen8,
    isOpen9,
    lastVerifiedToken,
    licenseError,
    licenseKey4: licenseKey,
    licensePayload,
    licenseVerified,
    list: chatWorkspaceViewList,
    loadCloudSyncTokenFromCookie,
    logout,
    part,
    plugin,
    ref: chatWorkspaceViewRef,
    requiresManagedProvider,
    scheduleSync,
    sentFirstMessage2: sentFirstMessage,
    serverHostConfig,
    setCharacter,
    setChatID2: setChatID,
    setCurrentOpenProjectSettingsPopup,
    setData,
    setData2,
    setFlag10: setFlag,
    setFlag11,
    setFlag13,
    setFlag14,
    setFlag18,
    setFlag2: setOpenBuy,
    setFlag21,
    setFlag22,
    setFlag23,
    setFlag25,
    setFlag3: setOpenLicenseKey,
    setFlag4,
    setFlag5,
    setFlag6,
    setFlag7: setOpenBackupSync,
    setFlag8,
    setFlag9,
    setGlobalLoading,
    setInitialChatSystemMessage,
    setInitialGithubUrl,
    setIsOpen,
    setIsOpen10,
    setIsOpen11,
    setIsOpen12,
    setIsOpen2,
    setIsOpen4,
    setIsOpen5,
    setIsOpen6,
    setIsOpen7,
    setIsOpen8,
    setIsOpen9,
    setShowFirstMsgTooltip,
    setShowNotification,
    setState2: setState,
    setState4,
    setSyncInitiatedOnDevice,
    setText,
    setText3: setDecryptPassword,
    setViewArchivedChats,
    shouldScrollToMessage,
    showFirstMsgTooltip,
    showNotification,
    chatWorkspaceViewState,
    chatWorkspaceViewState2,
    chatWorkspaceViewState3,
    text: pageTitle,
    chatWorkspaceViewText,
    user,
    chatWorkspaceViewValue,
    chatWorkspaceViewValue2,
    chatWorkspaceViewValue3,
    viewArchivedChats,
  } = useChatWorkspaceView();
  if (fatalError) return <ReloadAfterDelay />;
  if (hostConfig.externalAuthError) {
    const type =
      hostConfig.externalAuthConfig?.type ||
      i18n._({
        id: "rtir7c" /* unknown */,
      });
    return (
      <Column
        align="center"
        justify="center"
        gap="2"
        padding="4"
        minScreen
        className="bg-[#f2edeb]"
      >
        {hostConfig.externalAuthConfig?.type === "setapp" ? (
          <CenteredRow gap="2">
            <img src="/assets/setapp-logo-vector.svg" className="h-48" />
          </CenteredRow>
        ) : null}
        <Box
          textAlign="center"
          weight="semibold"
          tone="captionGray"
          className="tracking-wide"
        >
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
          <Text
            layout="inlineFlex"
            justify="center"
            alignItems="center"
            gap="2"
          >
            <Trans id="cQKduU" /* Please try to reload the app. */ />
          </Text>
          <br />
          <br />
          <Trans
            id="xZ40r1" /* If this problem persists, please contact support. */
          />
          <br />
          <br />
        </Box>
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
              <Row
                textSize="xs"
                weight="semibold"
                className="tracking-wide"
                justify="start"
                gap="2"
              >
                <Box box="2" rounded="full" fill="dot">
                  <Box
                    box="2"
                    rounded="full"
                    fill="dot"
                    className="animate-ping"
                  />
                </Box>
                <div>
                  {hostConfig.externalAuthError?.endpoint}
                  {" ("}
                  {hostConfig.externalAuthError?.status})
                </div>
              </Row>
            ) : null}
            <Preformatted
              scale="xs"
              mono
              scroll="auto"
              maxHeight="200"
              className="bg-gray-200 p-2"
            >
              {hostConfig.externalAuthError?.reason}
            </Preformatted>
          </Stack>
        </details>
        {hostConfig.externalAuthConfig?.type === "setapp" ? (
          <Stack
            padding="4"
            textAlign="center"
            maxWidth="lg"
            mx="auto"
            space="2"
          >
            <Stack textSize="xs" tone="captionGray" my="4">
              <Trans
                id="M1bUR8" /* This is a temporary error with Setapp authentication. If it takes too long, you can still... */
              />
            </Stack>
            <SetappReloadButton />
          </Stack>
        ) : null}
      </Column>
    );
  }
  if (chatWorkspaceViewFlag8)
    return (
      <Column
        align="center"
        justify="center"
        gap="4"
        padding="6"
        fill="grayMist"
        minScreen
      >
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
      </Column>
    );
  if (chatWorkspaceViewFlag10) {
    const { protocol, hostname } = window.location;
    return (
      <Column
        align="center"
        justify="center"
        gap="4"
        padding="6"
        fill="grayMist"
        minScreen
      >
        <Stack
          weight="medium"
          textAlign="center"
          tone="grayPlain"
          maxWidth="md"
          mx="auto"
        >
          <Trans
            id="mtOkiP" /* The app must be deployed on a server with HTTPS protocol or on a "localhost" hostname. Ple... */
          />
        </Stack>
        <Stack
          weight="medium"
          textAlign="center"
          tone="grayPlain"
          maxWidth="md"
          mx="auto"
        >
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
        </Stack>
      </Column>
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
    <ChatRuntimeContextProvider
      handleExportChatsResult={handleExportChatsResult.value37}
    >
      <InitialContextErrorDialog
        findCharacterByID={findCharacterByID}
        userCharactersLoaded={chatWorkspaceViewValue !== null}
        onInitialSystemMessageLoaded={setInitialChatSystemMessage}
        onNewChatRequested={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .handleNewChatRequested
        }
      />
      <noscript>
        <DescriptionIntroView />
      </noscript>
      <WorkspaceLayout
        hostConfig={hostConfig}
        showNotification={showNotification}
        pageTitle={pageTitle}
        currentTab={currentTab}
        isChatFeatureEnabledResult={
          handleExportChatsResult.isChatFeatureEnabledResult
        }
        chatWorkspaceViewFlag={chatWorkspaceViewFlag}
        handleNewChatRequested={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .handleNewChatRequested
        }
        callback2={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .callback8
        }
        chatID={chatID}
        setOpenBackupSync={setOpenBackupSync}
        setOpenCloudLoginPopup={setIsOpen7}
        setOpenAccountPopup={setState}
        setOpenBuy={setOpenBuy}
        licensePayload={licensePayload}
        setOpenSupportPopup={setIsOpen4}
        setOpenAPIKeysPopup={setIsOpen5}
        hasValidActiveProvider={hasValidActiveProvider}
        handleExportChatsResult={handleExportChatsResult.value36}
        chatWorkspaceViewValue={chatWorkspaceViewValue3}
        chats={chats}
        chatWorkspaceViewValue2={chatWorkspaceViewValue2}
        handleExportChatsResult2={handleExportChatsResult.value31}
        handleExportChatsResult3={handleExportChatsResult.value34}
        chatsLoaded={chatsLoaded}
        partValue={part.value28}
        handleArchiveMultipleChats={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .callback10
        }
        handleUnarchiveChat={part.value26}
        handleUnarchiveMultipleChats={part.value27}
        handleDeleteChats={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .callback9
        }
        handleEditChatTitle={part.value21}
        handleUpdateChatTags={part.value22}
        handleDuplicateChat={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .value17
        }
        handleCreateNewChatInFolder={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .value14
        }
        handleChatSelected={handleNewChatRequestedResultResult.callback21}
        handleToggleFavorite={part.value25}
        globalLoading={globalLoading}
        handleProfileClick={part.value24}
        handleExportChats={handleExportChatsResult.handleExportChats}
        setFlag={setFlag9}
        licenseVerified={licenseVerified}
        setCurrentOpenProjectSettingsPopup={setCurrentOpenProjectSettingsPopup}
        handleOpenShareChatPopup={handleExportChatsResult.value30}
        isMissing={handleNewChatRequestedResultResult.isMissing2}
        viewArchivedChats={viewArchivedChats}
        setViewArchivedChats={setViewArchivedChats}
        cloudTokenPayload={cloudTokenPayload}
        handleReviewUnsyncedChats={part.value23}
        findCharacterByID={findCharacterByID}
        chatWorkspaceViewFlag2={chatWorkspaceViewFlag6}
        userDataStoreRef={chatStoreRef}
        serverHostConfig={serverHostConfig}
        shouldScrollToMessage={shouldScrollToMessage}
        chatWorkspaceViewState={chatWorkspaceViewState2}
        getChatData={handleNewChatRequestedResultResult.value18}
        lastVerifiedToken={lastVerifiedToken}
        handleExportChatsResult4={handleExportChatsResult.helper}
        handleMessagesCountChanged={handleExportChatsResult.value29}
        handleTemporaryChatStarted={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .value13
        }
        handleNewChatPersisted={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .callback7
        }
        r={requiresManagedProvider}
        setShowNotification={setShowNotification}
        defaultEdittingIndex={defaultEdittingIndex}
        user={user}
        chatWorkspaceViewRef={chatWorkspaceViewRef}
        saveChatData={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .callback11
        }
        getChatController={getChatController}
        createGenerator={createGenerator}
        getModelInfo={getModelInfo}
        recordResultValue={
          handleNewChatRequestedResultResult.recordResult.value12
        }
        chatControllersRef={chatControllersRef}
        setText={setText}
        setGlobalLoading={setGlobalLoading}
        handleSpeechSettingClick={handleExportChatsResult.value32}
        partValue2={part.value20}
        handleOpenPluginsSetings={handleExportChatsResult.value33}
        handleForkChat={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .value15
        }
        handleOpenManageSharedLinks={
          handleExportChatsResult.handleOpenManageSharedLinks
        }
        showFirstMsgTooltip={showFirstMsgTooltip}
        setShowFirstMsgTooltip={setShowFirstMsgTooltip}
        initialChatSystemMessage={initialChatSystemMessage}
        setKBWelcomePopup={setIsOpen11}
        handleRestoreToNewChat={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .value16
        }
        setData={setData}
        partValue3={part.value19}
        setCharacter={setCharacter}
        isLazySettingsPanelOpen={chatWorkspaceViewFlag16}
        setFlag2={setFlag4}
        setData2={setData2}
        setFlag3={setFlag21}
        licenseError={licenseError}
        verifyLicenseKey={handleNewChatRequestedResultResult.callback19}
        recordResultCallback={
          handleNewChatRequestedResultResult.recordResult.callback5
        }
        chatWorkspaceViewList={chatWorkspaceViewList}
        chatWorkspaceViewFlag3={chatWorkspaceViewFlag14}
        setFlag4={setFlag25}
        chatWorkspaceViewFlag4={chatWorkspaceViewFlag12}
        setFlag5={setFlag22}
        setFlag6={setFlag14}
        setIsOpen={setIsOpen6}
        setOpenLicenseKey={setOpenLicenseKey}
        chatWorkspaceViewFlag5={chatWorkspaceViewFlag9}
        chatWorkspaceViewFlag6={chatWorkspaceViewFlag15}
        chatWorkspaceViewFlag7={chatWorkspaceViewFlag18}
        setFlag7={setFlag6}
        isManageSharedLinksOpen={chatWorkspaceViewFlag17}
        setFlag8={setFlag5}
        initialType={initialType}
        count={count}
        chatWorkspaceViewData={chatWorkspaceViewData}
        isBackupSyncDialogOpen={chatWorkspaceViewFlag19}
        data={data}
        isSpeechSettingsDialogOpen={chatWorkspaceViewFlag2}
        setFlag9={setFlag}
        isDecryptKeysDialogOpen={chatWorkspaceViewFlag21}
        setDecryptPassword={setDecryptPassword}
        chatWorkspaceViewFlag8={chatWorkspaceViewFlag20}
        setFlag10={setFlag8}
        initialGithubUrl={initialGithubUrl}
        chatWorkspaceViewFlag9={chatWorkspaceViewFlag5}
        setInitialGithubUrl={setInitialGithubUrl}
        chatWorkspaceViewText={chatWorkspaceViewText}
        isPluginImportDialogOpen={chatWorkspaceViewFlag4}
        setFlag11={setFlag13}
        chatWorkspaceViewFlag10={chatWorkspaceViewFlag3}
        setFlag12={setFlag11}
        chatWorkspaceViewFlag11={chatWorkspaceViewFlag7}
        setFlag13={setFlag18}
        chatWorkspaceViewFlag12={chatWorkspaceViewFlag11}
      />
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
      <PluginsDialog open={isOpen} setOpen={setIsOpen} plugin={plugin} />
      {serverHostConfig?.managed ? (
        <AccountDialog
          target={isOpen3 ? null : chatWorkspaceViewState}
          setTarget={setState}
          opensAfterLogin={true}
        />
      ) : null}
      <BackupReminder
        open={isOpen2}
        setOpen={setIsOpen2}
        setOpenBackupSync={setOpenBackupSync}
      />
      <AppDialog
        data-element-id="fork-chat-dialog"
        open={isOpen12}
        setOpen={() => {}}
        wide={true}
        showCloseButton={false}
      >
        <Stack textAlign="center">
          {chatWorkspaceViewState3 ? (
            <>
              <Stack textSize="xl" weight="semibold" mb="4" textAlign="center">
                <Trans id="jlkjMY" /* Unable to Clone Conversation */ />
              </Stack>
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
                    setIsOpen12(false);
                    setState4(null);
                  }}
                >
                  <Trans id="yz7wBu" /* Close */ />
                </ThemedButton>
              </Stack>
            </>
          ) : (
            <>
              <CenteredActions textSize="xl" weight="semibold" mb="4" gap="4">
                <LoadingSpinner />
                <span>
                  <Trans id="WG6tc6" /* Cloning Conversation... */ />
                </span>
              </CenteredActions>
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
        open={
          chatWorkspaceViewFlag13 &&
          user?.externalUserID !== "anonymous" &&
          !isOpen3
        }
        onClose={() => setFlag23(false)}
        onPutToBackground={() => {
          setFlag23(false);
          setSyncInitiatedOnDevice(true);
        }}
      />
      <FirstSyncScreen open={isOpen3} />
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
            handleExportChatsResult.handleOpenManageSharedLinks();
          }}
          showManageSharedLinks={
            !!handleExportChatsResult.handleOpenManageSharedLinks
          }
        />
      </AppDialog>
      <AppDialog
        data-element-id="support-dialog"
        open={isOpen4}
        setOpen={setIsOpen4}
        wide={true}
      >
        <FeedbackSupportItem />
      </AppDialog>
      <AppDialog
        data-element-id="api-keys-dialog"
        open={isOpen5}
        setOpen={setIsOpen5}
        showCloseButton={false}
        wide2={true}
      >
        <DialogHeading weight="bold">
          <Trans id="faXgrj" /* Manage your API keys */ />
        </DialogHeading>
        <ProviderSettings
          isAPIKeyOptional={hostConfig?.isAPIKeyOptional}
          onCompleted={() => {
            setIsOpen5(false);
          }}
        />
      </AppDialog>
      <AppDialog
        data-element-id="data-mode-dialog"
        open={isOpen6}
        setOpen={() => {}}
        showCloseButton={false}
        wide2={true}
        position="top"
      >
        <DataModeSelection
          licensePayload={licensePayload}
          savedLicenseKey={licenseKey}
          onLocalOnlyModeConfirmed={() => {
            setIsOpen6(false);
          }}
          onCloudSyncDone={() => {
            setIsOpen6(false);
            loadCloudSyncTokenFromCookie();
            scheduleSync();
          }}
        />
      </AppDialog>
      <AppDialog
        data-element-id="cloud-login-dialog"
        open={isOpen7}
        setOpen={setIsOpen7}
        showCloseButton={false}
        max={true}
        padding={false}
      >
        <Column align="stretch" justify="center" fullWidth responsiveRow>
          <div className="sm:w-1/2">
            <CloudLoginPrivacyLink />
          </div>
          <CenteredRow className="sm:w-1/2" padding="4">
            <CloudLoginForm
              defaultEmail={licensePayload?.payload?.email}
              onLoggedIn={() => {
                setIsOpen7(false);
                loadCloudSyncTokenFromCookie();
                scheduleSync({
                  debounceMs: 200,
                });
              }}
            />
          </CenteredRow>
        </Column>
      </AppDialog>
      {isChatFeatureEnabled("useProjectSettings", hostConfig.chatFeatures) ? (
        <ProjectSettingsDialog
          currentOpenProjectSettingsPopup={currentOpenProjectSettingsPopup}
          setCurrentOpenProjectSettingsPopup={
            setCurrentOpenProjectSettingsPopup
          }
        />
      ) : null}
      <ImportAgentsDialog
        open={isOpen8}
        setOpen={setIsOpen8}
        selectCharacter={(character) =>
          handleNewChatRequestedResultResult.handleNewChatRequestedResult.handleNewChatRequested(
            {
              character,
            },
          )
        }
      />
      <OauthCallbackDialog />
      <ExitIntentDialog
        open={isOpen9}
        setOpen={setIsOpen9}
        setOpenBuy={setOpenBuy}
      />
      <ShareChatDialog
        chatID={chatID2}
        open={!!chatID2}
        setOpen={() => setChatID(null)}
        onOpenManageSharedLinks={
          handleExportChatsResult.handleOpenManageSharedLinks
        }
      />
      <UnsyncedChatsDialog
        open={isOpen10}
        setOpen={setIsOpen10}
        onChatSelected={(event) => {
          handleNewChatRequestedResultResult.handleNewChatRequestedResult.callback8(
            "chat",
          );
          handleNewChatRequestedResultResult.callback21(event);
        }}
        onExportChats={handleExportChatsResult.handleExportChats}
      />
      <KbWelcomeDialog
        open={isOpen11}
        setOpen={setIsOpen11}
        onGotoKBClicked={() =>
          handleNewChatRequestedResultResult.handleNewChatRequestedResult.callback8(
            "files",
          )
        }
      />
      <SyncErrorDialog
        onOpenSync={() => {
          setOpenBackupSync(true);
        }}
      />
      {requiresManagedProvider ? (
        <AdminSessionExpiredDialog
          open={handleNewChatRequestedResultResult.isOpen13}
          setOpen={() => {}}
          email={cloudTokenPayload?.user?.email}
        />
      ) : null}
      <TipSlot>
        {({ requestShowTip }) => (
          <>
            <ReviewWidget requestShowTip={requestShowTip} />
            <MobileAppTipDismissButton requestShowTip={requestShowTip} />
            <CloudUserIDHasSentFirstMessageView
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
