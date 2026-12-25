import { FirstMessageSuccessCard } from "./FirstMessageSuccessCard.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";

import { PageMetadata } from "../marketing/PageMetadata.jsx";
import { Navigation } from "../marketing/Navigation.jsx";
import { ChatSidebar } from "../chat/sidebar/ChatSidebar.jsx";
import { CustomBrandSectionContainer } from "../organization/CustomBrandSectionContainer.jsx";
import { BuyLicenseDialogView } from "../account/BuyLicenseDialog.jsx";
import { BackupSyncDialog } from "../backup/BackupSyncDialog.jsx";
import { SpeechSettingsDialog } from "../settings/SpeechSettingsDialog.jsx";
import { setPendingInstallSkillUrl } from "../agents/setPendingInstallSkillUrl.js";
import { parseGithubSkillUrl } from "../agents/parseGithubSkillUrl.js";
import {
  LazyAgents,
  LazyModels,
  LazyPlugins,
  LazyFiles,
  LazyMemories,
  LazyTeams,
  LazyTestPanel,
  LazySettingsPanel,
  LazyPromptsPage,
} from "./lazyWorkspaceTabs.jsx";
import { ChatController } from "../chat/generation/ChatController.js";
import { PluginImportDialog } from "../plugins/PluginImportDialog.jsx";
import { SkillArchiveUploader } from "../agents/SkillArchiveUploader.jsx";
import { LinkedDeviceManagement } from "../account/LinkedDeviceManagement.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { isWideViewport } from "../../shared/utils/browser.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { Trans } from "@lingui/react";
import { WorkspaceBar } from "./WorkspaceBar.jsx";
import { MfaRequiredBanner } from "../authentication/MfaRequiredBanner.jsx";
import { SharedChatMessages } from "../chat/sharing/SharedChatMessages.js";
import { ChatComposer } from "../chat/composer/ChatComposer.jsx";

import { LandingPage } from "../marketing/LandingPage.jsx";
import { PurchaseConfirmation } from "../account/PurchaseConfirmation.jsx";
import { CustomLicenseBuyDialog } from "../account/CustomLicenseBuyDialog.jsx";
import { CustomLicenseReminderDialog } from "../account/CustomLicenseReminderDialog.jsx";
import { LicenseReminderDialog } from "../account/LicenseReminderDialog.jsx";
import { MacAppDialog } from "../account/MacAppDialog.jsx";
import { ManageSharedLinks } from "../chat/sharing/ManageSharedLinks.jsx";
import { ImportDataDialog } from "../backup/ImportDataDialog.jsx";
import { CloudStorageLimitDialog } from "../backup/CloudStorageLimitDialog.jsx";
import { ExampleChatsLoader } from "../chat/sidebar/ExampleChatsLoader.js";
import { InitializeDefaultPlugins } from "../plugins/InitializeDefaultPlugins.js";
import { DecryptKeysDialog } from "../providers/DecryptKeysDialog.jsx";
import { AdminAuthDialog } from "../authentication/AdminAuthDialog.jsx";
import { UnsupportedBrowserDialog } from "./UnsupportedBrowserDialog.jsx";
import { ProfileSettings } from "../account/ProfileSettings.jsx";
import { SidebarColorDialog } from "../settings/SidebarColorDialog.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";

import { TextLink } from "../../shared/ui/TextLink.jsx";

import { ServerLicenseWarningBar, ChangelogSection } from "./WorkspaceLayoutElements.jsx";

export function WorkspaceLayout({ workspace }) {
  const {
    hostConfig,
    showNotification,
    text: pageTitle,
    currentTab,
    workspaceActions,
    isWorkspaceReady,
    workspaceSession,
    chatID,
    setIsBackupSyncDialogOpen,
    setOpenCloudLoginPopup,
    setTarget,
    setOpenBuy,
    licensePayload,
    setOpenSupportPopup,
    setOpenAPIKeysPopup,
    hasValidActiveProvider,
    openAccountSecurity,
    chats,
    unsyncedReasonByChat,
    chatsLoaded,
    part,
    globalLoading,
    setIsDecryptKeysDialogOpen,
    licenseVerified,
    setCurrentOpenProjectSettingsPopup,
    viewArchivedChats,
    setViewArchivedChats,
    cloudTokenPayload,
    findCharacterByID,
    isServerLicenseExpired,
    chatStoreRef,
    serverHostConfig,
    shouldScrollToMessage,
    characterFromLink,
    lastVerifiedToken,
    requiresManagedProvider,
    setShowNotification,
    defaultEditingIndex,
    user,
    mountedChatsRef,
    getChatStore,
    createGenerator,
    getModelInfo,
    temporaryChatStoreRef,
    setText,
    setGlobalLoading,
    showFirstMsgTooltip,
    setShowFirstMsgTooltip,
    initialChatSystemMessage,
    setIsKbWelcomeDialogOpen,
    setData,
    setCharacter,
    isLazySettingsPanelOpen,
    setIsLazySettingsPanelOpen,
    setImportedData,
    setIsSidebarColorDialogOpen,
    licenseError,
    list: chatWorkspaceViewList,
    isWellDoneCardVisible,
    setIsWellDoneCardVisible,
    isLandingPageOpen,
    setIsLandingPageOpen,
    setIsSkillUploaderOpen,
    setIsDataModeDialogOpen,
    setIsLicenseKeyDialogOpen,
    openBuy,
    isLicenseKeyDialogOpen,
    isLicenseReminderDialogOpen,
    setIsLicenseReminderDialogOpen,
    isManageSharedLinksOpen,
    setIsManageSharedLinksOpen,
    initialType,
    count,
    importedData,
    isBackupSyncDialogOpen,
    data,
    isSpeechSettingsDialogOpen,
    setIsSpeechSettingsDialogOpen,
    isDecryptKeysDialogOpen,
    setDecryptPassword,
    isAdminAuthDialogOpen,
    setIsAdminAuthDialogOpen,
    initialGithubUrl,
    isSkillUploaderOpen,
    setInitialGithubUrl,
    cloudSessionKey,
    isPluginImportDialogOpen,
    setIsPluginImportDialogOpen,
    isChangelogOpen,
    setIsChangelogOpen,
    isProfileSettingsOpen,
    setIsProfileSettingsOpen,
    isSidebarColorDialogOpen,
  } = workspace;

  return (
    <div className="custom-theme">
      {hostConfig.hosted ? (
        <PageMetadata
          showNotification={showNotification}
          hostConfig={hostConfig}
          title={pageTitle ? `${pageTitle} - ${hostConfig?.name || "TypingMind.com"}` : undefined}
          key="hosted"
        />
      ) : (
        <PageMetadata
          showNotification={showNotification}
          title={pageTitle ? `${pageTitle} - ${hostConfig?.name || "TypingMind.com"}` : undefined}
          key="cloud"
        />
      )}
      <Navigation
        currentTab={currentTab}
        showNav={isChatFeatureEnabled("navBar", hostConfig.chatFeatures)}
        showWorkspaceBar={workspaceActions.isChatFeatureEnabledResult}
        renderWorkspace={
          isWorkspaceReady && workspaceActions.isChatFeatureEnabledResult
            ? ({ sidebarOpen, setSidebarOpen }) => (
                <WorkspaceBar
                  onNewChatRequested={workspaceSession.chatActions.handleNewChatRequested}
                  expandedMode={sidebarOpen || !isWideViewport()}
                  onOpenSidebar={() => setSidebarOpen(true)}
                  currentTab={currentTab}
                  onClickChat={() => {
                    workspaceSession.chatActions.updateCurrentTab("chat");
                    if (chatID) {
                      window.history.replaceState({}, undefined, "#chat=" + chatID);
                    }
                  }}
                  setOpenCharacterList={() =>
                    workspaceSession.chatActions.updateCurrentTab("agents")
                  }
                  setOpenGlobalModelSettings={() =>
                    workspaceSession.chatActions.updateCurrentTab("models")
                  }
                  openPluginsSettings={() =>
                    workspaceSession.chatActions.updateCurrentTab("plugins")
                  }
                  onClickTeams={() => workspaceSession.chatActions.updateCurrentTab("teams")}
                  onClickTestPage={() => workspaceSession.chatActions.updateCurrentTab("test")}
                  onClickFiles={() => workspaceSession.chatActions.updateCurrentTab("files")}
                  onClickMemories={() => workspaceSession.chatActions.updateCurrentTab("memories")}
                  onClickSettings={() => workspaceSession.chatActions.updateCurrentTab("settings")}
                  hostConfig={hostConfig}
                  setIsBackupSyncDialogOpen={setIsBackupSyncDialogOpen}
                  setOpenCloudLoginPopup={setOpenCloudLoginPopup}
                  setOpenAccountPopup={setTarget}
                  setOpenBuy={setOpenBuy}
                  licensePayload={licensePayload}
                  setOpenSupportPopup={setOpenSupportPopup}
                  setOpenAPIKeysPopup={setOpenAPIKeysPopup}
                  hasAPIKey={hasValidActiveProvider}
                  showAgentsTab={
                    isChatFeatureEnabled("pickCharacters", hostConfig.chatFeatures) &&
                    !workspaceActions.orgForcedCharacter
                  }
                  setOpenPrompts={() => workspaceSession.chatActions.updateCurrentTab("prompts")}
                  onExpand={() => setSidebarOpen(true)}
                />
              )
            : null
        }
        renderNav={
          currentTab === "chat"
            ? ({ setSidebarOpen }) => (
                <ChatSidebar
                  setOpenSecurityPopup={openAccountSecurity}
                  chatID={chatID}
                  chats={chats}
                  syncFailureReasonByChatID={unsyncedReasonByChat}
                  searchChats={workspaceActions.handleSearchChats}
                  moveChatsToFolder={workspaceActions.handleScheduleSync}
                  chatsLoaded={chatsLoaded}
                  onArchiveChat={part.archiveChat}
                  onArchiveMultipleChats={workspaceSession.chatActions.archiveChats}
                  onUnarchiveChat={part.unarchiveChat}
                  onUnarchiveMultipleChats={part.unarchiveChats}
                  onDeleteChats={workspaceSession.chatActions.handleDeleteChatsByIDs}
                  onEditChatTitle={part.renameChat}
                  onUpdateChatTags={part.handleScheduleSync}
                  onDuplicateChat={workspaceSession.chatActions.duplicateChat}
                  onNewChatRequested={workspaceSession.chatActions.handleNewChatRequested}
                  onCreateNewChatInFolder={workspaceSession.chatActions.startChatInFolder}
                  onChatSelected={workspaceSession.openChat}
                  setSidebarOpen={setSidebarOpen}
                  setOpenBuy={setOpenBuy}
                  hostConfig={hostConfig}
                  onToggleFavorite={part.handleToggleFavorite}
                  globalLoading={globalLoading}
                  onProfileClick={part.handleProfileClick}
                  onExportChats={workspaceActions.handleExportChats}
                  setOpenDecrypt={setIsDecryptKeysDialogOpen}
                  setOpenAPIKeysPopup={setOpenAPIKeysPopup}
                  licenseVerified={licenseVerified}
                  licensePlan={licensePayload?.payload?.plan}
                  setOpenCloudLoginPopup={setOpenCloudLoginPopup}
                  onProjectSettingsClick={setCurrentOpenProjectSettingsPopup}
                  onOpenShareChatPopup={workspaceActions.updateChatID}
                  showBuyButton={workspaceSession.isLicenseRequired}
                  showLicenseUpgradeButton={
                    hostConfig.hosted
                      ? hostConfig.requireLicenseKey
                      : licenseVerified === true && licensePayload?.payload?.plan !== "premium"
                  }
                  viewArchivedChats={viewArchivedChats}
                  setViewArchivedChats={setViewArchivedChats}
                  cloudTokenPayload={cloudTokenPayload}
                  onReviewUnsyncedChats={part.updateIsOpen}
                  getAgentByID={findCharacterByID}
                />
              )
            : null
        }
      >
        {({ sidebarOpen, sidebarWidth, setSidebarOpen, closeDesktopSidebar }) => (
          <main
            className={joinClassNames(
              "relative flex flex-col overflow-y-auto",
              currentTab === "chat"
                ? "h-[100svh]"
                : "h-[calc(100svh-var(--workspace-height))] sm:h-[100svh]",
            )}
          >
            {hostConfig.mfaRequirement?.state === "upcoming" ? (
              <MfaRequiredBanner
                fullWidth={true}
                requirement={hostConfig.mfaRequirement}
                orgID={hostConfig.orgID}
                workspaceName={hostConfig.name}
                onOpenSecurity={() => setTarget("security")}
              />
            ) : null}
            {isServerLicenseExpired ? (
              <ServerLicenseWarningBar>
                <Trans
                  id="PXyZ44" /* Action Required: This server license has expired. Please contact your server administrator... */
                />
              </ServerLicenseWarningBar>
            ) : null}
            {isWorkspaceReady ? (
              currentTab === "chat" ? (
                <SharedChatMessages
                  userDataStoreRef={chatStoreRef}
                  chatID={chatID}
                  systemCharacters={serverHostConfig?.systemCharacters}
                  shouldScrollToMessage={shouldScrollToMessage}
                  key={`${chatID}-${characterFromLink?.id || ""}`}
                >
                  {({ preloadChatData, preloadUserData, searchTarget }) => {
                    const getOrCreateChatController = ({
                      chatID: requestedChatID,
                      preloadChatData,
                    }) => {
                      mountedChatsRef.current = mountedChatsRef.current || {};
                      let chatController = mountedChatsRef.current[requestedChatID];
                      if (!chatController) {
                        chatController = new ChatController({
                          chatID: requestedChatID,
                          saveChatData: workspaceSession.chatActions.updateChatFields,
                          getLatestChatWithLock: (readChat) =>
                            getChatStore(requestedChatID).getChatDataWithLock(
                              requestedChatID,
                              readChat,
                            ),
                          createGenerator,
                          getModelInfo,
                          updateMemory: workspaceSession.recordResult.handleMemoryAction,
                          attachmentRegistry: preloadChatData?.attachmentRegistry,
                        });
                        chatController.on("destroyed", () => {
                          delete mountedChatsRef.current[requestedChatID];
                          temporaryChatStoreRef.current.deleteChatsByIDs([requestedChatID]);
                        });
                        chatController.on("titleUpdated", (titleUpdatedEvent) => {
                          if (requestedChatID === chatID) {
                            setText(titleUpdatedEvent);
                          }
                        });
                        chatController.on("loadingStateUpdated", (loadingStateUpdatedEvent) => {
                          setGlobalLoading((previousGlobalLoading) => {
                            if (loadingStateUpdatedEvent)
                              return {
                                ...previousGlobalLoading,
                                [requestedChatID]: true,
                              };
                            {
                              const result = {
                                ...previousGlobalLoading,
                              };
                              delete result[requestedChatID];
                              return result;
                            }
                          });
                        });
                        if (preloadChatData?.savedControllerState) {
                          chatController.restore(preloadChatData.savedControllerState);
                        }
                        mountedChatsRef.current[requestedChatID] = chatController;
                      }
                      return chatController;
                    };
                    return (
                      <ChatComposer
                        getChatData={workspaceSession.getChatData}
                        authenticated={
                          (serverHostConfig?.orgActive ||
                            serverHostConfig?.freeMessagesRemaining > 0) &&
                          (serverHostConfig?.licenseToken || (lastVerifiedToken && licenseVerified))
                        }
                        onUnauthorized={
                          hostConfig?.managed && !hostConfig?.allowGuests
                            ? workspaceActions.openAdminAuthDialog
                            : null
                        }
                        setOpenBuy={setOpenBuy}
                        chatID={chatID}
                        onMessagesCountChanged={workspaceActions.handleElapsedTime}
                        onTemporaryChatStarted={workspaceSession.chatActions.handleAddChats}
                        onNewChatPersisted={workspaceSession.chatActions.addExistingChat}
                        onNewChatRequested={workspaceSession.chatActions.handleNewChatRequested}
                        onCreateNewChatInFolder={workspaceSession.chatActions.startChatInFolder}
                        customBrandSection={
                          hostConfig.hosted
                            ? (align) => (
                                <CustomBrandSectionContainer
                                  hostConfig={hostConfig}
                                  align={align}
                                />
                              )
                            : null
                        }
                        useClientSideModel={!requiresManagedProvider}
                        onNotification={setShowNotification}
                        preloadChatData={preloadChatData}
                        preloadUserData={preloadUserData}
                        defaultEditingIndex={defaultEditingIndex}
                        overrideBotAvatarURL={hostConfig ? hostConfig.botAvatarURL : undefined}
                        sidebarOpen={sidebarOpen}
                        sidebarWidth={sidebarWidth}
                        onChatSelected={(event, historyState) => {
                          workspaceSession.openChat(event, historyState);
                        }}
                        allowChangeModel={!serverHostConfig?.useDefaultModelSettings}
                        orgDefaultModel={serverHostConfig?.defaultModel}
                        welcomeMessage={hostConfig?.welcomeMessage}
                        showWelcomeMessage={
                          !(
                            isChatFeatureEnabled(
                              "hideWelcomeMessageForLoggedInUsers",
                              hostConfig?.chatFeatures,
                            ) &&
                            (serverHostConfig?.requireLicenseKey
                              ? !!lastVerifiedToken
                              : (serverHostConfig?.orgActive ||
                                  serverHostConfig?.freeMessagesRemaining > 0) &&
                                serverHostConfig?.licenseToken &&
                                user?.externalUserID !== "anonymous")
                          ) && true
                        }
                        chatFeatures={hostConfig?.chatFeatures}
                        orgPrompts={serverHostConfig?.systemPrompts}
                        chatController={getOrCreateChatController({
                          chatID,
                          preloadChatData,
                        })}
                        footerMessage={hostConfig.footerMessage}
                        onSpeechSettingClick={workspaceActions.handleSpeechSettingClick}
                        allowCustomModel={isChatFeatureEnabled(
                          "customModels",
                          hostConfig.chatFeatures,
                        )}
                        showBuyButton={workspaceSession.isLicenseRequired}
                        onSidebarMenuClick={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          setSidebarOpen((previousSidebarOpen) => !previousSidebarOpen);
                        }}
                        onCloseDesktopSidebar={closeDesktopSidebar}
                        orgModelSettings={serverHostConfig?.modelSettings}
                        systemCharacters={serverHostConfig?.systemCharacters}
                        systemModels={serverHostConfig?.systemModels}
                        searchTarget={searchTarget}
                        onUserProfileClick={
                          isChatFeatureEnabled("yourProfile", hostConfig.chatFeatures)
                            ? part.openProfileSettings
                            : undefined
                        }
                        defaultSelectedCharacter={
                          characterFromLink || workspaceActions.orgForcedCharacter
                        }
                        allowResetCharacter={!workspaceActions.orgForcedCharacter}
                        orgForcedCharacter={workspaceActions.orgForcedCharacter}
                        requireSelectCharacterBeforeChat={
                          hostConfig.requireSelectCharacterBeforeChat
                        }
                        onGlobalModelSettingsClick={() =>
                          workspaceSession.chatActions.updateCurrentTab("models")
                        }
                        onOpenPluginsSettings={workspaceActions.openPlugins}
                        onForkChat={workspaceSession.chatActions.handleForkChatAtMessage}
                        onOpenManageSharedLinks={
                          licensePayload && cloudTokenPayload
                            ? workspaceActions.handleOpenManageSharedLinks
                            : undefined
                        }
                        shouldScrollToMessage={shouldScrollToMessage}
                        setOpenCharacterList={() =>
                          workspaceSession.chatActions.updateCurrentTab("agents")
                        }
                        onOpenShareChatPopup={workspaceActions.updateChatID}
                        onExportChat={(event) => workspaceActions.handleExportChats([event])}
                        allowToShowCostEstimation={
                          isChatFeatureEnabled("showCostEstimation", hostConfig.chatFeatures) ||
                          hostConfig.externalAuthConfig?.type === "setapp"
                        }
                        showFirstMsgTooltip={showFirstMsgTooltip}
                        setShowFirstMsgTooltip={setShowFirstMsgTooltip}
                        initialChatSystemMessage={initialChatSystemMessage}
                        setIsKbWelcomeDialogOpen={setIsKbWelcomeDialogOpen}
                        onRequestCloudLogin={() => setOpenCloudLoginPopup(true)}
                        onRestoreToNewChat={workspaceSession.chatActions.handleRestoreChatSnapshot}
                        onOpenProjectSettings={setCurrentOpenProjectSettingsPopup}
                        onEditChatTitle={part.renameChat}
                        onDeleteChat={workspaceSession.chatActions.handleDeleteChatsByIDs}
                        setCloudStorageExceedPopupData={setData}
                        key={chatID}
                      />
                    );
                  }}
                </SharedChatMessages>
              ) : currentTab === "agents" ? (
                <LazyAgents
                  onCharacterSelected={(event) => {
                    part.startCharacterChat(event);
                    if (sidebarOpen && !isWideViewport()) {
                      setSidebarOpen(false);
                    }
                  }}
                  systemCharacters={serverHostConfig?.systemCharacters}
                  onShare={(event) => {
                    setCharacter(event);
                  }}
                />
              ) : currentTab === "models" ? (
                <LazyModels />
              ) : currentTab === "plugins" ? (
                <LazyPlugins
                  onOpenManageSharedLinks={
                    licensePayload && cloudTokenPayload
                      ? workspaceActions.handleOpenManageSharedLinks
                      : undefined
                  }
                  onLoginCloudSync={() => {
                    setOpenCloudLoginPopup(true);
                  }}
                />
              ) : currentTab === "files" ? (
                <LazyFiles
                  goToAgentPage={() => {
                    workspaceSession.chatActions.updateCurrentTab("agents");
                  }}
                  onLoginCloudSync={() => {
                    setOpenCloudLoginPopup(true);
                  }}
                />
              ) : currentTab === "memories" ? (
                <LazyMemories />
              ) : currentTab === "teams" ? (
                <LazyTeams />
              ) : currentTab === "test" ? (
                <LazyTestPanel />
              ) : currentTab === "settings" ? (
                <LazySettingsPanel
                  userDataStoreRef={chatStoreRef}
                  hostConfig={hostConfig}
                  open={isLazySettingsPanelOpen}
                  setOpen={setIsLazySettingsPanelOpen}
                  onImportData={(event) => {
                    setIsLazySettingsPanelOpen(false);
                    setImportedData(event);
                  }}
                  setIsSidebarColorDialogOpen={setIsSidebarColorDialogOpen}
                  onOpenManageSharedLinks={() => {
                    setIsLazySettingsPanelOpen(false);
                    workspaceActions.handleOpenManageSharedLinks();
                  }}
                  showManageSharedLinks={!!(licensePayload && cloudTokenPayload)}
                  licensePayload={licensePayload}
                  allowCloudSubscription={
                    !hostConfig.managed || hostConfig?.externalAuthConfig?.type === "setapp"
                  }
                  licenseError={licenseError}
                  verifyLicenseKey={workspaceSession.interval}
                  onBuyOrUpgrade={() => {
                    setOpenBuy(true);
                  }}
                  onViewArchivedChats={() => {
                    setViewArchivedChats(true);
                    workspaceSession.chatActions.updateCurrentTab("chat");
                    workspaceSession.recordResult.refreshChats({
                      withArchived: true,
                    });
                    workspaceSession.chatActions.handleNewChatRequested();
                  }}
                  onPluginShortcutClick={() => {
                    workspaceSession.chatActions.updateCurrentTab("plugins");
                  }}
                  onNavigateToKB={() => workspaceSession.chatActions.updateCurrentTab("files")}
                />
              ) : currentTab === "prompts" ? (
                <LazyPromptsPage
                  usePrompt={(prompt) => {
                    workspaceSession.chatActions.updateCurrentTab("chat");
                    chatWorkspaceViewList.replace(
                      {
                        pathname: "/",
                        query: {
                          message: prompt?.prompt,
                        },
                      },
                      undefined,
                      {
                        shallow: true,
                      },
                    );
                    if (sidebarOpen && !isWideViewport()) {
                      setSidebarOpen(false);
                    }
                  }}
                  orgPrompts={serverHostConfig?.systemPrompts}
                  canUseCommunityPrompts={isChatFeatureEnabled(
                    "communityPrompts",
                    hostConfig.chatFeatures,
                  )}
                />
              ) : null
            ) : null}
          </main>
        )}
      </Navigation>
      {isWellDoneCardVisible ? (
        <FirstMessageSuccessCard setIsWellDoneCardVisible={setIsWellDoneCardVisible} />
      ) : null}
      <LandingPage
        withBanner={true}
        open={isLandingPageOpen}
        setOpen={setIsLandingPageOpen}
        onTryNow={() => {
          setIsLandingPageOpen(false);
        }}
        setOpenBuy={setOpenBuy}
        onClosed={() => setIsSkillUploaderOpen(true)}
      />
      <PurchaseConfirmation
        licenseVerified={licenseVerified}
        verifyLicenseKey={workspaceSession.interval}
        onActivated={() => {
          if (cloudTokenPayload?.user) {
            const uRL = new URL(window.location.href);
            uRL.searchParams.delete("paddle_transaction_id");
            window.history.replaceState({}, document.title, uRL);
          } else
            setTimeout(() => {
              setIsDataModeDialogOpen(true);
            }, 300);
        }}
      />
      {serverHostConfig.requireLicenseKey ? (
        <CustomLicenseBuyDialog
          licensePayload={licensePayload}
          setIsLicenseKeyDialogOpen={setIsLicenseKeyDialogOpen}
          open={openBuy}
          setOpen={setOpenBuy}
        />
      ) : (
        <BuyLicenseDialogView
          licensePayload={licensePayload}
          setIsLicenseKeyDialogOpen={setIsLicenseKeyDialogOpen}
          open={openBuy}
          setOpen={setOpenBuy}
          showAlreadyHasLicense={true}
        />
      )}
      <AppDialog
        data-element-id="license-key-dialog"
        open={isLicenseKeyDialogOpen}
        setOpen={setIsLicenseKeyDialogOpen}
        showCloseButton={false}
        customZ="z-[110]"
      >
        <Heading scale="xl" weight="semibold" tone="strong">
          <Trans id="x2eJEV" /* License key */ />
        </Heading>
        {isLicenseKeyDialogOpen ? (
          <LinkedDeviceManagement
            licenseError={licenseError}
            verifyLicenseKey={workspaceSession.interval}
            licensePayload={licensePayload}
            onActivated={() => {
              setIsLicenseKeyDialogOpen(false);
              setIsLandingPageOpen(false);
            }}
            onBuyOrUpgrade={() => {
              setIsLicenseKeyDialogOpen(false);
              setTimeout(() => {
                setOpenBuy(true);
              }, 500);
            }}
          />
        ) : null}
      </AppDialog>
      {serverHostConfig.requireLicenseKey ? (
        <CustomLicenseReminderDialog
          open={isLicenseReminderDialogOpen}
          setOpen={setIsLicenseReminderDialogOpen}
          setIsLicenseKeyDialogOpen={setIsLicenseKeyDialogOpen}
          setOpenBuy={setOpenBuy}
        />
      ) : (
        <LicenseReminderDialog
          open={isLicenseReminderDialogOpen}
          setOpen={setIsLicenseReminderDialogOpen}
          setIsLicenseKeyDialogOpen={setIsLicenseKeyDialogOpen}
          setOpenBuy={setOpenBuy}
        />
      )}
      {isWorkspaceReady ? <MacAppDialog /> : null}
      {licensePayload && cloudTokenPayload ? (
        <ManageSharedLinks
          open={isManageSharedLinksOpen}
          setOpen={setIsManageSharedLinksOpen}
          initialType={initialType}
          key={initialType ? `${initialType}-${count}` : "default"}
        />
      ) : null}
      <ImportDataDialog
        open={!!importedData}
        setOpen={() => {
          setImportedData(null);
        }}
        data={importedData}
        onImportDone={workspaceSession.recordResult.refreshChats}
      />
      <BackupSyncDialog
        allowCloudSubscription={
          !hostConfig.managed || hostConfig?.externalAuthConfig?.type === "setapp"
        }
        open={isBackupSyncDialogOpen}
        setOpen={setIsBackupSyncDialogOpen}
        licensePayload={licensePayload}
        onNavigateToKB={() => {
          setIsBackupSyncDialogOpen(false);
          workspaceSession.chatActions.updateCurrentTab("files");
        }}
      />
      <CloudStorageLimitDialog
        data={data}
        setData={setData}
        onReviewStorage={() => {
          setIsBackupSyncDialogOpen(true);
        }}
      />
      {isChatFeatureEnabled("textToSpeech", hostConfig.chatFeatures) ? (
        <SpeechSettingsDialog
          open={isSpeechSettingsDialogOpen}
          setOpen={setIsSpeechSettingsDialogOpen}
        />
      ) : null}
      <ExampleChatsLoader onLoaded={workspaceSession.recordResult.refreshChats} />
      <InitializeDefaultPlugins />
      <DecryptKeysDialog
        open={isDecryptKeysDialogOpen}
        setOpen={setIsDecryptKeysDialogOpen}
        setDecryptPassword={setDecryptPassword}
      />
      {hostConfig.managed ? (
        <AdminAuthDialog
          open={isAdminAuthDialogOpen}
          setOpen={setIsAdminAuthDialogOpen}
          hostConfig={hostConfig}
          orgActive={hostConfig.orgActive}
        />
      ) : null}
      {initialGithubUrl ? (
        <SkillArchiveUploader
          open={isSkillUploaderOpen && !isLandingPageOpen}
          setOpen={(open) => {
            if (!open) {
              setPendingInstallSkillUrl(null);
              setInitialGithubUrl(null);
            }
          }}
          initialGithubUrl={initialGithubUrl}
          signInSessionKey={cloudSessionKey}
          onSignIn={() => {
            setPendingInstallSkillUrl(parseGithubSkillUrl(initialGithubUrl));
            setOpenCloudLoginPopup(true);
          }}
        />
      ) : null}
      <PluginImportDialog
        open={isPluginImportDialogOpen}
        setOpen={setIsPluginImportDialogOpen}
        orgPlugins={serverHostConfig?.plugins}
      />
      <UnsupportedBrowserDialog />
      <AppDialog
        data-element-id="changelog-dialog"
        size="xl"
        open={isChangelogOpen}
        setOpen={setIsChangelogOpen}
      >
        <Stack mb="4" textAlign="center">
          <ChangelogSection>
            <Trans id="CWe7wB" /* Changelog */ />
          </ChangelogSection>
          <Text as="div" scale="sm" tone="captionGray">
            <Trans id="5sQUqJ" /* New features, improvements, and bug fixes. */ />
          </Text>
        </Stack>
        <Stack textAlign="end" mb="2">
          <TextLink
            data-element-id="changelog-full-page-link"
            target="_blank"
            rel="noreferrer"
            href="https://www.typingmind.com/changelog"
            variant="link"
          >
            <Trans id="wc9o2P" /* Open Full Page → */ />
          </TextLink>
        </Stack>
        {isChangelogOpen ? (
          <iframe
            src="https://www.typingmind.com/changelog"
            style={{
              height: 600,
            }}
            className="w-full"
          />
        ) : null}
      </AppDialog>
      <AppDialog
        data-element-id="profile-picture-dialog"
        size="xl"
        open={isProfileSettingsOpen}
        setOpen={setIsProfileSettingsOpen}
        showCloseButton={false}
      >
        <ProfileSettings hostConfig={hostConfig} onDone={() => setIsProfileSettingsOpen(false)} />
      </AppDialog>
      <SidebarColorDialog open={isSidebarColorDialogOpen} setOpen={setIsSidebarColorDialogOpen} />
    </div>
  );
}
