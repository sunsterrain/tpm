import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { PageMetadata } from "../PageMetadata.jsx";
import { Navigation } from "../Navigation.jsx";
import {
  ChatSidebar,
  CustomBrandSectionContainerView,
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
  BackupSyncDialogView,
  SpeechSettingsDialogView,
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
import { MfaRequiredBannerView } from "../MfaRequiredBannerView.jsx";
import { ChatIDUserDataStoreRefView } from "../ChatIDUserDataStoreRefView.jsx";
import { ChatComposer } from "../ChatComposer.jsx";
import { DelayEnterView } from "../DelayEnterView.jsx";
import { LandingPage } from "../LandingPage.jsx";
import { PurchaseConfirmation } from "../PurchaseConfirmation.jsx";
import { CustomLicenseBuyDialogView } from "../CustomLicenseBuyDialogView.jsx";
import { CustomLicenseReminderDialogView } from "../CustomLicenseReminderDialogView.jsx";
import { LicenseReminderDialogView } from "../LicenseReminderDialogView.jsx";
import { MacAppDialogView } from "../MacAppDialogView.jsx";
import { ManageSharedLinks } from "../ManageSharedLinks.jsx";
import { ImportDataDialog } from "../ImportDataDialog.jsx";
import { CloudStorageLimitDialog } from "../CloudStorageLimitDialog.jsx";
import { OnLoadedView } from "../OnLoadedView.jsx";
import { InitializeDefaultPlugins } from "../InitializeDefaultPlugins.jsx";
import { DecryptKeysDialog } from "../DecryptKeysDialog.jsx";
import { AdminAuthDialog } from "../AdminAuthDialog.jsx";
import { UnsupportedBrowserDialogView } from "../UnsupportedBrowserDialogView.jsx";
import { ProfileSettings } from "../ProfileSettings.jsx";
import { SidebarColorDialogView } from "../SidebarColorDialogView.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { GrayNote } from "../../components/common/GrayNote.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
export function WorkspaceLayout({
  hostConfig,
  showNotification,
  m: value,
  currentTab,
  aF: aF2,
  c: value2,
  s6: callback,
  s3: callback2,
  chatID,
  ex: ex2,
  so: so2,
  tD: tD2,
  z: callback3,
  licensePayload,
  ss: ss2,
  sn: sn2,
  hasValidActiveProvider,
  az: az2,
  tU: tU2,
  chats,
  eH: eH2,
  aE: aE2,
  aU: aU2,
  chatsLoaded,
  a_: a_2,
  s8: value3,
  aN: aN2,
  aC: aC2,
  s9: value4,
  aj: aj2,
  av: av2,
  ai: ai2,
  s7: value5,
  ap: ap2,
  ak: ak2,
  globalLoading,
  ay: ay2,
  aP: aP2,
  eM: eM2,
  licenseVerified,
  setCurrentOpenProjectSettingsPopup,
  aA: aA2,
  s$: s$2,
  viewArchivedChats,
  setViewArchivedChats,
  cloudTokenPayload,
  aw: aw2,
  sv: sv2,
  e6: value6,
  a: value7,
  t: value8,
  shouldScrollToMessage,
  sw: sw2,
  al: al2,
  lastVerifiedToken,
  aM: aM2,
  aL: aL2,
  s5: value9,
  s4: value10,
  r: value11,
  setShowNotification,
  defaultEdittingIndex,
  user,
  eV: eV2,
  ae: ae2,
  i: callback4,
  createGenerator,
  getModelInfo,
  sJ: sJ2,
  n: ref,
  b: callback5,
  setGlobalLoading,
  aT: aT2,
  ag: ag2,
  aD: aD2,
  aa: aa2,
  aI: aI2,
  showFirstMsgTooltip,
  setShowFirstMsgTooltip,
  initialChatSystemMessage,
  sT: sT2,
  an: an2,
  setData,
  af: af2,
  setCharacter,
  G: G10,
  K: K10,
  setData2,
  tO: tO2,
  licenseError,
  am: am2,
  s1: callback6,
  e2: text,
  sO: sO2,
  sS: sS2,
  tA: tA2,
  tP: tP2,
  e1: callback7,
  sr: sr2,
  q: callback8,
  I: I10,
  B: B10,
  et: et2,
  es: es2,
  V: V10,
  Y: Y10,
  initialType,
  Q: Q10,
  data2,
  eh: eh2,
  data,
  eP: eP2,
  eE: eE2,
  eL: eL2,
  t4: value12,
  eO: eO2,
  eS: eS2,
  initialGithubUrl,
  e0: value13,
  setInitialGithubUrl,
  tl: tl2,
  eJ: eJ2,
  eZ: eZ2,
  eT: eT2,
  eU: eU2,
  tm: tm2,
  th: th2,
  t_: t_2,
}) {
  return (
    <div className="custom-theme">
      {hostConfig.hosted ? (
        <PageMetadata
          showNotification={showNotification}
          hostConfig={hostConfig}
          title={
            value
              ? `${value} - ${hostConfig?.name || "TypingMind.com"}`
              : undefined
          }
          key="hosted"
        />
      ) : (
        <PageMetadata
          showNotification={showNotification}
          title={
            value
              ? `${value} - ${hostConfig?.name || "TypingMind.com"}`
              : undefined
          }
          key="cloud"
        />
      )}
      <Navigation
        currentTab={currentTab}
        showNav={isChatFeatureEnabled("navBar", hostConfig.chatFeatures)}
        showWorkspaceBar={aF2}
        renderWorkspace={
          value2 && aF2
            ? ({ sidebarOpen, setSidebarOpen }) => (
                <WorkspaceBar
                  onNewChatRequested={callback}
                  expandedMode={sidebarOpen || !isWideViewport()}
                  onOpenSidebar={() => setSidebarOpen(true)}
                  currentTab={currentTab}
                  onClickChat={() => {
                    callback2("chat");
                    chatID &&
                      window.history.replaceState(
                        {},
                        undefined,
                        "#chat=" + chatID,
                      );
                  }}
                  setOpenCharacterList={() => callback2("agents")}
                  setOpenGlobalModelSettings={() => callback2("models")}
                  openPluginsSettings={() => callback2("plugins")}
                  onClickTeams={() => callback2("teams")}
                  onClickTestPage={() => callback2("test")}
                  onClickFiles={() => callback2("files")}
                  onClickMemories={() => callback2("memories")}
                  onClickSettings={() => callback2("settings")}
                  hostConfig={hostConfig}
                  setOpenBackupSync={ex2}
                  setOpenCloudLoginPopup={so2}
                  setOpenAccountPopup={tD2}
                  setOpenBuy={callback3}
                  licensePayload={licensePayload}
                  setOpenSupportPopup={ss2}
                  setOpenAPIKeysPopup={sn2}
                  hasAPIKey={hasValidActiveProvider}
                  showAgentsTab={
                    isChatFeatureEnabled(
                      "pickCharacters",
                      hostConfig.chatFeatures,
                    ) && !az2
                  }
                  setOpenPrompts={() => callback2("prompts")}
                  onExpand={() => setSidebarOpen(true)}
                />
              )
            : null
        }
        renderNav={
          currentTab === "chat"
            ? ({ setSidebarOpen }) => (
                <ChatSidebar
                  setOpenSecurityPopup={tU2}
                  chatID={chatID}
                  chats={chats}
                  syncFailureReasonByChatID={eH2}
                  searchChats={aE2}
                  moveChatsToFolder={aU2}
                  chatsLoaded={chatsLoaded}
                  onArchiveChat={a_2}
                  onArchiveMultipleChats={value3}
                  onUnarchiveChat={aN2}
                  onUnarchiveMultipleChats={aC2}
                  onDeleteChats={value4}
                  onEditChatTitle={aj2}
                  onUpdateChatTags={av2}
                  onDuplicateChat={ai2}
                  onNewChatRequested={callback}
                  onCreateNewChatInFolder={value5}
                  onChatSelected={ap2}
                  setSidebarOpen={setSidebarOpen}
                  setOpenBuy={callback3}
                  hostConfig={hostConfig}
                  onToggleFavorite={ak2}
                  globalLoading={globalLoading}
                  onProfileClick={ay2}
                  onExportChats={aP2}
                  setOpenDecrypt={eM2}
                  setOpenAPIKeysPopup={sn2}
                  licenseVerified={licenseVerified}
                  licensePlan={licensePayload?.payload?.plan}
                  setOpenCloudLoginPopup={so2}
                  onProjectSettingsClick={setCurrentOpenProjectSettingsPopup}
                  onOpenShareChatPopup={aA2}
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
                  onReviewUnsyncedChats={aw2}
                  getAgentByID={sv2}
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
              <MfaRequiredBannerView
                fullWidth={true}
                requirement={hostConfig.mfaRequirement}
                orgID={hostConfig.orgID}
                workspaceName={hostConfig.name}
                onOpenSecurity={() => tD2("security")}
              />
            ) : null}
            {value6 ? (
              <div className="sticky top-0 z-50 p-2 w-full bg-red-500 text-white font-semibold text-center text-sm">
                <Trans id="PXyZ44" />
              </div>
            ) : null}
            {value2 ? (
              currentTab === "chat" ? (
                <ChatIDUserDataStoreRefView
                  userDataStoreRef={value7}
                  chatID={chatID}
                  systemCharacters={value8?.systemCharacters}
                  shouldScrollToMessage={shouldScrollToMessage}
                  key={`${chatID}-${sw2?.id || ""}`}
                >
                  {({ preloadChatData, preloadUserData, searchTarget }) => (
                    <ChatComposer
                      getChatData={al2}
                      authenticated={
                        (value8?.orgActive ||
                          value8?.freeMessagesRemaining > 0) &&
                        (value8?.licenseToken ||
                          (lastVerifiedToken && licenseVerified))
                      }
                      onUnauthorized={
                        hostConfig?.managed && !hostConfig?.allowGuests
                          ? aM2
                          : null
                      }
                      setOpenBuy={callback3}
                      chatID={chatID}
                      onMessagesCountChanged={aL2}
                      onTemporaryChatStarted={value9}
                      onNewChatPersisted={value10}
                      onNewChatRequested={callback}
                      onCreateNewChatInFolder={value5}
                      customBrandSection={
                        hostConfig.hosted
                          ? (value14) => (
                              <CustomBrandSectionContainerView
                                hostConfig={hostConfig}
                                align={value14}
                              />
                            )
                          : null
                      }
                      useClientSideModel={!value11}
                      onNotification={setShowNotification}
                      preloadChatData={preloadChatData}
                      preloadUserData={preloadUserData}
                      defaultEdittingIndex={defaultEdittingIndex}
                      overrideBotAvatarURL={
                        hostConfig ? hostConfig.botAvatarURL : undefined
                      }
                      sidebarOpen={sidebarOpen}
                      sidebarWidth={sidebarWidth}
                      onChatSelected={(event, value14) => {
                        ap2(event, value14);
                      }}
                      allowChangeModel={!value8?.useDefaultModelSettings}
                      orgDefaultModel={value8?.defaultModel}
                      welcomeMessage={hostConfig?.welcomeMessage}
                      showWelcomeMessage={
                        !(
                          isChatFeatureEnabled(
                            "hideWelcomeMessageForLoggedInUsers",
                            hostConfig?.chatFeatures,
                          ) &&
                          (value8?.requireLicenseKey
                            ? !!lastVerifiedToken
                            : (value8?.orgActive ||
                                value8?.freeMessagesRemaining > 0) &&
                              value8?.licenseToken &&
                              user?.externalUserID !== "anonymous")
                        ) && true
                      }
                      chatFeatures={hostConfig?.chatFeatures}
                      orgPrompts={value8?.systemPrompts}
                      chatController={(({
                        chatID: chatID2,
                        preloadChatData: preloadChatData2,
                      }) => {
                        eV2.current = eV2.current || {};
                        let value14 = eV2.current[chatID2];
                        if (!value14) {
                          (value14 = new ChatController({
                            chatID: chatID2,
                            saveChatData: ae2,
                            getLatestChatWithLock: (value15) =>
                              callback4(chatID2).getChatDataWithLock(
                                chatID2,
                                value15,
                              ),
                            createGenerator,
                            getModelInfo,
                            updateMemory: sJ2,
                            attachmentRegistry:
                              preloadChatData2?.attachmentRegistry,
                          })).on("destroyed", () => {
                            delete eV2.current[chatID2];
                            ref.current.deleteChatsByIDs([chatID2]);
                          });
                          value14.on("titleUpdated", (value15) => {
                            chatID2 === chatID && callback5(value15);
                          });
                          value14.on("loadingStateUpdated", (value15) => {
                            setGlobalLoading((previousGlobalLoading) => {
                              if (value15)
                                return {
                                  ...previousGlobalLoading,
                                  [chatID2]: true,
                                };
                              {
                                let result = {
                                  ...previousGlobalLoading,
                                };
                                delete result[chatID2];
                                return result;
                              }
                            });
                          });
                          preloadChatData2?.savedControllerState &&
                            value14.restore(
                              preloadChatData2.savedControllerState,
                            );
                          eV2.current[chatID2] = value14;
                        }
                        return value14;
                      })({
                        chatID,
                        preloadChatData,
                      })}
                      footerMessage={hostConfig.footerMessage}
                      onSpeechSettingClick={aT2}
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
                      orgModelSettings={value8?.modelSettings}
                      systemCharacters={value8?.systemCharacters}
                      systemModels={value8?.systemModels}
                      searchTarget={searchTarget}
                      onUserProfileClick={
                        isChatFeatureEnabled(
                          "yourProfile",
                          hostConfig.chatFeatures,
                        )
                          ? ag2
                          : undefined
                      }
                      defaultSelectedCharacter={sw2 || az2}
                      allowResetCharacter={!az2}
                      orgForcedCharacter={az2}
                      requireSelectCharacterBeforeChat={
                        hostConfig.requireSelectCharacterBeforeChat
                      }
                      onGlobalModelSettingsClick={() => callback2("models")}
                      onOpenPluginsSetings={aD2}
                      onForkChat={aa2}
                      onOpenManageSharedLinks={
                        licensePayload && cloudTokenPayload ? aI2 : undefined
                      }
                      shouldScrollToMessage={shouldScrollToMessage}
                      setOpenCharacterList={() => callback2("agents")}
                      onOpenShareChatPopup={aA2}
                      onExportChat={(event) => aP2([event])}
                      allowToShowCostEstimation={
                        isChatFeatureEnabled(
                          "showCostEstimation",
                          hostConfig.chatFeatures,
                        ) || hostConfig.externalAuthConfig?.type === "setapp"
                      }
                      showFirstMsgTooltip={showFirstMsgTooltip}
                      setShowFirstMsgTooltip={setShowFirstMsgTooltip}
                      initialChatSystemMessage={initialChatSystemMessage}
                      setKBWelcomePopup={sT2}
                      onRequestCloudLogin={() => so2(true)}
                      onRestoreToNewChat={an2}
                      onOpenProjectSettings={setCurrentOpenProjectSettingsPopup}
                      onEditChatTitle={aj2}
                      onDeleteChat={value4}
                      setCloudStorageExceedPopupData={setData}
                      key={chatID}
                    />
                  )}
                </ChatIDUserDataStoreRefView>
              ) : currentTab === "agents" ? (
                <LazyAgents
                  onCharacterSelected={(event) => {
                    af2(event);
                    sidebarOpen && !isWideViewport() && setSidebarOpen(false);
                  }}
                  systemCharacters={value8?.systemCharacters}
                  onShare={(event) => {
                    setCharacter(event);
                  }}
                />
              ) : currentTab === "models" ? (
                <LazyModels />
              ) : currentTab === "plugins" ? (
                <LazyPlugins
                  onOpenManageSharedLinks={
                    licensePayload && cloudTokenPayload ? aI2 : undefined
                  }
                  onLoginCloudSync={() => {
                    so2(true);
                  }}
                />
              ) : currentTab === "files" ? (
                <LazyFiles
                  goToAgentPage={() => {
                    callback2("agents");
                  }}
                  onLoginCloudSync={() => {
                    so2(true);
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
                  userDataStoreRef={value7}
                  hostConfig={hostConfig}
                  open={G10}
                  setOpen={K10}
                  onImportData={(event) => {
                    K10(false);
                    setData2(event);
                  }}
                  setOpenSidebarColorPopup={tO2}
                  onOpenManageSharedLinks={() => {
                    K10(false);
                    aI2();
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
                  verifyLicenseKey={am2}
                  onBuyOrUpgrade={() => {
                    callback3(true);
                  }}
                  onViewArchivedChats={() => {
                    setViewArchivedChats(true);
                    callback2("chat");
                    callback6({
                      withArchived: true,
                    });
                    callback();
                  }}
                  onPluginShortcutClick={() => {
                    callback2("plugins");
                  }}
                  onNavigateToKB={() => callback2("files")}
                />
              ) : currentTab === "prompts" ? (
                <LazySettings
                  usePrompt={(value14) => {
                    callback2("chat");
                    text.replace(
                      {
                        pathname: "/",
                        query: {
                          message: value14?.prompt,
                        },
                      },
                      undefined,
                      {
                        shallow: true,
                      },
                    );
                    sidebarOpen && !isWideViewport() && setSidebarOpen(false);
                  }}
                  orgPrompts={value8?.systemPrompts}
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
      {sO2 ? (
        <DelayEnterView
          delay={2e3}
          enter="ease-out duration-300"
          enterFrom="opacity-0 translate-y-4"
          enterTo="opacity-100 translate-y-0"
          leave="ease-in duration-200"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-4 h-0"
        >
          <div className="antialiased fixed bottom-8 end-8 z-[200] ms-8 w-80 max-w-[calc(100vw-4rem)] overflow-hidden rounded-3xl bg-white shadow-2xl">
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
                  className="text-slate-900"
                >
                  <Trans id="-6l2KU" />
                </Heading>
                <Paragraph scale="sm" className="text-slate-600">
                  <Trans id="KwEfQq" />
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
                  className="!text-sm"
                  href="/admin/get-started"
                >
                  <Trans id="_FK_Xm" />
                  <ArrowRightIcon className="h-4 w-4 shrink-0" />
                </ThemedButton>
                <ThemedButton
                  data-element-id="first-message-stay-button"
                  onClick={() => sS2(false)}
                  className="!text-sm border-slate-300 text-slate-900 dark:border-slate-300 dark:text-slate-900"
                  theme="outline"
                >
                  <Trans id="DxPu_A" />
                </ThemedButton>
              </ResponsiveGrid>
            </Stack>
          </div>
        </DelayEnterView>
      ) : null}
      <LandingPage
        withBanner={true}
        open={tA2}
        setOpen={tP2}
        onTryNow={() => {
          tP2(false);
        }}
        setOpenBuy={callback3}
        onClosed={() => callback7(true)}
      />
      <PurchaseConfirmation
        licenseVerified={licenseVerified}
        verifyLicenseKey={am2}
        onActivated={() => {
          if (cloudTokenPayload?.user) {
            let uRL = new URL(window.location.href);
            uRL.searchParams.delete("paddle_transaction_id");
            window.history.replaceState({}, document.title, uRL);
          } else
            setTimeout(() => {
              sr2(true);
            }, 300);
        }}
      />
      {value8.requireLicenseKey ? (
        <CustomLicenseBuyDialogView
          licensePayload={licensePayload}
          setOpenLicenseKey={callback8}
          open={I10}
          setOpen={callback3}
        />
      ) : (
        <BuyLicenseDialogView
          licensePayload={licensePayload}
          setOpenLicenseKey={callback8}
          open={I10}
          setOpen={callback3}
          showAlreadyHasLicense={true}
        />
      )}
      <AppDialog
        data-element-id="license-key-dialog"
        open={B10}
        setOpen={callback8}
        showCloseButton={false}
        customZ="z-[110]"
      >
        <Heading scale="xl" weight="semibold" tone="strong">
          <Trans id="x2eJEV" />
        </Heading>
        {B10 ? (
          <LinkedDeviceManagement
            licenseError={licenseError}
            verifyLicenseKey={am2}
            licensePayload={licensePayload}
            onActivated={() => {
              callback8(false);
              tP2(false);
            }}
            onBuyOrUpgrade={() => {
              callback8(false);
              setTimeout(() => {
                callback3(true);
              }, 500);
            }}
          />
        ) : null}
      </AppDialog>
      {value8.requireLicenseKey ? (
        <CustomLicenseReminderDialogView
          open={et2}
          setOpen={es2}
          setOpenLicenseKey={callback8}
          setOpenBuy={callback3}
        />
      ) : (
        <LicenseReminderDialogView
          open={et2}
          setOpen={es2}
          setOpenLicenseKey={callback8}
          setOpenBuy={callback3}
        />
      )}
      {value2 ? <MacAppDialogView /> : null}
      {licensePayload && cloudTokenPayload ? (
        <ManageSharedLinks
          open={V10}
          setOpen={Y10}
          initialType={initialType}
          key={initialType ? `${initialType}-${Q10}` : "default"}
        />
      ) : null}
      <ImportDataDialog
        open={!!data2}
        setOpen={() => {
          setData2(null);
        }}
        data={data2}
        onImportDone={callback6}
      />
      <BackupSyncDialogView
        allowCloudSubscription={
          !hostConfig.managed ||
          hostConfig?.externalAuthConfig?.type === "setapp"
        }
        open={eh2}
        setOpen={ex2}
        licensePayload={licensePayload}
        onNavigateToKB={() => {
          ex2(false);
          callback2("files");
        }}
      />
      <CloudStorageLimitDialog
        data={data}
        setData={setData}
        onReviewStorage={() => {
          ex2(true);
        }}
      />
      {isChatFeatureEnabled("textToSpeech", hostConfig.chatFeatures) ? (
        <SpeechSettingsDialogView open={eP2} setOpen={eE2} />
      ) : null}
      <OnLoadedView onLoaded={callback6} />
      <InitializeDefaultPlugins />
      <DecryptKeysDialog
        open={eL2}
        setOpen={eM2}
        setDecryptPassword={value12}
      />
      {hostConfig.managed ? (
        <AdminAuthDialog
          open={eO2}
          setOpen={eS2}
          hostConfig={hostConfig}
          orgActive={hostConfig.orgActive}
        />
      ) : null}
      {initialGithubUrl ? (
        <SkillArchiveUploader
          open={value13 && !tA2}
          setOpen={(value14) => {
            if (!value14) {
              setPendingInstallSkillUrl(null);
              setInitialGithubUrl(null);
            }
          }}
          initialGithubUrl={initialGithubUrl}
          signInSessionKey={tl2}
          onSignIn={() => {
            setPendingInstallSkillUrl(parseGithubSkillUrl(initialGithubUrl));
            so2(true);
          }}
        />
      ) : null}
      <PluginImportDialog
        open={eJ2}
        setOpen={eZ2}
        orgPlugins={value8?.plugins}
      />
      <UnsupportedBrowserDialogView />
      <AppDialog
        data-element-id="changelog-dialog"
        wide2={true}
        open={eT2}
        setOpen={eU2}
      >
        <Stack mb="4" textAlign="center">
          <Stack
            className="text-2xl"
            weight="semibold"
            mb="2"
            textAlign="center"
          >
            <Trans id="CWe7wB" />
          </Stack>
          <GrayNote>
            <Trans id="5sQUqJ" />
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
            <Trans id="wc9o2P" />
          </TextLink>
        </Stack>
        {eT2 ? (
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
        open={tm2}
        setOpen={th2}
        showCloseButton={false}
      >
        <ProfileSettings hostConfig={hostConfig} onDone={() => th2(false)} />
      </AppDialog>
      <SidebarColorDialogView open={t_2} setOpen={tO2} />
    </div>
  );
}
