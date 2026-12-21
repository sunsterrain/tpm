import "../icons/CheckCircleFilledIcon.jsx";
import "../icons/LoadingSpinner.jsx";
import "../ui/ThemedButton.jsx";
import "../ui/MountEffectHook.jsx";
import "../ui/ObjectPathPatcher.jsx";
import { renderWorkspaceLayout } from "./ChatWorkspaceViews/WorkspaceLayout.jsx";
import {
  chatControllers,
  useLastOpenedChatID,
  useReopenPreviousChat,
  useLicenseKey4,
  useDeletedChatIDs,
  useLastVerifiedToken,
  useDeletedMemoryIDs,
  useEnabledPluginsMap5,
  useActivatePlugins2,
  useChatUniqeTags2,
  useExtensionURLs,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
  useRemindBackupDone2,
  useSyncInitiatedOnDevice,
  useSentFirstMessage2,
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
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { Theme } from "../Theme.jsx";
import { useUserMemories } from "../Session.jsx";
import { useSession } from "../Session.jsx";
import { ScreenWakeLockAndIcon } from "../state/ScreenWakeLockAndIcon.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { useGenerator } from "../ModelResponse.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { createShortId, isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import "@sentry/browser";
import "js-cookie";
import { i18n } from "@lingui/core";
import "react-hot-toast";
import { Trans } from "@lingui/react";
import "date-fns";
import { Tooltip } from "react-tooltip";
import * as React from "react";
import * as NextRouter from "next/router";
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
import { chatWorkspaceHandler } from "./ChatWorkspaceHandlers/chatWorkspaceHandler.jsx";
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
import { useChatWorkspacePart } from "./ChatWorkspaceHooks/useChatWorkspacePart.jsx";
import { useChatWorkspaceHandleExportChats } from "./ChatWorkspaceHooks/useChatWorkspaceHandleExportChats.jsx";
import { CloseModalButton } from "./ChatWorkspaceSections/CloseModalButton.jsx";
import { useChatWorkspaceHandleNewChatRequested2 } from "./ChatWorkspaceHooks/useChatWorkspaceHandleNewChatRequested2.jsx";
export function ChatWorkspace({ fatalError = false }) {
  let serverHostConfig = useServerHostConfig();
  let initialChatIdRef = React.useRef(createShortId());
  let chatStoreRef = React.useRef(chatStorage);
  let chatControllersRef = React.useRef(chatControllers);
  let getChatController = (value) =>
    chatControllersRef.current.has(value)
      ? chatControllersRef.current
      : chatStoreRef.current;
  let requiresManagedProvider =
    serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  let { hasValidActiveProvider } = ProviderSettingsHook();
  let { createGenerator } = useGenerator();
  let { getModelInfo } = InstalledModelsHook();
  let [flag, setFlag] = React.useState(false);
  let [text, setText] = React.useState("");
  let [lastOpenedChatID, setLastOpenedChatID] = useLastOpenedChatID();
  let [reopenPreviousChat] = useReopenPreviousChat(false);
  let [chatID, setChatID] = React.useState(initialChatIdRef.current);
  let [chats, setChats] = React.useState([]);
  let [licenseKey4, setLicenseKey4] = useLicenseKey4("");
  let [licenseVerified, setLicenseVerified] = React.useState(
    (!!serverHostConfig.managed && !!serverHostConfig.licenseToken) || null,
  );
  let [flag2, setFlag2] = React.useState(false);
  let [flag3, setFlag3] = React.useState(false);
  let [flag4, setFlag4] = React.useState(false);
  let [flag5, setFlag5] = React.useState(false);
  let [initialType, setInitialType] = React.useState(null);
  let [count, setCount] = React.useState(0);
  let [flag6, setFlag6] = React.useState(false);
  let [count2, setCount2] = React.useState(0);
  let [hostConfig, setHostConfig] = React.useState(
    serverHostConfig || {
      hosted: false,
    },
  );
  let [showNotification, setShowNotification] = React.useState(false);
  let [licensePayload, setLicensePayload] = React.useState(null);
  let [licenseError, setLicenseError] = React.useState(null);
  let [flag7, setFlag7] = React.useState(false);
  let [data, setData] = React.useState(null);
  let [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]);
  let [defaultEdittingIndex, setDefaultEdittingIndex] = React.useState(-1);
  let [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null);
  let [flag8, setFlag8] = React.useState(false);
  let [flag9, setFlag9] = React.useState(false);
  let [globalLoading, setGlobalLoading] = React.useState({});
  ScreenWakeLockAndIcon(Object.keys(globalLoading).length > 0);
  let [flag10, setFlag10] = React.useState(false);
  let [flag11, setFlag11] = React.useState(false);
  let { scheduleSync, syncEventRef, syncDetails, syncStats } = useSession();
  let unsyncedChats = syncDetails?.unsyncedChats;
  let value2 = React.useMemo(
    () =>
      new Map(
        (unsyncedChats || []).map(({ chatID: chatID3, reason }) => [
          chatID3,
          reason,
        ]),
      ),
    [unsyncedChats],
  );
  let { setUserMemories } = useUserMemories();
  let [, callback] = useDeletedMemoryIDs([]);
  let ref = React.useRef({});
  let [flag12, setFlag12] = React.useState(false);
  let [flag13, setFlag13] = React.useState(false);
  let [initialGithubUrl, setInitialGithubUrl] = React.useState(null);
  let [flag14, setFlag14] = React.useState(false);
  let list = (0, NextRouter.useRouter)();
  let query = list.query;
  let [data2, setData2] = React.useState(null);
  let [flag15, setFlag15] = React.useState(false);
  let { registerHandler, unsubscribe } = ((...args) =>
    chatWorkspaceHandler(...args))();
  let { isDarkMode, setThemeMode } = Theme("system");
  let {
    user,
    loadUser,
    cloudTokenPayload,
    loadCloudSyncTokenFromCookie,
    logout,
  } = useHostedUser();
  let text2 = cloudTokenPayload?.user
    ? `${cloudTokenPayload.user.id}:${cloudTokenPayload.iat}`
    : null;
  let [enabledPluginsMap5, setEnabledPluginsMap5] = useEnabledPluginsMap5({});
  let [activatePlugins2, setActivatePlugins2] = useActivatePlugins2(true);
  let [flag18, setFlag18] = React.useState(false);
  let [chatsLoaded, setChatsLoaded] = React.useState(false);
  let [chatUniqeTags2, setChatUniqeTags2] = useChatUniqeTags2([]);
  let [flag19, setFlag19] = React.useState(false);
  let [flag20, setFlag20] = React.useState(false);
  let [flag21, setFlag21] = React.useState(false);
  let [isOpen, setIsOpen] = React.useState(false);
  let [plugin, setPlugin] = React.useState(null);
  let [flag22, setFlag22] = React.useState(false);
  let [extensionURLs] = useExtensionURLs([]);
  let [state2, setState2] = React.useState(null);
  let value8 = React.useCallback(
    (value) => setState2(value ? "security" : null),
    [],
  );
  let [autoArchiveOldChats] = useAutoArchiveOldChats("");
  let [autoDeleteArchivedChats] = useAutoDeleteArchivedChats("");
  let [isOpen2, setIsOpen2] = React.useState(false);
  let [remindBackupDone2] = useRemindBackupDone2(false);
  let [flag23, setFlag23] = React.useState(false);
  let [shouldScrollToMessage, setShouldScrollToMessage] = React.useState("");
  let [syncInitiatedOnDevice, setSyncInitiatedOnDevice] =
    useSyncInitiatedOnDevice(false);
  let [value9] = React.useState(() => !!syncStats?.lastSyncAt);
  let [flag24, setFlag24] = React.useState(false);
  let isMissing = !!(
    serverHostConfig.managed &&
    user &&
    "anonymous" !== user.externalUserID
  );
  let isOpen3 = isMissing && !!cloudTokenPayload?.user && !value9 && !flag24;
  let [text3, setText3] = React.useState("");
  let [character, setCharacter] = React.useState(null);
  let [value10] = UserCharactersHook(null);
  let items2 = React.useMemo(
    () => hostConfig.systemCharacters || [],
    [hostConfig.systemCharacters],
  );
  let [currentTab, setCurrentTab] = React.useState("chat");
  let [isOpen4, setIsOpen4] = React.useState(false);
  let [isOpen5, setIsOpen5] = React.useState(false);
  let [isOpen6, setIsOpen6] = React.useState(false);
  let [isOpen7, setIsOpen7] = React.useState(false);
  let [sentFirstMessage2, setSentFirstMessage2] = useSentFirstMessage2(false);
  let [isOpen8, setIsOpen8] = React.useState(false);
  let [isOpen9, setIsOpen9] = React.useState(false);
  let [currentOpenProjectSettingsPopup, setCurrentOpenProjectSettingsPopup] =
    React.useState(null);
  let [chatID2, setChatID2] = React.useState(null);
  let findCharacterByID = React.useCallback(
    (value) =>
      [...(value10 || []), ...(items2 || [])].find((item) => item.id === value),
    [value10, items2],
  );
  let [state3, setState3] = React.useState(
    query?.agent ? findCharacterByID(query.agent) : null,
  );
  let [viewArchivedChats, setViewArchivedChats] = React.useState(false);
  let [showFirstMsgTooltip, setShowFirstMsgTooltip] = React.useState(false);
  let [flag25, setFlag25] = React.useState(false);
  let [isOpen10, setIsOpen10] = React.useState(false);
  let [initialChatSystemMessage, setInitialChatSystemMessage] =
    React.useState("");
  let [isOpen11, setIsOpen11] = React.useState(false);
  let [isOpen12, setIsOpen12] = React.useState(false);
  let [state4, setState4] = React.useState(null);
  const {
    callback10,
    callback11,
    callback15,
    callback16,
    callback19,
    callback21,
    callback3,
    callback4,
    callback5,
    callback7,
    callback8,
    callback9,
    handleNewChatRequested,
    isMissing2,
    isOpen13,
    value12,
    value13,
    value14,
    value15,
    value16,
    value17,
    value18,
  } = useChatWorkspaceHandleNewChatRequested2({
    autoArchiveOldChats,
    autoDeleteArchivedChats,
    callback,
    chatControllersRef,
    chatID,
    chatStoreRef,
    cloudTokenPayload,
    currentTab,
    extensionURLs,
    findCharacterByID,
    flag22,
    getChatController,
    hasValidActiveProvider,
    hostConfig,
    initialChatIdRef,
    isDarkMode,
    isMissing,
    lastOpenedChatID,
    lastVerifiedToken,
    licenseKey4,
    licensePayload,
    licenseVerified,
    list,
    loadUser,
    query,
    ref,
    registerHandler,
    remindBackupDone2,
    reopenPreviousChat,
    requiresManagedProvider,
    scheduleSync,
    serverHostConfig,
    setActivatePlugins2,
    setChatID,
    setChatUniqeTags2,
    setChats,
    setChatsLoaded,
    setCurrentTab,
    setDefaultEdittingIndex,
    setDeletedChatIDs,
    setEnabledPluginsMap5,
    setFlag,
    setFlag13,
    setFlag14,
    setFlag15,
    setFlag19,
    setFlag2,
    setFlag20,
    setFlag22,
    setFlag23,
    setFlag24,
    setFlag3,
    setHostConfig,
    setInitialGithubUrl,
    setIsOpen10,
    setIsOpen12,
    setIsOpen2,
    setIsOpen8,
    setIsOpen9,
    setLastOpenedChatID,
    setLastVerifiedToken,
    setLicenseError,
    setLicenseKey4,
    setLicensePayload,
    setLicenseVerified,
    setSentFirstMessage2,
    setShouldScrollToMessage,
    setShowFirstMsgTooltip,
    setShowNotification,
    setState3,
    setState4,
    setText,
    setThemeMode,
    setUserMemories,
    setViewArchivedChats,
    state3,
    syncEventRef,
    syncInitiatedOnDevice,
    unsubscribe,
    user,
    value9,
    viewArchivedChats,
  });
  const {
    value19,
    value20,
    value21,
    value22,
    value23,
    value24,
    value25,
    value26,
    value27,
    value28,
  } = useChatWorkspacePart({
    callback11,
    callback21,
    callback3,
    callback4,
    chatID,
    chatStoreRef,
    chats,
    flag12,
    handleNewChatRequested,
    ref,
    scheduleSync,
    setFlag12,
    setFlag18,
    setIsOpen10,
  });
  const {
    handleExportChats,
    handleOpenManageSharedLinks,
    helper,
    isChatFeatureEnabledResult,
    value29,
    value30,
    value31,
    value32,
    value33,
    value34,
    value36,
    value37,
  } = useChatWorkspaceHandleExportChats({
    callback15,
    callback16,
    callback3,
    callback8,
    chatStoreRef,
    count2,
    hostConfig,
    items2,
    lastVerifiedToken,
    licensePayload,
    licenseVerified,
    scheduleSync,
    serverHostConfig,
    setChatID2,
    setCount,
    setCount2,
    setFlag10,
    setFlag25,
    setFlag5,
    setFlag6,
    setFlag8,
    setInitialType,
    setIsOpen,
    setPlugin,
    text3,
  });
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
          <span className="inline-flex items-center justify-center gap-2">
            <Trans id="cQKduU" />
          </span>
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
          <Stack space="2" fullWidth className="text-black">
            <Stack textSize="sm" weight="semibold">
              {hostConfig.externalAuthError?.message}
            </Stack>
            {hostConfig.externalAuthError?.endpoint ? (
              <Stack
                layout="row"
                align="center"
                justify="start"
                gap="2"
                textSize="xs"
                weight="semibold"
                className="tracking-wide"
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
            space="2"
            padding="4"
            textAlign="center"
            className="max-w-lg mx-auto"
          >
            <div className="text-xs text-gray-500 my-4">
              <Trans id="M1bUR8" />
            </div>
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
        className="p-6 min-h-screen bg-gray-100"
      >
        <div className="font-medium text-center text-gray-700">
          <Trans id="F7-g6U" />
        </div>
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
        className="p-6 min-h-screen bg-gray-100"
      >
        <div className="font-medium text-center text-gray-700 max-w-md mx-auto">
          <Trans id="mtOkiP" />
        </div>
        <div className="font-medium text-center text-gray-700 max-w-md mx-auto">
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
        </div>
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
    <ChatRuntimeContextProvider value={value37}>
      <InitialContextErrorDialogView
        findCharacterByID={findCharacterByID}
        userCharactersLoaded={null !== value10}
        onInitialSystemMessageLoaded={setInitialChatSystemMessage}
        onNewChatRequested={handleNewChatRequested}
      />
      <noscript>
        <DescriptionIntroView />
      </noscript>
      {renderWorkspaceLayout({
        hostConfig,
        showNotification,
        m: text,
        currentTab,
        aF: isChatFeatureEnabledResult,
        c: flag,
        s6: handleNewChatRequested,
        s3: callback8,
        chatID,
        ex: setFlag7,
        so: setIsOpen7,
        tD: setState2,
        z: setFlag2,
        licensePayload,
        ss: setIsOpen4,
        sn: setIsOpen5,
        hasValidActiveProvider,
        az: value36,
        tU: value8,
        chats,
        eH: value2,
        aE: value31,
        aU: value34,
        chatsLoaded,
        a_: value28,
        s8: callback10,
        aN: value26,
        aC: value27,
        s9: callback9,
        aj: value21,
        av: value22,
        ai: value17,
        s7: value14,
        ap: callback21,
        ak: value25,
        globalLoading,
        ay: value24,
        aP: handleExportChats,
        eM: setFlag9,
        licenseVerified,
        setCurrentOpenProjectSettingsPopup,
        aA: value30,
        s$: isMissing2,
        viewArchivedChats,
        setViewArchivedChats,
        cloudTokenPayload,
        aw: value23,
        sv: findCharacterByID,
        e6: flag15,
        a: chatStoreRef,
        t: serverHostConfig,
        shouldScrollToMessage,
        sw: state3,
        al: value18,
        lastVerifiedToken,
        aM: helper,
        aL: value29,
        s5: value13,
        s4: callback7,
        r: requiresManagedProvider,
        setShowNotification,
        defaultEdittingIndex,
        user,
        eV: ref,
        ae: callback11,
        i: getChatController,
        createGenerator,
        getModelInfo,
        sJ: value12,
        n: chatControllersRef,
        b: setText,
        setGlobalLoading,
        aT: value32,
        ag: value20,
        aD: value33,
        aa: value15,
        aI: handleOpenManageSharedLinks,
        showFirstMsgTooltip,
        setShowFirstMsgTooltip,
        initialChatSystemMessage,
        sT: setIsOpen11,
        an: value16,
        setData,
        af: value19,
        setCharacter,
        G: flag4,
        K: setFlag4,
        setData2,
        tO: setFlag21,
        licenseError,
        am: callback19,
        s1: callback5,
        e2: list,
        sO: flag25,
        sS: setFlag25,
        tA: flag22,
        tP: setFlag22,
        e1: setFlag14,
        sr: setIsOpen6,
        q: setFlag3,
        I: flag2,
        B: flag3,
        et: flag6,
        es: setFlag6,
        V: flag5,
        Y: setFlag5,
        initialType,
        Q: count,
        data2,
        eh: flag7,
        data,
        eP: flag10,
        eE: setFlag10,
        eL: flag9,
        t4: setText3,
        eO: flag8,
        eS: setFlag8,
        initialGithubUrl,
        e0: flag14,
        setInitialGithubUrl,
        tl: text2,
        eJ: flag13,
        eZ: setFlag13,
        eT: flag11,
        eU: setFlag11,
        tm: flag18,
        th: setFlag18,
        t_: flag21,
      })}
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
        <CloseModalButton
          setIsOpen12={setIsOpen12}
          setState4={setState4}
          state4={state4}
        />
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
            handleOpenManageSharedLinks();
          }}
          showManageSharedLinks={!!handleOpenManageSharedLinks}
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
        <Text as="h2" scale="xl" weight="bold" layout="center">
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
          className="sm:flex-row"
        >
          <div className="sm:w-1/2">
            <CloudLoginPrivacyLink />
          </div>
          <Stack
            layout="row"
            align="center"
            justify="center"
            padding="4"
            className="sm:w-1/2"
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
          handleNewChatRequested({
            character: value,
          })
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
        onOpenManageSharedLinks={handleOpenManageSharedLinks}
      />
      <UnsyncedChatsDialog
        open={isOpen10}
        setOpen={setIsOpen10}
        onChatSelected={(event) => {
          callback8("chat");
          callback21(event);
        }}
        onExportChats={handleExportChats}
      />
      <KbWelcomeDialogView
        open={isOpen11}
        setOpen={setIsOpen11}
        onGotoKBClicked={() => callback8("files")}
      />
      <SyncErrorDialogView
        onOpenSync={() => {
          setFlag7(true);
        }}
      />
      {requiresManagedProvider ? (
        <AdminSessionExpiredDialogView
          open={isOpen13}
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
