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
export function renderWorkspaceLayout({
  hostConfig,
  showNotification,
  m,
  currentTab,
  aF,
  c,
  s6,
  s3,
  chatID,
  ex,
  so,
  tD,
  z,
  licensePayload,
  ss,
  sn,
  hasValidActiveProvider,
  az,
  tU,
  chats,
  eH,
  aE,
  aU,
  chatsLoaded,
  a_,
  s8,
  aN,
  aC,
  s9,
  aj,
  av,
  ai,
  s7,
  ap,
  ak,
  globalLoading,
  ay,
  aP,
  eM,
  licenseVerified,
  setCurrentOpenProjectSettingsPopup,
  aA,
  s$,
  viewArchivedChats,
  setViewArchivedChats,
  cloudTokenPayload,
  aw,
  sv,
  e6,
  a,
  t,
  shouldScrollToMessage,
  sw,
  al,
  lastVerifiedToken,
  aM,
  aL,
  s5,
  s4,
  r,
  setShowNotification,
  defaultEdittingIndex,
  user,
  eV,
  ae,
  i,
  createGenerator,
  getModelInfo,
  sJ,
  n,
  b,
  setGlobalLoading,
  aT,
  ag,
  aD,
  aa,
  aI,
  showFirstMsgTooltip,
  setShowFirstMsgTooltip,
  initialChatSystemMessage,
  sT,
  an,
  setData,
  af,
  setCharacter,
  G,
  K,
  setData2,
  tO,
  licenseError,
  am,
  s1,
  e2,
  sO,
  sS,
  tA,
  tP,
  e1,
  sr,
  q,
  I,
  B,
  et,
  es,
  V,
  Y,
  initialType,
  Q,
  data2,
  eh,
  data,
  eP,
  eE,
  eL,
  t4,
  eO,
  eS,
  initialGithubUrl,
  e0,
  setInitialGithubUrl,
  tl,
  eJ,
  eZ,
  eT,
  eU,
  tm,
  th,
  t_,
}) {
  return (
    <div className="custom-theme">
      {hostConfig.hosted ? (
        <PageMetadata
          showNotification={showNotification}
          hostConfig={hostConfig}
          title={m ? `${m} - ${hostConfig?.name || "TypingMind.com"}` : void 0}
          key="hosted"
        />
      ) : (
        <PageMetadata
          showNotification={showNotification}
          title={m ? `${m} - ${hostConfig?.name || "TypingMind.com"}` : void 0}
          key="cloud"
        />
      )}
      <Navigation
        currentTab={currentTab}
        showNav={isChatFeatureEnabled("navBar", hostConfig.chatFeatures)}
        showWorkspaceBar={aF}
        renderWorkspace={
          c && aF
            ? ({ sidebarOpen, setSidebarOpen }) => (
                <WorkspaceBar
                  onNewChatRequested={s6}
                  expandedMode={sidebarOpen || !isWideViewport()}
                  onOpenSidebar={() => setSidebarOpen(true)}
                  currentTab={currentTab}
                  onClickChat={() => {
                    s3("chat");
                    chatID &&
                      window.history.replaceState(
                        {},
                        void 0,
                        "#chat=" + chatID,
                      );
                  }}
                  setOpenCharacterList={() => s3("agents")}
                  setOpenGlobalModelSettings={() => s3("models")}
                  openPluginsSettings={() => s3("plugins")}
                  onClickTeams={() => s3("teams")}
                  onClickTestPage={() => s3("test")}
                  onClickFiles={() => s3("files")}
                  onClickMemories={() => s3("memories")}
                  onClickSettings={() => s3("settings")}
                  hostConfig={hostConfig}
                  setOpenBackupSync={ex}
                  setOpenCloudLoginPopup={so}
                  setOpenAccountPopup={tD}
                  setOpenBuy={z}
                  licensePayload={licensePayload}
                  setOpenSupportPopup={ss}
                  setOpenAPIKeysPopup={sn}
                  hasAPIKey={hasValidActiveProvider}
                  showAgentsTab={
                    isChatFeatureEnabled(
                      "pickCharacters",
                      hostConfig.chatFeatures,
                    ) && !az
                  }
                  setOpenPrompts={() => s3("prompts")}
                  onExpand={() => setSidebarOpen(true)}
                />
              )
            : null
        }
        renderNav={
          "chat" === currentTab
            ? ({ setSidebarOpen }) => (
                <ChatSidebar
                  setOpenSecurityPopup={tU}
                  chatID={chatID}
                  chats={chats}
                  syncFailureReasonByChatID={eH}
                  searchChats={aE}
                  moveChatsToFolder={aU}
                  chatsLoaded={chatsLoaded}
                  onArchiveChat={a_}
                  onArchiveMultipleChats={s8}
                  onUnarchiveChat={aN}
                  onUnarchiveMultipleChats={aC}
                  onDeleteChats={s9}
                  onEditChatTitle={aj}
                  onUpdateChatTags={av}
                  onDuplicateChat={ai}
                  onNewChatRequested={s6}
                  onCreateNewChatInFolder={s7}
                  onChatSelected={ap}
                  setSidebarOpen={setSidebarOpen}
                  setOpenBuy={z}
                  hostConfig={hostConfig}
                  onToggleFavorite={ak}
                  globalLoading={globalLoading}
                  onProfileClick={ay}
                  onExportChats={aP}
                  setOpenDecrypt={eM}
                  setOpenAPIKeysPopup={sn}
                  licenseVerified={licenseVerified}
                  licensePlan={licensePayload?.payload?.plan}
                  setOpenCloudLoginPopup={so}
                  onProjectSettingsClick={setCurrentOpenProjectSettingsPopup}
                  onOpenShareChatPopup={aA}
                  showBuyButton={s$}
                  showLicenseUpgradeButton={
                    hostConfig.hosted
                      ? hostConfig.requireLicenseKey
                      : true === licenseVerified &&
                        licensePayload?.payload?.plan !== "premium"
                  }
                  viewArchivedChats={viewArchivedChats}
                  setViewArchivedChats={setViewArchivedChats}
                  cloudTokenPayload={cloudTokenPayload}
                  onReviewUnsyncedChats={aw}
                  getAgentByID={sv}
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
            className={(function (...e) {
              return e.filter(Boolean).join(" ");
            })(
              "relative flex flex-col overflow-y-auto",
              "chat" === currentTab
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
                onOpenSecurity={() => tD("security")}
              />
            ) : null}
            {e6 ? (
              <div className="sticky top-0 z-50 p-2 w-full bg-red-500 text-white font-semibold text-center text-sm">
                <Trans id="PXyZ44" />
              </div>
            ) : null}
            {c ? (
              "chat" === currentTab ? (
                <ChatIDUserDataStoreRefView
                  userDataStoreRef={a}
                  chatID={chatID}
                  systemCharacters={t?.systemCharacters}
                  shouldScrollToMessage={shouldScrollToMessage}
                  key={`${chatID}-${sw?.id || ""}`}
                >
                  {({ preloadChatData, preloadUserData, searchTarget }) => (
                    <ChatComposer
                      getChatData={al}
                      authenticated={
                        (t?.orgActive || t?.freeMessagesRemaining > 0) &&
                        (t?.licenseToken ||
                          (lastVerifiedToken && licenseVerified))
                      }
                      onUnauthorized={
                        hostConfig?.managed && !hostConfig?.allowGuests
                          ? aM
                          : null
                      }
                      setOpenBuy={z}
                      chatID={chatID}
                      onMessagesCountChanged={aL}
                      onTemporaryChatStarted={s5}
                      onNewChatPersisted={s4}
                      onNewChatRequested={s6}
                      onCreateNewChatInFolder={s7}
                      customBrandSection={
                        hostConfig.hosted
                          ? (e) => (
                              <CustomBrandSectionContainerView
                                hostConfig={hostConfig}
                                align={e}
                              />
                            )
                          : null
                      }
                      useClientSideModel={!r}
                      onNotification={setShowNotification}
                      preloadChatData={preloadChatData}
                      preloadUserData={preloadUserData}
                      defaultEdittingIndex={defaultEdittingIndex}
                      overrideBotAvatarURL={
                        hostConfig ? hostConfig.botAvatarURL : void 0
                      }
                      sidebarOpen={sidebarOpen}
                      sidebarWidth={sidebarWidth}
                      onChatSelected={(e, t) => {
                        ap(e, t);
                      }}
                      allowChangeModel={!t?.useDefaultModelSettings}
                      orgDefaultModel={t?.defaultModel}
                      welcomeMessage={hostConfig?.welcomeMessage}
                      showWelcomeMessage={
                        !(
                          isChatFeatureEnabled(
                            "hideWelcomeMessageForLoggedInUsers",
                            hostConfig?.chatFeatures,
                          ) &&
                          (t?.requireLicenseKey
                            ? !!lastVerifiedToken
                            : (t?.orgActive || t?.freeMessagesRemaining > 0) &&
                              t?.licenseToken &&
                              user?.externalUserID !== "anonymous")
                        ) && true
                      }
                      chatFeatures={hostConfig?.chatFeatures}
                      orgPrompts={t?.systemPrompts}
                      chatController={(({ chatID: e, preloadChatData: t }) => {
                        eV.current = eV.current || {};
                        let s = eV.current[e];
                        if (!s) {
                          (s = new ChatController({
                            chatID: e,
                            saveChatData: ae,
                            getLatestChatWithLock: (t) =>
                              i(e).getChatDataWithLock(e, t),
                            createGenerator,
                            getModelInfo,
                            updateMemory: sJ,
                            attachmentRegistry: t?.attachmentRegistry,
                          })).on("destroyed", () => {
                            delete eV.current[e];
                            n.current.deleteChatsByIDs([e]);
                          });
                          s.on("titleUpdated", (t) => {
                            e === chatID && b(t);
                          });
                          s.on("loadingStateUpdated", (t) => {
                            setGlobalLoading((s) => {
                              if (t)
                                return {
                                  ...s,
                                  [e]: true,
                                };
                              {
                                let t = {
                                  ...s,
                                };
                                delete t[e];
                                return t;
                              }
                            });
                          });
                          t?.savedControllerState &&
                            s.restore(t.savedControllerState);
                          eV.current[e] = s;
                        }
                        return s;
                      })({
                        chatID,
                        preloadChatData,
                      })}
                      footerMessage={hostConfig.footerMessage}
                      onSpeechSettingClick={aT}
                      allowCustomModel={isChatFeatureEnabled(
                        "customModels",
                        hostConfig.chatFeatures,
                      )}
                      showBuyButton={s$}
                      onSidebarMenuClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setSidebarOpen((e) => !e);
                      }}
                      onCloseDesktopSidebar={closeDesktopSidebar}
                      orgModelSettings={t?.modelSettings}
                      systemCharacters={t?.systemCharacters}
                      systemModels={t?.systemModels}
                      searchTarget={searchTarget}
                      onUserProfileClick={
                        isChatFeatureEnabled(
                          "yourProfile",
                          hostConfig.chatFeatures,
                        )
                          ? ag
                          : void 0
                      }
                      defaultSelectedCharacter={sw || az}
                      allowResetCharacter={!az}
                      orgForcedCharacter={az}
                      requireSelectCharacterBeforeChat={
                        hostConfig.requireSelectCharacterBeforeChat
                      }
                      onGlobalModelSettingsClick={() => s3("models")}
                      onOpenPluginsSetings={aD}
                      onForkChat={aa}
                      onOpenManageSharedLinks={
                        licensePayload && cloudTokenPayload ? aI : void 0
                      }
                      shouldScrollToMessage={shouldScrollToMessage}
                      setOpenCharacterList={() => s3("agents")}
                      onOpenShareChatPopup={aA}
                      onExportChat={(e) => aP([e])}
                      allowToShowCostEstimation={
                        isChatFeatureEnabled(
                          "showCostEstimation",
                          hostConfig.chatFeatures,
                        ) || hostConfig.externalAuthConfig?.type === "setapp"
                      }
                      showFirstMsgTooltip={showFirstMsgTooltip}
                      setShowFirstMsgTooltip={setShowFirstMsgTooltip}
                      initialChatSystemMessage={initialChatSystemMessage}
                      setKBWelcomePopup={sT}
                      onRequestCloudLogin={() => so(true)}
                      onRestoreToNewChat={an}
                      onOpenProjectSettings={setCurrentOpenProjectSettingsPopup}
                      onEditChatTitle={aj}
                      onDeleteChat={s9}
                      setCloudStorageExceedPopupData={setData}
                      key={chatID}
                    />
                  )}
                </ChatIDUserDataStoreRefView>
              ) : "agents" === currentTab ? (
                <LazyAgents
                  onCharacterSelected={(t) => {
                    af(t);
                    sidebarOpen && !isWideViewport() && setSidebarOpen(false);
                  }}
                  systemCharacters={t?.systemCharacters}
                  onShare={(e) => {
                    setCharacter(e);
                  }}
                />
              ) : "models" === currentTab ? (
                <LazyModels />
              ) : "plugins" === currentTab ? (
                <LazyPlugins
                  onOpenManageSharedLinks={
                    licensePayload && cloudTokenPayload ? aI : void 0
                  }
                  onLoginCloudSync={() => {
                    so(true);
                  }}
                />
              ) : "files" === currentTab ? (
                <LazyFiles
                  goToAgentPage={() => {
                    s3("agents");
                  }}
                  onLoginCloudSync={() => {
                    so(true);
                  }}
                />
              ) : "memories" === currentTab ? (
                <LazyMemories />
              ) : "teams" === currentTab ? (
                <LazyTeams />
              ) : "test" === currentTab ? (
                <LazyTestPanel />
              ) : "settings" === currentTab ? (
                <LazySettingsPanel
                  userDataStoreRef={a}
                  hostConfig={hostConfig}
                  open={G}
                  setOpen={K}
                  onImportData={(e) => {
                    K(false);
                    setData2(e);
                  }}
                  setOpenSidebarColorPopup={tO}
                  onOpenManageSharedLinks={() => {
                    K(false);
                    aI();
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
                  verifyLicenseKey={am}
                  onBuyOrUpgrade={() => {
                    z(true);
                  }}
                  onViewArchivedChats={() => {
                    setViewArchivedChats(true);
                    s3("chat");
                    s1({
                      withArchived: true,
                    });
                    s6();
                  }}
                  onPluginShortcutClick={() => {
                    s3("plugins");
                  }}
                  onNavigateToKB={() => s3("files")}
                />
              ) : "prompts" === currentTab ? (
                <LazySettings
                  usePrompt={(t) => {
                    s3("chat");
                    e2.replace(
                      {
                        pathname: "/",
                        query: {
                          message: t?.prompt,
                        },
                      },
                      void 0,
                      {
                        shallow: true,
                      },
                    );
                    sidebarOpen && !isWideViewport() && setSidebarOpen(false);
                  }}
                  orgPrompts={t?.systemPrompts}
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
      {sO ? (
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
            <div className="p-4">
              <div className="space-y-0.5 text-center">
                <h4 className="text-lg font-semibold text-slate-900">
                  <Trans id="-6l2KU" />
                </h4>
                <p className="text-sm text-slate-600">
                  <Trans id="KwEfQq" />
                </p>
              </div>
              <div className="mt-5 grid grid-cols-1 items-center justify-center gap-2">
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
                  onClick={() => sS(false)}
                  className="!text-sm border-slate-300 text-slate-900 dark:border-slate-300 dark:text-slate-900"
                  theme="outline"
                >
                  <Trans id="DxPu_A" />
                </ThemedButton>
              </div>
            </div>
          </div>
        </DelayEnterView>
      ) : null}
      <LandingPage
        withBanner={true}
        open={tA}
        setOpen={tP}
        onTryNow={() => {
          tP(false);
        }}
        setOpenBuy={z}
        onClosed={() => e1(true)}
      />
      <PurchaseConfirmation
        licenseVerified={licenseVerified}
        verifyLicenseKey={am}
        onActivated={() => {
          if (cloudTokenPayload?.user) {
            let uRL = new URL(window.location.href);
            uRL.searchParams.delete("paddle_transaction_id");
            window.history.replaceState({}, document.title, uRL);
          } else
            setTimeout(() => {
              sr(true);
            }, 300);
        }}
      />
      {t.requireLicenseKey ? (
        <CustomLicenseBuyDialogView
          licensePayload={licensePayload}
          setOpenLicenseKey={q}
          open={I}
          setOpen={z}
        />
      ) : (
        <BuyLicenseDialogView
          licensePayload={licensePayload}
          setOpenLicenseKey={q}
          open={I}
          setOpen={z}
          showAlreadyHasLicense={true}
        />
      )}
      <AppDialog
        data-element-id="license-key-dialog"
        open={B}
        setOpen={q}
        showCloseButton={false}
        customZ="z-[110]"
      >
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          <Trans id="x2eJEV" />
        </h2>
        {B ? (
          <LinkedDeviceManagement
            licenseError={licenseError}
            verifyLicenseKey={am}
            licensePayload={licensePayload}
            onActivated={() => {
              q(false);
              tP(false);
            }}
            onBuyOrUpgrade={() => {
              q(false);
              setTimeout(() => {
                z(true);
              }, 500);
            }}
          />
        ) : null}
      </AppDialog>
      {t.requireLicenseKey ? (
        <CustomLicenseReminderDialogView
          open={et}
          setOpen={es}
          setOpenLicenseKey={q}
          setOpenBuy={z}
        />
      ) : (
        <LicenseReminderDialogView
          open={et}
          setOpen={es}
          setOpenLicenseKey={q}
          setOpenBuy={z}
        />
      )}
      {c ? <MacAppDialogView /> : null}
      {licensePayload && cloudTokenPayload ? (
        <ManageSharedLinks
          open={V}
          setOpen={Y}
          initialType={initialType}
          key={initialType ? `${initialType}-${Q}` : "default"}
        />
      ) : null}
      <ImportDataDialog
        open={!!data2}
        setOpen={() => {
          setData2(null);
        }}
        data={data2}
        onImportDone={s1}
      />
      <BackupSyncDialogView
        allowCloudSubscription={
          !hostConfig.managed ||
          hostConfig?.externalAuthConfig?.type === "setapp"
        }
        open={eh}
        setOpen={ex}
        licensePayload={licensePayload}
        onNavigateToKB={() => {
          ex(false);
          s3("files");
        }}
      />
      <CloudStorageLimitDialog
        data={data}
        setData={setData}
        onReviewStorage={() => {
          ex(true);
        }}
      />
      {isChatFeatureEnabled("textToSpeech", hostConfig.chatFeatures) ? (
        <SpeechSettingsDialogView open={eP} setOpen={eE} />
      ) : null}
      <OnLoadedView onLoaded={s1} />
      <InitializeDefaultPlugins />
      <DecryptKeysDialog open={eL} setOpen={eM} setDecryptPassword={t4} />
      {hostConfig.managed ? (
        <AdminAuthDialog
          open={eO}
          setOpen={eS}
          hostConfig={hostConfig}
          orgActive={hostConfig.orgActive}
        />
      ) : null}
      {initialGithubUrl ? (
        <SkillArchiveUploader
          open={e0 && !tA}
          setOpen={(e) => {
            if (!e) {
              setPendingInstallSkillUrl(null);
              setInitialGithubUrl(null);
            }
          }}
          initialGithubUrl={initialGithubUrl}
          signInSessionKey={tl}
          onSignIn={() => {
            setPendingInstallSkillUrl(parseGithubSkillUrl(initialGithubUrl));
            so(true);
          }}
        />
      ) : null}
      <PluginImportDialog open={eJ} setOpen={eZ} orgPlugins={t?.plugins} />
      <UnsupportedBrowserDialogView />
      <AppDialog
        data-element-id="changelog-dialog"
        wide2={true}
        open={eT}
        setOpen={eU}
      >
        <div className="mb-4 text-center">
          <div className="text-2xl font-semibold mb-2 text-center">
            <Trans id="CWe7wB" />
          </div>
          <div className="text-sm text-gray-500">
            <Trans id="5sQUqJ" />
          </div>
        </div>
        <div className="text-end mb-2">
          <a
            data-element-id="changelog-full-page-link"
            target="_blank"
            rel="noreferrer"
            href="https://www.typingmind.com/changelog"
            className="text-blue-500 hover:underline"
          >
            <Trans id="wc9o2P" />
          </a>
        </div>
        {eT ? (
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
        open={tm}
        setOpen={th}
        showCloseButton={false}
      >
        <ProfileSettings hostConfig={hostConfig} onDone={() => th(false)} />
      </AppDialog>
      <SidebarColorDialogView open={t_} setOpen={tO} />
    </div>
  );
}
