import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { PageMetadata } from "../PageMetadata.jsx";
import { Navigation } from "../Navigation.jsx";
import {
  ChatSidebar,
  CustomBrandSectionContainer,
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
  BuyLicenseDialogView,
  BackupSyncDialog,
  SpeechSettingsDialog,
  setPendingInstallSkillUrl,
  parseGithubSkillUrl,
} from "../../ChatPage.jsx";
import { PluginImportDialog } from "../../plugins/PluginImportDialog.jsx";
import { SkillArchiveUploader } from "../../agents/SkillArchiveUploader.jsx";
import { LinkedDeviceManagement } from "../../account/LinkedDeviceManagement.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { isChatFeatureEnabled, isWideViewport } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { WorkspaceBar } from "../WorkspaceBar.jsx";
import { MfaRequiredBanner } from "../MfaRequiredBanner.jsx";
import { SharedChatMessages } from "../SharedChatMessages.jsx";
import { ChatComposer } from "../ChatComposer.jsx";
import { DelayedTransition } from "../DelayedTransition.jsx";
import { LandingPage } from "../LandingPage.jsx";
import { PurchaseConfirmation } from "../PurchaseConfirmation.jsx";
import { CustomLicenseBuyDialog } from "../CustomLicenseBuyDialog.jsx";
import { CustomLicenseReminderDialog } from "../CustomLicenseReminderDialog.jsx";
import { LicenseReminderDialog } from "../LicenseReminderDialog.jsx";
import { MacAppDialog } from "../MacAppDialog.jsx";
import { ManageSharedLinks } from "../ManageSharedLinks.jsx";
import { ImportDataDialog } from "../ImportDataDialog.jsx";
import { CloudStorageLimitDialog } from "../CloudStorageLimitDialog.jsx";
import { ExampleChatsLoader } from "../ExampleChatsLoader.jsx";
import { InitializeDefaultPlugins } from "../InitializeDefaultPlugins.jsx";
import { DecryptKeysDialog } from "../DecryptKeysDialog.jsx";
import { AdminAuthDialog } from "../AdminAuthDialog.jsx";
import { UnsupportedBrowserDialog } from "../UnsupportedBrowserDialog.jsx";
import { ProfileSettings } from "../ProfileSettings.jsx";
import { SidebarColorDialog } from "../SidebarColorDialog.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { GrayNote } from "../../components/common/GrayNote.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { Box } from "../../components/ui/Box.jsx";
export function WorkspaceLayout({
  hostConfig,
  showNotification,
  pageTitle,
  currentTab,
  isChatFeatureEnabledResult: showWorkspaceBar,
  chatWorkspaceViewFlag,
  handleNewChatRequested,
  callback2: selectWorkspaceTab,
  chatID,
  setOpenBackupSync,
  setOpenCloudLoginPopup,
  setOpenAccountPopup,
  setOpenBuy,
  licensePayload,
  setOpenSupportPopup,
  setOpenAPIKeysPopup,
  hasValidActiveProvider,
  handleExportChatsResult: orgForcedCharacter,
  chatWorkspaceViewValue,
  chats,
  chatWorkspaceViewValue2,
  handleExportChatsResult2: handleExportChatsResult,
  handleExportChatsResult3: handleExportChatsResult2,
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
  setFlag: setOpen,
  licenseVerified,
  setCurrentOpenProjectSettingsPopup,
  handleOpenShareChatPopup,
  isMissing: s$2,
  viewArchivedChats,
  setViewArchivedChats,
  cloudTokenPayload,
  handleReviewUnsyncedChats,
  findCharacterByID,
  chatWorkspaceViewFlag2,
  userDataStoreRef,
  serverHostConfig,
  shouldScrollToMessage,
  chatWorkspaceViewState,
  getChatData,
  lastVerifiedToken,
  handleExportChatsResult4: handleExportChatsResult3,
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
  setData,
  partValue3: partValue2,
  setCharacter,
  isLazySettingsPanelOpen,
  setFlag2: setFlag,
  setData2,
  setFlag3: setOpen2,
  licenseError,
  verifyLicenseKey,
  recordResultCallback: handleImportDone,
  chatWorkspaceViewList,
  chatWorkspaceViewFlag3,
  setFlag4: setFlag2,
  chatWorkspaceViewFlag4: isLandingPageOpen,
  setFlag5: setOpen3,
  setFlag6: setFlag3,
  setIsOpen,
  setOpenLicenseKey,
  chatWorkspaceViewFlag5: open,
  chatWorkspaceViewFlag6: isAppDialogOpen,
  chatWorkspaceViewFlag7: open2,
  setFlag7: setOpen4,
  isManageSharedLinksOpen,
  setFlag8: setOpen5,
  initialType,
  count,
  chatWorkspaceViewData,
  isBackupSyncDialogOpen,
  data,
  isSpeechSettingsDialogOpen,
  setFlag9: setOpen6,
  isDecryptKeysDialogOpen,
  setDecryptPassword,
  chatWorkspaceViewFlag8: isAdminAuthDialogOpen,
  setFlag10: setOpen7,
  initialGithubUrl,
  chatWorkspaceViewFlag9: chatWorkspaceViewFlag4,
  setInitialGithubUrl,
  chatWorkspaceViewText: signInSessionKey,
  isPluginImportDialogOpen,
  setFlag11: setOpen8,
  chatWorkspaceViewFlag10: isAppDialogOpen2,
  setFlag12: setOpen9,
  chatWorkspaceViewFlag11: isAppDialogOpen3,
  setFlag13: setOpen10,
  chatWorkspaceViewFlag12: t_2,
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
          chatWorkspaceViewFlag && showWorkspaceBar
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
                  setOpenSecurityPopup={chatWorkspaceViewValue}
                  chatID={chatID}
                  chats={chats}
                  syncFailureReasonByChatID={chatWorkspaceViewValue2}
                  searchChats={handleExportChatsResult}
                  moveChatsToFolder={handleExportChatsResult2}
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
                  showBuyButton={s$2}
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
            className={(function (...args) {
              return args.filter(Boolean).join(" ");
            })(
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
            {chatWorkspaceViewFlag2 ? (
              <Box
                fullWidth
                position="sticky"
                padding="2"
                textSize="sm"
                textAlign="center"
                weight="semibold"
                tone="white"
                fill="dot"
                layer="50"
                insetTo="top"
              >
                <Trans
                  id="PXyZ44" /* Action Required: This server license has expired. Please contact your server administrator... */
                />
              </Box>
            ) : null}
            {chatWorkspaceViewFlag ? (
              currentTab === "chat" ? (
                <SharedChatMessages
                  userDataStoreRef={userDataStoreRef}
                  chatID={chatID}
                  systemCharacters={serverHostConfig?.systemCharacters}
                  shouldScrollToMessage={shouldScrollToMessage}
                  key={`${chatID}-${chatWorkspaceViewState?.id || ""}`}
                >
                  {({ preloadChatData, preloadUserData, searchTarget }) => (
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
                          ? handleExportChatsResult3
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
                                serverHostConfig?.freeMessagesRemaining > 0) &&
                              serverHostConfig?.licenseToken &&
                              user?.externalUserID !== "anonymous")
                        ) && true
                      }
                      chatFeatures={hostConfig?.chatFeatures}
                      orgPrompts={serverHostConfig?.systemPrompts}
                      chatController={(({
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
                          chatWorkspaceViewRef.current[chatID2] =
                            chatController;
                        }
                        return chatController;
                      })({
                        chatID,
                        preloadChatData,
                      })}
                      footerMessage={hostConfig.footerMessage}
                      onSpeechSettingClick={handleSpeechSettingClick}
                      allowCustomModel={isChatFeatureEnabled(
                        "customModels",
                        hostConfig.chatFeatures,
                      )}
                      showBuyButton={s$2}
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
                        chatWorkspaceViewState || orgForcedCharacter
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
                      setOpenCharacterList={() => selectWorkspaceTab("agents")}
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
                      onOpenProjectSettings={setCurrentOpenProjectSettingsPopup}
                      onEditChatTitle={handleEditChatTitle}
                      onDeleteChat={handleDeleteChats}
                      setCloudStorageExceedPopupData={setData}
                      key={chatID}
                    />
                  )}
                </SharedChatMessages>
              ) : currentTab === "agents" ? (
                <LazyAgents
                  onCharacterSelected={(event) => {
                    partValue2(event);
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
                  setOpen={setFlag}
                  onImportData={(event) => {
                    setFlag(false);
                    setData2(event);
                  }}
                  setOpenSidebarColorPopup={setOpen2}
                  onOpenManageSharedLinks={() => {
                    setFlag(false);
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
      {chatWorkspaceViewFlag3 ? (
        <DelayedTransition
          delay={2e3}
          enter="ease-out duration-300"
          enterFrom="opacity-0 translate-y-4"
          enterTo="opacity-100 translate-y-0"
          leave="ease-in duration-200"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-4 h-0"
        >
          <Box
            position="fixed"
            rounded="3xl"
            overflow="hidden"
            antialiased
            fill="white"
            shadow="2xl"
            ms="8"
            className="bottom-8 end-8 z-[200] w-80 max-w-[calc(100vw-4rem)]"
          >
            <div
              className="relative h-36 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/assets/onboarding/sky-background.webp')",
              }}
            >
              <img
                src="/assets/onboarding/starred-chat-icon.webp"
                alt={""}
                className="absolute inset-0 m-auto aspect-square h-28 w-auto object-contain"
              />
            </div>
            <Stack padding="4">
              <Stack space="0.5" textAlign="center">
                <Heading
                  level={4}
                  scale="lg"
                  weight="semibold"
                  tone="slateStrong"
                >
                  <Trans id="-6l2KU" /* Well done! */ />
                </Heading>
                <Paragraph scale="sm" tone="captionSlate">
                  <Trans
                    id="KwEfQq" /* You have sent your first chat message */
                  />
                </Paragraph>
              </Stack>
              <ResponsiveGrid
                columns={1}
                gap={2}
                mt="5"
                align="center"
                justify="center"
              >
                <ThemedButton
                  data-element-id="first-message-continue-setup-button"
                  as="a"
                  text="sm"
                  href="/admin/get-started"
                >
                  <Trans id="_FK_Xm" /* Continue workspace setup */ />
                  <ArrowRightIcon className="h-4 w-4 shrink-0" />
                </ThemedButton>
                <ThemedButton
                  data-element-id="first-message-stay-button"
                  onClick={() => setFlag2(false)}
                  text="sm"
                  className="border-slate-300 text-slate-900 dark:border-slate-300 dark:text-slate-900"
                  theme="outline"
                >
                  <Trans id="DxPu_A" /* Stay here to explore */ />
                </ThemedButton>
              </ResponsiveGrid>
            </Stack>
          </Box>
        </DelayedTransition>
      ) : null}
      <LandingPage
        withBanner={true}
        open={isLandingPageOpen}
        setOpen={setOpen3}
        onTryNow={() => {
          setOpen3(false);
        }}
        setOpenBuy={setOpenBuy}
        onClosed={() => setFlag3(true)}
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
              setOpen3(false);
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
          open={open2}
          setOpen={setOpen4}
          setOpenLicenseKey={setOpenLicenseKey}
          setOpenBuy={setOpenBuy}
        />
      ) : (
        <LicenseReminderDialog
          open={open2}
          setOpen={setOpen4}
          setOpenLicenseKey={setOpenLicenseKey}
          setOpenBuy={setOpenBuy}
        />
      )}
      {chatWorkspaceViewFlag ? <MacAppDialog /> : null}
      {licensePayload && cloudTokenPayload ? (
        <ManageSharedLinks
          open={isManageSharedLinksOpen}
          setOpen={setOpen5}
          initialType={initialType}
          key={initialType ? `${initialType}-${count}` : "default"}
        />
      ) : null}
      <ImportDataDialog
        open={!!chatWorkspaceViewData}
        setOpen={() => {
          setData2(null);
        }}
        data={chatWorkspaceViewData}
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
        setData={setData}
        onReviewStorage={() => {
          setOpenBackupSync(true);
        }}
      />
      {isChatFeatureEnabled("textToSpeech", hostConfig.chatFeatures) ? (
        <SpeechSettingsDialog
          open={isSpeechSettingsDialogOpen}
          setOpen={setOpen6}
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
          setOpen={setOpen7}
          hostConfig={hostConfig}
          orgActive={hostConfig.orgActive}
        />
      ) : null}
      {initialGithubUrl ? (
        <SkillArchiveUploader
          open={chatWorkspaceViewFlag4 && !isLandingPageOpen}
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
        setOpen={setOpen8}
        orgPlugins={serverHostConfig?.plugins}
      />
      <UnsupportedBrowserDialog />
      <AppDialog
        data-element-id="changelog-dialog"
        wide2={true}
        open={isAppDialogOpen2}
        setOpen={setOpen9}
      >
        <Stack mb="4" textAlign="center">
          <Stack textSize="2xl" weight="semibold" mb="2" textAlign="center">
            <Trans id="CWe7wB" /* Changelog */ />
          </Stack>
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
        {isAppDialogOpen2 ? (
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
        wide2={true}
        open={isAppDialogOpen3}
        setOpen={setOpen10}
        showCloseButton={false}
      >
        <ProfileSettings
          hostConfig={hostConfig}
          onDone={() => setOpen10(false)}
        />
      </AppDialog>
      <SidebarColorDialog open={t_2} setOpen={setOpen2} />
    </div>
  );
}
