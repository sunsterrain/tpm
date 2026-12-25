import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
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
  ChatController,
  LazyAgents,
  LazyModels,
  LazyPlugins,
  LazyFiles,
  LazyMemories,
  LazyTeams,
  LazyTestPanel,
  LazySettingsPanel,
  LazySettings,
} from "../chat/ChatPage.jsx";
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
import { DelayedTransition } from "../../shared/ui/DelayedTransition.jsx";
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
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { GrayNote } from "../../shared/ui/common/GrayNote.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.jsx";
import {
  ActionRequiredThisServerLicenCard,
  ChangelogSection,
  ContinueWorkspaceSetupGrid,
  WellDoneCard,
  WellDoneHeading,
  WorkspaceLoadingLogo,
} from "./WorkspaceLayoutElements.jsx";

export function WorkspaceLayout({
  hostConfig,
  showNotification,
  pageTitle,
  currentTab,
  isChatFeatureEnabledResult: showWorkspaceBar,
  isWorkspaceReady,
  handleNewChatRequested,
  updateCurrentTab: selectWorkspaceTab,
  chatID,
  setOpenBackupSync,
  setOpenCloudLoginPopup,
  setOpenAccountPopup,
  setOpenBuy,
  licensePayload,
  setOpenSupportPopup,
  setOpenAPIKeysPopup,
  hasValidActiveProvider,
  orgForcedCharacter,
  openAccountSecurity,
  chats,
  unsyncedReasonByChat,
  handleSearchChats,
  handleScheduleSync,
  chatsLoaded,
  partValue: a_2,
  handleArchiveMultipleChats,
  handleUnarchiveChat,
  handleUnarchiveMultipleChats,
  handleDeleteChats,
  handleEditChatTitle,
  handleUpdateChatTags,
  handleDuplicateChat,
  handleCreateNewChatInFolder,
  handleChatSelected,
  handleToggleFavorite,
  globalLoading,
  handleProfileClick,
  handleExportChats,
  setIsDecryptKeysDialogOpen: setOpen,
  licenseVerified,
  setCurrentOpenProjectSettingsPopup,
  handleOpenShareChatPopup,
  isLicenseRequired,
  viewArchivedChats,
  setViewArchivedChats,
  cloudTokenPayload,
  handleReviewUnsyncedChats,
  findCharacterByID,
  isServerLicenseExpired,
  userDataStoreRef,
  serverHostConfig,
  shouldScrollToMessage,
  characterFromLink,
  getChatData,
  lastVerifiedToken,
  helper,
  handleMessagesCountChanged,
  handleTemporaryChatStarted,
  handleNewChatPersisted,
  r: useClientSideModel,
  setShowNotification,
  defaultEdittingIndex,
  user,
  chatWorkspaceViewRef,
  saveChatData,
  getChatController,
  createGenerator,
  getModelInfo,
  recordResultValue,
  chatControllersRef,
  setText,
  setGlobalLoading,
  handleSpeechSettingClick,
  partValue2: partValue,
  handleOpenPluginsSetings,
  handleForkChat,
  handleOpenManageSharedLinks,
  showFirstMsgTooltip,
  setShowFirstMsgTooltip,
  initialChatSystemMessage,
  setKBWelcomePopup,
  handleRestoreToNewChat,
  setData: setCloudStorageExceedPopupData,
  startCharacterChat,
  setCharacter,
  isLazySettingsPanelOpen,
  setIsLazySettingsPanelOpen,
  setImportedData,
  setOpenSidebarColorPopup,
  licenseError,
  verifyLicenseKey,
  recordResultCallback: handleImportDone,
  chatWorkspaceViewList,
  isWellDoneCardVisible,
  setIsWellDoneCardVisible,
  isLandingPageOpen,
  setIsLandingPageOpen,
  setIsSkillUploaderOpen,
  setIsOpen,
  setOpenLicenseKey,
  openBuy: open,
  isAppDialogOpen,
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
  cloudSessionKey: signInSessionKey,
  isPluginImportDialogOpen,
  setIsPluginImportDialogOpen,
  isChangelogOpen,
  setIsChangelogOpen,
  isProfileSettingsOpen,
  setIsProfileSettingsOpen,
  isSidebarColorDialogOpen,
}) {
  return (
    <div className="custom-theme">
      {hostConfig.hosted ? (
        <PageMetadata
          showNotification={showNotification}
          hostConfig={hostConfig}
          title={
            pageTitle
              ? `${pageTitle} - ${hostConfig?.name || "TypingMind.com"}`
              : undefined
          }
          key="hosted"
        />
      ) : (
        <PageMetadata
          showNotification={showNotification}
          title={
            pageTitle
              ? `${pageTitle} - ${hostConfig?.name || "TypingMind.com"}`
              : undefined
          }
          key="cloud"
        />
      )}
      <Navigation
        currentTab={currentTab}
        showNav={isChatFeatureEnabled("navBar", hostConfig.chatFeatures)}
        showWorkspaceBar={showWorkspaceBar}
        renderWorkspace={
          isWorkspaceReady && showWorkspaceBar
            ? ({ sidebarOpen, setSidebarOpen }) => (
                <WorkspaceBar
                  onNewChatRequested={handleNewChatRequested}
                  expandedMode={sidebarOpen || !isWideViewport()}
                  onOpenSidebar={() => setSidebarOpen(true)}
                  currentTab={currentTab}
                  onClickChat={() => {
                    selectWorkspaceTab("chat");
                    if (chatID) {
                      window.history.replaceState(
                        {},
                        undefined,
                        "#chat=" + chatID,
                      );
                    }
                  }}
                  setOpenCharacterList={() => selectWorkspaceTab("agents")}
                  setOpenGlobalModelSettings={() =>
                    selectWorkspaceTab("models")
                  }
                  openPluginsSettings={() => selectWorkspaceTab("plugins")}
                  onClickTeams={() => selectWorkspaceTab("teams")}
                  onClickTestPage={() => selectWorkspaceTab("test")}
                  onClickFiles={() => selectWorkspaceTab("files")}
                  onClickMemories={() => selectWorkspaceTab("memories")}
                  onClickSettings={() => selectWorkspaceTab("settings")}
                  hostConfig={hostConfig}
                  setOpenBackupSync={setOpenBackupSync}
                  setOpenCloudLoginPopup={setOpenCloudLoginPopup}
                  setOpenAccountPopup={setOpenAccountPopup}
                  setOpenBuy={setOpenBuy}
                  licensePayload={licensePayload}
                  setOpenSupportPopup={setOpenSupportPopup}
                  setOpenAPIKeysPopup={setOpenAPIKeysPopup}
                  hasAPIKey={hasValidActiveProvider}
                  showAgentsTab={
                    isChatFeatureEnabled(
                      "pickCharacters",
                      hostConfig.chatFeatures,
                    ) && !orgForcedCharacter
                  }
                  setOpenPrompts={() => selectWorkspaceTab("prompts")}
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
                  searchChats={handleSearchChats}
                  moveChatsToFolder={handleScheduleSync}
                  chatsLoaded={chatsLoaded}
                  onArchiveChat={a_2}
                  onArchiveMultipleChats={handleArchiveMultipleChats}
                  onUnarchiveChat={handleUnarchiveChat}
                  onUnarchiveMultipleChats={handleUnarchiveMultipleChats}
                  onDeleteChats={handleDeleteChats}
                  onEditChatTitle={handleEditChatTitle}
                  onUpdateChatTags={handleUpdateChatTags}
                  onDuplicateChat={handleDuplicateChat}
                  onNewChatRequested={handleNewChatRequested}
                  onCreateNewChatInFolder={handleCreateNewChatInFolder}
                  onChatSelected={handleChatSelected}
                  setSidebarOpen={setSidebarOpen}
                  setOpenBuy={setOpenBuy}
                  hostConfig={hostConfig}
                  onToggleFavorite={handleToggleFavorite}
                  globalLoading={globalLoading}
                  onProfileClick={handleProfileClick}
                  onExportChats={handleExportChats}
                  setOpenDecrypt={setOpen}
                  setOpenAPIKeysPopup={setOpenAPIKeysPopup}
                  licenseVerified={licenseVerified}
                  licensePlan={licensePayload?.payload?.plan}
                  setOpenCloudLoginPopup={setOpenCloudLoginPopup}
                  onProjectSettingsClick={setCurrentOpenProjectSettingsPopup}
                  onOpenShareChatPopup={handleOpenShareChatPopup}
                  showBuyButton={isLicenseRequired}
                  showLicenseUpgradeButton={
                    hostConfig.hosted
                      ? hostConfig.requireLicenseKey
                      : licenseVerified === true &&
                        licensePayload?.payload?.plan !== "premium"
                  }
                  viewArchivedChats={viewArchivedChats}
                  setViewArchivedChats={setViewArchivedChats}
                  cloudTokenPayload={cloudTokenPayload}
                  onReviewUnsyncedChats={handleReviewUnsyncedChats}
                  getAgentByID={findCharacterByID}
                />
              )
            : null
        }
      >
        {({
          sidebarOpen,
          sidebarWidth,
          setSidebarOpen,
          closeDesktopSidebar,
        }) => (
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
                onOpenSecurity={() => setOpenAccountPopup("security")}
              />
            ) : null}
            {isServerLicenseExpired ? (
              <ActionRequiredThisServerLicenCard>
                <Trans
                  id="PXyZ44" /* Action Required: This server license has expired. Please contact your server administrator... */
                />
              </ActionRequiredThisServerLicenCard>
            ) : null}
            {isWorkspaceReady ? (
              currentTab === "chat" ? (
                <SharedChatMessages
                  userDataStoreRef={userDataStoreRef}
                  chatID={chatID}
                  systemCharacters={serverHostConfig?.systemCharacters}
                  shouldScrollToMessage={shouldScrollToMessage}
                  key={`${chatID}-${characterFromLink?.id || ""}`}
                >
                  {({ preloadChatData, preloadUserData, searchTarget }) => {
                    const getOrCreateChatController = ({
                      chatID: chatID2,
                      preloadChatData,
                    }) => {
                      chatWorkspaceViewRef.current =
                        chatWorkspaceViewRef.current || {};
                      let chatController =
                        chatWorkspaceViewRef.current[chatID2];
                      if (!chatController) {
                        chatController = new ChatController({
                          chatID: chatID2,
                          saveChatData,
                          getLatestChatWithLock: (readChat) =>
                            getChatController(chatID2).getChatDataWithLock(
                              chatID2,
                              readChat,
                            ),
                          createGenerator,
                          getModelInfo,
                          updateMemory: recordResultValue,
                          attachmentRegistry:
                            preloadChatData?.attachmentRegistry,
                        });
                        chatController.on("destroyed", () => {
                          delete chatWorkspaceViewRef.current[chatID2];
                          chatControllersRef.current.deleteChatsByIDs([
                            chatID2,
                          ]);
                        });
                        chatController.on(
                          "titleUpdated",
                          (titleUpdatedEvent) => {
                            if (chatID2 === chatID) {
                              setText(titleUpdatedEvent);
                            }
                          },
                        );
                        chatController.on(
                          "loadingStateUpdated",
                          (loadingStateUpdatedEvent) => {
                            setGlobalLoading((previousGlobalLoading) => {
                              if (loadingStateUpdatedEvent)
                                return {
                                  ...previousGlobalLoading,
                                  [chatID2]: true,
                                };
                              {
                                const result = {
                                  ...previousGlobalLoading,
                                };
                                delete result[chatID2];
                                return result;
                              }
                            });
                          },
                        );
                        if (preloadChatData?.savedControllerState) {
                          chatController.restore(
                            preloadChatData.savedControllerState,
                          );
                        }
                        chatWorkspaceViewRef.current[chatID2] = chatController;
                      }
                      return chatController;
                    };
                    return (
                      <ChatComposer
                        getChatData={getChatData}
                        authenticated={
                          (serverHostConfig?.orgActive ||
                            serverHostConfig?.freeMessagesRemaining > 0) &&
                          (serverHostConfig?.licenseToken ||
                            (lastVerifiedToken && licenseVerified))
                        }
                        onUnauthorized={
                          hostConfig?.managed && !hostConfig?.allowGuests
                            ? helper
                            : null
                        }
                        setOpenBuy={setOpenBuy}
                        chatID={chatID}
                        onMessagesCountChanged={handleMessagesCountChanged}
                        onTemporaryChatStarted={handleTemporaryChatStarted}
                        onNewChatPersisted={handleNewChatPersisted}
                        onNewChatRequested={handleNewChatRequested}
                        onCreateNewChatInFolder={handleCreateNewChatInFolder}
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
                        useClientSideModel={!useClientSideModel}
                        onNotification={setShowNotification}
                        preloadChatData={preloadChatData}
                        preloadUserData={preloadUserData}
                        defaultEdittingIndex={defaultEdittingIndex}
                        overrideBotAvatarURL={
                          hostConfig ? hostConfig.botAvatarURL : undefined
                        }
                        sidebarOpen={sidebarOpen}
                        sidebarWidth={sidebarWidth}
                        onChatSelected={(event, historyState) => {
                          handleChatSelected(event, historyState);
                        }}
                        allowChangeModel={
                          !serverHostConfig?.useDefaultModelSettings
                        }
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
                                  serverHostConfig?.freeMessagesRemaining >
                                    0) &&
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
                        onSpeechSettingClick={handleSpeechSettingClick}
                        allowCustomModel={isChatFeatureEnabled(
                          "customModels",
                          hostConfig.chatFeatures,
                        )}
                        showBuyButton={isLicenseRequired}
                        onSidebarMenuClick={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          setSidebarOpen(
                            (previousSidebarOpen) => !previousSidebarOpen,
                          );
                        }}
                        onCloseDesktopSidebar={closeDesktopSidebar}
                        orgModelSettings={serverHostConfig?.modelSettings}
                        systemCharacters={serverHostConfig?.systemCharacters}
                        systemModels={serverHostConfig?.systemModels}
                        searchTarget={searchTarget}
                        onUserProfileClick={
                          isChatFeatureEnabled(
                            "yourProfile",
                            hostConfig.chatFeatures,
                          )
                            ? partValue
                            : undefined
                        }
                        defaultSelectedCharacter={
                          characterFromLink || orgForcedCharacter
                        }
                        allowResetCharacter={!orgForcedCharacter}
                        orgForcedCharacter={orgForcedCharacter}
                        requireSelectCharacterBeforeChat={
                          hostConfig.requireSelectCharacterBeforeChat
                        }
                        onGlobalModelSettingsClick={() =>
                          selectWorkspaceTab("models")
                        }
                        onOpenPluginsSetings={handleOpenPluginsSetings}
                        onForkChat={handleForkChat}
                        onOpenManageSharedLinks={
                          licensePayload && cloudTokenPayload
                            ? handleOpenManageSharedLinks
                            : undefined
                        }
                        shouldScrollToMessage={shouldScrollToMessage}
                        setOpenCharacterList={() =>
                          selectWorkspaceTab("agents")
                        }
                        onOpenShareChatPopup={handleOpenShareChatPopup}
                        onExportChat={(event) => handleExportChats([event])}
                        allowToShowCostEstimation={
                          isChatFeatureEnabled(
                            "showCostEstimation",
                            hostConfig.chatFeatures,
                          ) || hostConfig.externalAuthConfig?.type === "setapp"
                        }
                        showFirstMsgTooltip={showFirstMsgTooltip}
                        setShowFirstMsgTooltip={setShowFirstMsgTooltip}
                        initialChatSystemMessage={initialChatSystemMessage}
                        setKBWelcomePopup={setKBWelcomePopup}
                        onRequestCloudLogin={() => setOpenCloudLoginPopup(true)}
                        onRestoreToNewChat={handleRestoreToNewChat}
                        onOpenProjectSettings={
                          setCurrentOpenProjectSettingsPopup
                        }
                        onEditChatTitle={handleEditChatTitle}
                        onDeleteChat={handleDeleteChats}
                        setCloudStorageExceedPopupData={
                          setCloudStorageExceedPopupData
                        }
                        key={chatID}
                      />
                    );
                  }}
                </SharedChatMessages>
              ) : currentTab === "agents" ? (
                <LazyAgents
                  onCharacterSelected={(event) => {
                    startCharacterChat(event);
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
                      ? handleOpenManageSharedLinks
                      : undefined
                  }
                  onLoginCloudSync={() => {
                    setOpenCloudLoginPopup(true);
                  }}
                />
              ) : currentTab === "files" ? (
                <LazyFiles
                  goToAgentPage={() => {
                    selectWorkspaceTab("agents");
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
                  userDataStoreRef={userDataStoreRef}
                  hostConfig={hostConfig}
                  open={isLazySettingsPanelOpen}
                  setOpen={setIsLazySettingsPanelOpen}
                  onImportData={(event) => {
                    setIsLazySettingsPanelOpen(false);
                    setImportedData(event);
                  }}
                  setOpenSidebarColorPopup={setOpenSidebarColorPopup}
                  onOpenManageSharedLinks={() => {
                    setIsLazySettingsPanelOpen(false);
                    handleOpenManageSharedLinks();
                  }}
                  showManageSharedLinks={
                    !!(licensePayload && cloudTokenPayload)
                  }
                  licensePayload={licensePayload}
                  allowCloudSubscription={
                    !hostConfig.managed ||
                    hostConfig?.externalAuthConfig?.type === "setapp"
                  }
                  licenseError={licenseError}
                  verifyLicenseKey={verifyLicenseKey}
                  onBuyOrUpgrade={() => {
                    setOpenBuy(true);
                  }}
                  onViewArchivedChats={() => {
                    setViewArchivedChats(true);
                    selectWorkspaceTab("chat");
                    handleImportDone({
                      withArchived: true,
                    });
                    handleNewChatRequested();
                  }}
                  onPluginShortcutClick={() => {
                    selectWorkspaceTab("plugins");
                  }}
                  onNavigateToKB={() => selectWorkspaceTab("files")}
                />
              ) : currentTab === "prompts" ? (
                <LazySettings
                  usePrompt={(prompt) => {
                    selectWorkspaceTab("chat");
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
        <DelayedTransition
          delay={2e3}
          enter="ease-out duration-300"
          enterFrom="opacity-0 translate-y-4"
          enterTo="opacity-100 translate-y-0"
          leave="ease-in duration-200"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-4 h-0"
        >
          <WellDoneCard>
            <div
              className="relative h-36 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/assets/onboarding/sky-background.webp')",
              }}
            >
              <WorkspaceLoadingLogo
                src="/assets/onboarding/starred-chat-icon.webp"
                alt={""}
              />
            </div>
            <Stack padding="4">
              <Stack space="0.5" textAlign="center">
                <WellDoneHeading>
                  <Trans id="-6l2KU" /* Well done! */ />
                </WellDoneHeading>
                <Paragraph scale="sm" tone="captionSlate">
                  <Trans
                    id="KwEfQq" /* You have sent your first chat message */
                  />
                </Paragraph>
              </Stack>
              <ContinueWorkspaceSetupGrid>
                <ThemedButton
                  data-element-id="first-message-continue-setup-button"
                  as="a"
                  text="sm"
                  href="/admin/get-started"
                >
                  <Trans id="_FK_Xm" /* Continue workspace setup */ />
                  <SmallArrowRight />
                </ThemedButton>
                <ThemedButton
                  data-element-id="first-message-stay-button"
                  onClick={() => setIsWellDoneCardVisible(false)}
                  text="sm"
                  className="border-slate-300 text-slate-900 dark:border-slate-300 dark:text-slate-900"
                  theme="outline"
                >
                  <Trans id="DxPu_A" /* Stay here to explore */ />
                </ThemedButton>
              </ContinueWorkspaceSetupGrid>
            </Stack>
          </WellDoneCard>
        </DelayedTransition>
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
        verifyLicenseKey={verifyLicenseKey}
        onActivated={() => {
          if (cloudTokenPayload?.user) {
            const uRL = new URL(window.location.href);
            uRL.searchParams.delete("paddle_transaction_id");
            window.history.replaceState({}, document.title, uRL);
          } else
            setTimeout(() => {
              setIsOpen(true);
            }, 300);
        }}
      />
      {serverHostConfig.requireLicenseKey ? (
        <CustomLicenseBuyDialog
          licensePayload={licensePayload}
          setOpenLicenseKey={setOpenLicenseKey}
          open={open}
          setOpen={setOpenBuy}
        />
      ) : (
        <BuyLicenseDialogView
          licensePayload={licensePayload}
          setOpenLicenseKey={setOpenLicenseKey}
          open={open}
          setOpen={setOpenBuy}
          showAlreadyHasLicense={true}
        />
      )}
      <AppDialog
        data-element-id="license-key-dialog"
        open={isAppDialogOpen}
        setOpen={setOpenLicenseKey}
        showCloseButton={false}
        customZ="z-[110]"
      >
        <Heading scale="xl" weight="semibold" tone="strong">
          <Trans id="x2eJEV" /* License key */ />
        </Heading>
        {isAppDialogOpen ? (
          <LinkedDeviceManagement
            licenseError={licenseError}
            verifyLicenseKey={verifyLicenseKey}
            licensePayload={licensePayload}
            onActivated={() => {
              setOpenLicenseKey(false);
              setIsLandingPageOpen(false);
            }}
            onBuyOrUpgrade={() => {
              setOpenLicenseKey(false);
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
          setOpenLicenseKey={setOpenLicenseKey}
          setOpenBuy={setOpenBuy}
        />
      ) : (
        <LicenseReminderDialog
          open={isLicenseReminderDialogOpen}
          setOpen={setIsLicenseReminderDialogOpen}
          setOpenLicenseKey={setOpenLicenseKey}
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
        onImportDone={handleImportDone}
      />
      <BackupSyncDialog
        allowCloudSubscription={
          !hostConfig.managed ||
          hostConfig?.externalAuthConfig?.type === "setapp"
        }
        open={isBackupSyncDialogOpen}
        setOpen={setOpenBackupSync}
        licensePayload={licensePayload}
        onNavigateToKB={() => {
          setOpenBackupSync(false);
          selectWorkspaceTab("files");
        }}
      />
      <CloudStorageLimitDialog
        data={data}
        setData={setCloudStorageExceedPopupData}
        onReviewStorage={() => {
          setOpenBackupSync(true);
        }}
      />
      {isChatFeatureEnabled("textToSpeech", hostConfig.chatFeatures) ? (
        <SpeechSettingsDialog
          open={isSpeechSettingsDialogOpen}
          setOpen={setIsSpeechSettingsDialogOpen}
        />
      ) : null}
      <ExampleChatsLoader onLoaded={handleImportDone} />
      <InitializeDefaultPlugins />
      <DecryptKeysDialog
        open={isDecryptKeysDialogOpen}
        setOpen={setOpen}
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
          signInSessionKey={signInSessionKey}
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
        extraWide={true}
        open={isChangelogOpen}
        setOpen={setIsChangelogOpen}
      >
        <Stack mb="4" textAlign="center">
          <ChangelogSection>
            <Trans id="CWe7wB" /* Changelog */ />
          </ChangelogSection>
          <GrayNote>
            <Trans
              id="5sQUqJ" /* New features, improvements, and bug fixes. */
            />
          </GrayNote>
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
        extraWide={true}
        open={isProfileSettingsOpen}
        setOpen={setIsProfileSettingsOpen}
        showCloseButton={false}
      >
        <ProfileSettings
          hostConfig={hostConfig}
          onDone={() => setIsProfileSettingsOpen(false)}
        />
      </AppDialog>
      <SidebarColorDialog
        open={isSidebarColorDialogOpen}
        setOpen={setOpenSidebarColorPopup}
      />
    </div>
  );
}
