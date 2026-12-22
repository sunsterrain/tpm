import "../icons/CheckCircleFilledIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ui/MountEffectHook.jsx";
import "../ui/ObjectPathPatcher.jsx";
import { WorkspaceLayout } from "./ChatWorkspaceViews/WorkspaceLayout.jsx";
import {
  ReloadAfterDelay,
  DescriptionIntroView,
  ShareChatDialogView,
  KbWelcomeDialogView,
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
import "../state/AsyncPriorityQueue.jsx";
import "../attachments/PresignedResourceFetch.jsx";
import "../attachments/SyncBlobPresigning.jsx";
import "../state/UuidUtilities.jsx";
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
import "js-cookie";
import { i18n } from "@lingui/core";
import "react-hot-toast";
import { Trans } from "@lingui/react";
import "date-fns";
import { Tooltip } from "react-tooltip";
import "react";
import "next/router";
import { PageMetadata } from "./PageMetadata.jsx";
import { MfaRequired } from "./MfaRequired.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { LoginPageBgView } from "./LoginPageBgView.jsx";
import { InitialContextErrorDialogView } from "./InitialContextErrorDialogView.jsx";
import "./Navigation.jsx";
import "./WorkspaceBar.jsx";
import "./MfaRequiredBannerView.jsx";
import "./ChatIDUserDataStoreRefView.jsx";
import "./ChatComposer.jsx";
import "./DelayEnterView.jsx";
import "./LandingPage.jsx";
import "./PurchaseConfirmation.jsx";
import "./CustomLicenseBuyDialogView.jsx";
import "./CustomLicenseReminderDialogView.jsx";
import "./LicenseReminderDialogView.jsx";
import "./MacAppDialogView.jsx";
import "./ManageSharedLinks.jsx";
import "./ImportDataDialog.jsx";
import "./CloudStorageLimitDialog.jsx";
import "./OnLoadedView.jsx";
import "./InitializeDefaultPlugins.jsx";
import "./DecryptKeysDialog.jsx";
import "./AdminAuthDialog.jsx";
import "./UnsupportedBrowserDialogView.jsx";
import "./ProfileSettings.jsx";
import "./SidebarColorDialogView.jsx";
import { PluginsDialogView } from "./PluginsDialogView.jsx";
import { AccountDialogView } from "./AccountDialogView.jsx";
import { BackupReminder } from "./BackupReminder.jsx";
import { FirstSyncDialogView } from "./FirstSyncDialogView.jsx";
import { FirstSyncScreenView } from "./FirstSyncScreenView.jsx";
import { ShareAgent } from "./ShareAgent.jsx";
import { FeedbackSupportItemView } from "./FeedbackSupportItemView.jsx";
import { DataModeSelection } from "./DataModeSelection.jsx";
import { ProjectSettingsDialogView } from "./ProjectSettingsDialogView.jsx";
import { ImportAgentsDialog } from "./ImportAgentsDialog.jsx";
import { OauthCallbackDialogView } from "./OauthCallbackDialogView.jsx";
import { ExitIntentDialogView } from "./ExitIntentDialogView.jsx";
import { UnsyncedChatsDialog } from "./UnsyncedChatsDialog.jsx";
import { SyncErrorDialogView } from "./SyncErrorDialogView.jsx";
import { AdminSessionExpiredDialogView } from "./AdminSessionExpiredDialogView.jsx";
import { ReviewWidget } from "./ReviewWidget.jsx";
import { MobileAppTipDismissButtonView } from "./MobileAppTipDismissButtonView.jsx";
import { CloudUserIDHasSentFirstMessageView } from "./CloudUserIDHasSentFirstMessageView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
import "../components/ui/TextLink.jsx";
import "./ChatWorkspaceHandlers/chatWorkspaceHandler.jsx";
import "./ChatWorkspaceHandlers/chatWorkspaceCallback.jsx";
import "./ChatWorkspaceHandlers/chatWorkspaceCallback2.jsx";
import "./ChatWorkspaceHandlers/chatWorkspaceCallback3.jsx";
import "./ChatWorkspaceHandlers/chatWorkspaceMountEffect.jsx";
import "./ChatWorkspaceHandlers/chatWorkspaceEffect.jsx";
import "./ChatWorkspaceHandlers/chatWorkspaceCallback4.jsx";
import "./ChatWorkspaceHandlers/chatWorkspaceCallback5.jsx";
import { SetappReloadButton } from "./ChatWorkspaceSections/SetappReloadButton.jsx";
import { CloudLoginPrivacyLink } from "./ChatWorkspaceSections/CloudLoginPrivacyLink.jsx";
import "./ChatWorkspaceHooks/useChatWorkspaceHandleNewChatRequested.jsx";
import "./ChatWorkspaceHooks/useChatWorkspaceRecord.jsx";
import "./ChatWorkspaceHooks/useChatWorkspacePart.jsx";
import "./ChatWorkspaceHooks/useChatWorkspaceHandleExportChats.jsx";
import "./ChatWorkspaceHooks/useChatWorkspaceHandleNewChatRequestedResult.jsx";
import { useChatWorkspaceHandleNewChatRequestedResultResult } from "./ChatWorkspaceHooks/useChatWorkspaceHandleNewChatRequestedResultResult.jsx";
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
    data2,
    defaultEdittingIndex,
    findCharacterByID,
    flag,
    flag10,
    flag11,
    flag13,
    flag14,
    flag15,
    flag18,
    flag19,
    flag2,
    flag20,
    flag21,
    flag22,
    flag23,
    flag25,
    flag3,
    flag4,
    flag5,
    flag6,
    flag7,
    flag8,
    flag9,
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
    licenseKey4,
    licensePayload,
    licenseVerified,
    list,
    loadCloudSyncTokenFromCookie,
    logout,
    part,
    plugin,
    ref,
    requiresManagedProvider,
    scheduleSync,
    sentFirstMessage2,
    serverHostConfig,
    setCharacter,
    setChatID2,
    setCurrentOpenProjectSettingsPopup,
    setData,
    setData2,
    setFlag10,
    setFlag11,
    setFlag13,
    setFlag14,
    setFlag18,
    setFlag2,
    setFlag21,
    setFlag22,
    setFlag23,
    setFlag25,
    setFlag3,
    setFlag4,
    setFlag5,
    setFlag6,
    setFlag7,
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
    setState2,
    setState4,
    setSyncInitiatedOnDevice,
    setText,
    setText3,
    setViewArchivedChats,
    shouldScrollToMessage,
    showFirstMsgTooltip,
    showNotification,
    state2,
    state3,
    state4,
    text,
    text2,
    user,
    value10,
    value2,
    value8,
    viewArchivedChats,
  } = useChatWorkspaceHandleNewChatRequestedResultResult();
  if (fatalError) return <ReloadAfterDelay />;
  if (hostConfig.externalAuthError) {
    let type =
      hostConfig.externalAuthConfig?.type ||
      i18n._({
        id: "rtir7c",
      });
    return (
      <Stack
        layout="column"
        align="center"
        justify="center"
        gap="2"
        padding="4"
        className="min-h-screen bg-[#f2edeb]"
      >
        {hostConfig.externalAuthConfig?.type === "setapp" ? (
          <Stack layout="row" align="center" justify="center" gap="2">
            <img src="/assets/setapp-logo-vector.svg" className="h-48" />
          </Stack>
        ) : null}
        <div className="font-semibold text-gray-500 text-center tracking-wide">
          <span>
            <Trans
              id="mX4AEN"
              values={{
                externalAuthType: type,
              }}
            />
          </span>
          <br />
          <br />
          <Text
            layout="inlineFlex"
            className="items-center justify-center"
            gap="2"
          >
            <Trans id="cQKduU" />
          </Text>
          <br />
          <br />
          <Trans id="xZ40r1" />
          <br />
          <br />
        </div>
        <details className="max-w-lg mx-auto space-y-2">
          <summary className="text-gray-500">
            <span className="hover:underline cursor-pointer font-semibold">
              <Trans id="dxFcof" />
            </span>
          </summary>
          <Stack fullWidth space="2" className="text-black">
            <Stack weight="semibold" textSize="sm">
              {hostConfig.externalAuthError?.message}
            </Stack>
            {hostConfig.externalAuthError?.endpoint ? (
              <Stack
                textSize="xs"
                weight="semibold"
                className="tracking-wide"
                layout="row"
                align="center"
                justify="start"
                gap="2"
              >
                <div className="w-2 h-2 bg-red-500 rounded-full">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                </div>
                <div>
                  {hostConfig.externalAuthError?.endpoint}
                  {" ("}
                  {hostConfig.externalAuthError?.status})
                </div>
              </Stack>
            ) : null}
            <pre className="bg-gray-200 font-mono overflow-auto max-h-[200px] text-xs p-2">
              {hostConfig.externalAuthError?.reason}
            </pre>
          </Stack>
        </details>
        {hostConfig.externalAuthConfig?.type === "setapp" ? (
          <Stack
            padding="4"
            textAlign="center"
            className="max-w-lg"
            mx="auto"
            space="2"
          >
            <Stack textSize="xs" className="text-gray-500" my="4">
              <Trans id="M1bUR8" />
            </Stack>
            <SetappReloadButton />
          </Stack>
        ) : null}
      </Stack>
    );
  }
  if (flag19)
    return (
      <Stack
        layout="column"
        align="center"
        justify="center"
        gap="4"
        padding="6"
        className="min-h-screen bg-gray-100"
      >
        <Stack weight="medium" textAlign="center" className="text-gray-700">
          <Trans id="F7-g6U" />
        </Stack>
        <Button
          data-element-id="embed-open-popup-button"
          onClick={() => {
            window.open(
              window.location.href,
              "TypingMind",
              `width=${window.innerWidth},height=${window.innerHeight}`,
            );
          }}
          variant="link"
          weight="medium"
          scale="sm"
          align="center"
        >
          <Trans id="EItKmT" />
        </Button>
        <Button
          data-element-id="embed-open-tab-button"
          onClick={() => {
            window.open(window.location.href, "_blank");
          }}
          variant="link"
          weight="medium"
          scale="sm"
          align="center"
        >
          <Trans id="3b_hU4" />
        </Button>
      </Stack>
    );
  if (flag20) {
    let { protocol, hostname } = window.location;
    return (
      <Stack
        layout="column"
        align="center"
        justify="center"
        gap="4"
        padding="6"
        className="min-h-screen bg-gray-100"
      >
        <Stack
          weight="medium"
          textAlign="center"
          className="text-gray-700 max-w-md"
          mx="auto"
        >
          <Trans id="mtOkiP" />
        </Stack>
        <Stack
          weight="medium"
          textAlign="center"
          className="text-gray-700 max-w-md"
          mx="auto"
        >
          <div>
            <Trans
              id="GQEJXn"
              values={{
                protocol,
              }}
            />
          </div>
          <div>
            <Trans
              id="ptSjT1"
              values={{
                hostname,
              }}
            />
          </div>
        </Stack>
      </Stack>
    );
  }
  return isMfaRequirementBannerState(hostConfig.mfaRequirement) ? (
    <div className="custom-theme">
      <PageMetadata hostConfig={hostConfig} />
      <MfaRequired
        requirement={hostConfig.mfaRequirement}
        workspaceName={hostConfig.name}
        onLogout={logout}
        logoutClearsLocalData={true}
      />
    </div>
  ) : hostConfig.loginRequired ? (
    <ReactJsxRuntime.Fragment>
      <div className="custom-theme">
        <PageMetadata hostConfig={hostConfig} />
        <LoginPageBgView hostConfig={hostConfig} />
      </div>
      {hostConfig.customCode?.bodyCode ? (
        <div
          dangerouslySetInnerHTML={{
            __html: hostConfig.customCode.bodyCode,
          }}
        />
      ) : null}
    </ReactJsxRuntime.Fragment>
  ) : (
    <ChatRuntimeContextProvider value={handleExportChatsResult.value37}>
      <InitialContextErrorDialogView
        findCharacterByID={findCharacterByID}
        userCharactersLoaded={value10 !== null}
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
        m={text}
        currentTab={currentTab}
        aF={handleExportChatsResult.isChatFeatureEnabledResult}
        c={flag}
        s6={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .handleNewChatRequested
        }
        s3={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .callback8
        }
        chatID={chatID}
        ex={setFlag7}
        so={setIsOpen7}
        tD={setState2}
        z={setFlag2}
        licensePayload={licensePayload}
        ss={setIsOpen4}
        sn={setIsOpen5}
        hasValidActiveProvider={hasValidActiveProvider}
        az={handleExportChatsResult.value36}
        tU={value8}
        chats={chats}
        eH={value2}
        aE={handleExportChatsResult.value31}
        aU={handleExportChatsResult.value34}
        chatsLoaded={chatsLoaded}
        a_={part.value28}
        s8={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .callback10
        }
        aN={part.value26}
        aC={part.value27}
        s9={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .callback9
        }
        aj={part.value21}
        av={part.value22}
        ai={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .value17
        }
        s7={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .value14
        }
        ap={handleNewChatRequestedResultResult.callback21}
        ak={part.value25}
        globalLoading={globalLoading}
        ay={part.value24}
        aP={handleExportChatsResult.handleExportChats}
        eM={setFlag9}
        licenseVerified={licenseVerified}
        setCurrentOpenProjectSettingsPopup={setCurrentOpenProjectSettingsPopup}
        aA={handleExportChatsResult.value30}
        s$={handleNewChatRequestedResultResult.isMissing2}
        viewArchivedChats={viewArchivedChats}
        setViewArchivedChats={setViewArchivedChats}
        cloudTokenPayload={cloudTokenPayload}
        aw={part.value23}
        sv={findCharacterByID}
        e6={flag15}
        a={chatStoreRef}
        t={serverHostConfig}
        shouldScrollToMessage={shouldScrollToMessage}
        sw={state3}
        al={handleNewChatRequestedResultResult.value18}
        lastVerifiedToken={lastVerifiedToken}
        aM={handleExportChatsResult.helper}
        aL={handleExportChatsResult.value29}
        s5={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .value13
        }
        s4={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .callback7
        }
        r={requiresManagedProvider}
        setShowNotification={setShowNotification}
        defaultEdittingIndex={defaultEdittingIndex}
        user={user}
        eV={ref}
        ae={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .callback11
        }
        i={getChatController}
        createGenerator={createGenerator}
        getModelInfo={getModelInfo}
        sJ={handleNewChatRequestedResultResult.recordResult.value12}
        n={chatControllersRef}
        b={setText}
        setGlobalLoading={setGlobalLoading}
        aT={handleExportChatsResult.value32}
        ag={part.value20}
        aD={handleExportChatsResult.value33}
        aa={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .value15
        }
        aI={handleExportChatsResult.handleOpenManageSharedLinks}
        showFirstMsgTooltip={showFirstMsgTooltip}
        setShowFirstMsgTooltip={setShowFirstMsgTooltip}
        initialChatSystemMessage={initialChatSystemMessage}
        sT={setIsOpen11}
        an={
          handleNewChatRequestedResultResult.handleNewChatRequestedResult
            .value16
        }
        setData={setData}
        af={part.value19}
        setCharacter={setCharacter}
        G={flag4}
        K={setFlag4}
        setData2={setData2}
        tO={setFlag21}
        licenseError={licenseError}
        am={handleNewChatRequestedResultResult.callback19}
        s1={handleNewChatRequestedResultResult.recordResult.callback5}
        e2={list}
        sO={flag25}
        sS={setFlag25}
        tA={flag22}
        tP={setFlag22}
        e1={setFlag14}
        sr={setIsOpen6}
        q={setFlag3}
        I={flag2}
        B={flag3}
        et={flag6}
        es={setFlag6}
        V={flag5}
        Y={setFlag5}
        initialType={initialType}
        Q={count}
        data2={data2}
        eh={flag7}
        data={data}
        eP={flag10}
        eE={setFlag10}
        eL={flag9}
        t4={setText3}
        eO={flag8}
        eS={setFlag8}
        initialGithubUrl={initialGithubUrl}
        e0={flag14}
        setInitialGithubUrl={setInitialGithubUrl}
        tl={text2}
        eJ={flag13}
        eZ={setFlag13}
        eT={flag11}
        eU={setFlag11}
        tm={flag18}
        th={setFlag18}
        t_={flag21}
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
          setFlag2(true);
        }}
      >
        <Trans id="nUFPp3" />
      </button>
      <PluginsDialogView open={isOpen} setOpen={setIsOpen} plugin={plugin} />
      {serverHostConfig?.managed ? (
        <AccountDialogView
          target={isOpen3 ? null : state2}
          setTarget={setState2}
          opensAfterLogin={true}
        />
      ) : null}
      <BackupReminder
        open={isOpen2}
        setOpen={setIsOpen2}
        setOpenBackupSync={setFlag7}
      />
      <AppDialog
        data-element-id="fork-chat-dialog"
        open={isOpen12}
        setOpen={() => {}}
        wide={true}
        showCloseButton={false}
      >
        <Stack textAlign="center">
          {state4 ? (
            <ReactJsxRuntime.Fragment>
              <Stack textSize="xl" weight="semibold" mb="4" textAlign="center">
                <Trans id="jlkjMY" />
              </Stack>
              <div>
                <Trans
                  id="ofDolX"
                  components={{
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
                  <Trans id="yz7wBu" />
                </ThemedButton>
              </Stack>
            </ReactJsxRuntime.Fragment>
          ) : (
            <ReactJsxRuntime.Fragment>
              <Stack
                textSize="xl"
                weight="semibold"
                mb="4"
                textAlign="center"
                layout="row"
                align="center"
                justify="center"
                gap="4"
              >
                <LoadingSpinner />
                <span>
                  <Trans id="WG6tc6" />
                </span>
              </Stack>
              <div>
                <Trans
                  id="8jBuvz"
                  components={{
                    0: <br />,
                  }}
                />
              </div>
            </ReactJsxRuntime.Fragment>
          )}
        </Stack>
      </AppDialog>
      <FirstSyncDialogView
        open={flag23 && user?.externalUserID !== "anonymous" && !isOpen3}
        onClose={() => setFlag23(false)}
        onPutToBackground={() => {
          setFlag23(false);
          setSyncInitiatedOnDevice(true);
        }}
      />
      <FirstSyncScreenView open={isOpen3} />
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
        <FeedbackSupportItemView />
      </AppDialog>
      <AppDialog
        data-element-id="api-keys-dialog"
        open={isOpen5}
        setOpen={setIsOpen5}
        showCloseButton={false}
        wide2={true}
      >
        <Text as="h2" layout="center" scale="xl" weight="bold">
          <Trans id="faXgrj" />
        </Text>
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
          savedLicenseKey={licenseKey4}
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
        <Stack
          layout="column"
          align="stretch"
          justify="center"
          fullWidth
          responsiveRow
        >
          <div className="sm:w-1/2">
            <CloudLoginPrivacyLink />
          </div>
          <Stack
            className="sm:w-1/2"
            padding="4"
            layout="row"
            align="center"
            justify="center"
          >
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
          </Stack>
        </Stack>
      </AppDialog>
      {isChatFeatureEnabled("useProjectSettings", hostConfig.chatFeatures) ? (
        <ProjectSettingsDialogView
          currentOpenProjectSettingsPopup={currentOpenProjectSettingsPopup}
          setCurrentOpenProjectSettingsPopup={
            setCurrentOpenProjectSettingsPopup
          }
        />
      ) : null}
      <ImportAgentsDialog
        open={isOpen8}
        setOpen={setIsOpen8}
        selectCharacter={(value) =>
          handleNewChatRequestedResultResult.handleNewChatRequestedResult.handleNewChatRequested(
            {
              character: value,
            },
          )
        }
      />
      <OauthCallbackDialogView />
      <ExitIntentDialogView
        open={isOpen9}
        setOpen={setIsOpen9}
        setOpenBuy={setFlag2}
      />
      <ShareChatDialogView
        chatID={chatID2}
        open={!!chatID2}
        setOpen={() => setChatID2(null)}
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
      <KbWelcomeDialogView
        open={isOpen11}
        setOpen={setIsOpen11}
        onGotoKBClicked={() =>
          handleNewChatRequestedResultResult.handleNewChatRequestedResult.callback8(
            "files",
          )
        }
      />
      <SyncErrorDialogView
        onOpenSync={() => {
          setFlag7(true);
        }}
      />
      {requiresManagedProvider ? (
        <AdminSessionExpiredDialogView
          open={handleNewChatRequestedResultResult.isOpen13}
          setOpen={() => {}}
          email={cloudTokenPayload?.user?.email}
        />
      ) : null}
      <TipSlot>
        {({ requestShowTip }) => (
          <ReactJsxRuntime.Fragment>
            <ReviewWidget requestShowTip={requestShowTip} />
            <MobileAppTipDismissButtonView requestShowTip={requestShowTip} />
            <CloudUserIDHasSentFirstMessageView
              cloudUserID={cloudTokenPayload?.user?.id}
              hasSentFirstMessage={sentFirstMessage2}
              isStreaming={false}
              isInCheckout={false}
              requestShowTip={requestShowTip}
            />
          </ReactJsxRuntime.Fragment>
        )}
      </TipSlot>
    </ChatRuntimeContextProvider>
  );
}
