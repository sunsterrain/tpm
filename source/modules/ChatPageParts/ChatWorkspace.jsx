import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import { renderWorkspaceLayout } from "./ChatWorkspaceViews/WorkspaceLayout.jsx";
import {
  chatControllers,
  useLastOpenedChatID,
  useReopenPreviousChat,
  useLicenseKey4,
  useDeletedChatIDs,
  useLastVerifiedToken,
  useDeletedMemoryIDs,
  defineProperties,
  spreadValues,
  exitIntentSettings,
  getOwnPropertyDescriptors,
  runContextualHandler,
  jsCookie,
  isMobileDevice,
  createDebouncedTrigger,
  removeActivityListeners,
  addActivityListeners,
  isDesktopDevice,
  useEnabledPluginsMap5,
  useActivatePlugins2,
  useChatUniqeTags2,
  useExtensionURLs,
  useAutoArchiveOldChats,
  useAutoDeleteArchivedChats,
  useRemindBackupDone2,
  useSyncInitiatedOnDevice,
  useSentFirstMessage2,
  p$,
  useResetOpenAIProxyAt,
  useCurrentCompletionEndpoint,
  INSTALL_SKILL_PARAM,
  parseGithubSkillUrl,
  PENDING_INSTALL_SKILL_URL_KEY,
  setPendingInstallSkillUrl,
  ToolboxSection4,
  initializePaddle,
  getOrAssignAbVariant,
  AB_LANDING_CTA_KEY,
  LocalizationApi,
  ReloadAfterDelay,
  DescriptionIntroView,
  ShareChatDialogView,
  KbWelcomeDialogView,
  TipSlot,
} from "../ChatPage.jsx";
import { CloudLoginForm } from "../account/CloudLoginForm.jsx";
import { CloudIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { ProviderSettings } from "../ProviderSettings.jsx";
import { AppDialog } from "../Dialog.jsx";
import { ChatRuntimeContextProvider } from "../chat/ChatRuntimeContext.jsx";
import { isMfaRequirementBannerState } from "../account/AccountSecuritySection.jsx";
import {
  resolveStoredLocale,
  detectBrowserLocale,
  syncSiteLocaleCookie,
} from "../LocaleCookie.jsx";
import { getBillingEnvironment } from "../state/RuntimeEnvironment.jsx";
import { isOwnAppUrl } from "../state/RuntimeEnvironment.jsx";
import { OPENAI_COMPLETION_ENDPOINTS } from "../state/ApplicationConstants.jsx";
import { purgeExpiredClientCache } from "../state/ClientCache.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { captureAttributionFromUrl } from "../Localization.jsx";
import { getLocalStorage, getAppStorage } from "../Storage.jsx";
import { AsyncPriorityQueue } from "../state/AsyncPriorityQueue.jsx";
import { fetchPresignedBlob } from "../attachments/PresignedResourceFetch.jsx";
import { getBlobPresignTokens } from "../attachments/SyncBlobPresigning.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { deleteBlob, getBlob, saveBlob } from "../ChatStorage.jsx";
import {
  collectLocalBlobAttachments,
  listMessageEntries,
  collectSyncedBlobs,
} from "../ChatStorage.jsx";
import { handleStore2, upsertMemory } from "../agents/MemoryCommandRuntime.jsx";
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
import {
  createShortId,
  DEFAULT_SIDEBAR_COLOR_HUE,
  hueToColor,
  getHueBackgroundColor,
  normalizeChats,
  haveChatsChanged,
  uniqueTagsByName,
  cloneValue,
  uploadChatFile,
  createSyncExecutor,
  isInIframe,
  parseChatHash,
  verifyLicenseToken,
  handleKeyAsNewDevice,
  shareTypes,
  IS_TYPINGMIND_MAC_APP,
  hasPlanFeature,
  isChatFeatureEnabled,
} from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { captureException, setUser } from "@sentry/browser";
import JsCookieJsCookie from "js-cookie";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { Trans } from "@lingui/react";
import { format } from "date-fns";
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
import { SmallText } from "../components/text/Text.jsx";
import { ExportCopyJsonButton } from "../components/buttons/ExportCopyJsonButton.jsx";
import { RowCentered2 } from "../components/layout/Row.jsx";
import { PrimaryButtonLarge } from "../components/buttons/PrimaryButtons.jsx";
import { SetappContinueWithoutModelsButton } from "../components/buttons/SetappContinueWithoutModelsButton.jsx";
import { EmbedOpenPopupButton } from "../components/buttons/EmbedOpenPopupButton.jsx";
import { EmbedOpenTabButton } from "../components/buttons/EmbedOpenTabButton.jsx";
import { NavBuyButton } from "../components/buttons/NavBuyButton.jsx";
import { CenteredHeading } from "../components/text/Headings.jsx";
import { UnderlineLink } from "../components/links/Links.jsx";
export function ChatWorkspace({ fatalError = false }) {
  let serverHostConfig = useServerHostConfig(),
    initialChatIdRef = React.useRef(createShortId()),
    chatStoreRef = React.useRef(chatStorage),
    chatControllersRef = React.useRef(chatControllers),
    getChatController = (value) =>
      chatControllersRef.current.has(value)
        ? chatControllersRef.current
        : chatStoreRef.current,
    requiresManagedProvider =
      serverHostConfig.managed && !serverHostConfig.allowUserAPIKey,
    { hasValidActiveProvider } = ProviderSettingsHook(),
    { createGenerator } = useGenerator(),
    { getModelInfo } = InstalledModelsHook(),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [lastOpenedChatID, setLastOpenedChatID] = useLastOpenedChatID(),
    [reopenPreviousChat] = useReopenPreviousChat(false),
    [chatID, setChatID] = React.useState(initialChatIdRef.current),
    [chats, setChats] = React.useState([]),
    [licenseKey4, setLicenseKey4] = useLicenseKey4(""),
    [licenseVerified, setLicenseVerified] = React.useState(
      (!!serverHostConfig.managed && !!serverHostConfig.licenseToken) || null,
    ),
    [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false),
    [flag4, setFlag4] = React.useState(false),
    [flag5, setFlag5] = React.useState(false),
    [initialType, setInitialType] = React.useState(null),
    [count, setCount] = React.useState(0),
    [flag6, setFlag6] = React.useState(false),
    [count2, setCount2] = React.useState(0),
    [hostConfig, setHostConfig] = React.useState(
      serverHostConfig || {
        hosted: false,
      },
    ),
    [showNotification, setShowNotification] = React.useState(false),
    [licensePayload, setLicensePayload] = React.useState(null),
    [licenseError, setLicenseError] = React.useState(null),
    [flag7, setFlag7] = React.useState(false),
    [data, setData] = React.useState(null),
    [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]),
    [defaultEdittingIndex, setDefaultEdittingIndex] = React.useState(-1),
    [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null),
    [flag8, setFlag8] = React.useState(false),
    [flag9, setFlag9] = React.useState(false),
    [globalLoading, setGlobalLoading] = React.useState({});
  ScreenWakeLockAndIcon(Object.keys(globalLoading).length > 0);
  let [flag10, setFlag10] = React.useState(false),
    [flag11, setFlag11] = React.useState(false),
    { scheduleSync, syncEventRef, syncDetails, syncStats } = useSession(),
    unsyncedChats = syncDetails?.unsyncedChats,
    value2 = React.useMemo(
      () =>
        new Map(
          (unsyncedChats || []).map(({ chatID: chatID3, reason }) => [
            chatID3,
            reason,
          ]),
        ),
      [unsyncedChats],
    ),
    { setUserMemories } = useUserMemories(),
    [, callback] = useDeletedMemoryIDs([]),
    ref = React.useRef({}),
    [flag12, setFlag12] = React.useState(false),
    [flag13, setFlag13] = React.useState(false),
    [initialGithubUrl, setInitialGithubUrl] = React.useState(null),
    [flag14, setFlag14] = React.useState(false),
    list = (0, NextRouter.useRouter)(),
    query = list.query,
    [data2, setData2] = React.useState(null),
    [flag15, setFlag15] = React.useState(false),
    { registerHandler, unsubscribe } = (function (value = {}) {
      let definePropertiesResult = defineProperties(
          spreadValues({}, exitIntentSettings),
          getOwnPropertyDescriptors({
            cookie: spreadValues(
              spreadValues({}, exitIntentSettings.cookie),
              value?.cookie,
            ),
            desktop: spreadValues(
              spreadValues({}, exitIntentSettings.desktop),
              value?.desktop,
            ),
            mobile: spreadValues(
              spreadValues({}, exitIntentSettings.mobile),
              value?.mobile,
            ),
          }),
        ),
        [state, setState] = React.useState(definePropertiesResult),
        [flag16, setFlag16] = React.useState(false),
        [flag17, setFlag17] = React.useState(false),
        current = React.useRef([]).current,
        ref2 = React.useRef(false),
        { mobile, desktop, cookie } = state;
      ref2.current = flag17 || flag16;
      let handleMouseleave = React.useCallback(() => {
          if (!ref2.current) {
            setFlag16(true);
            current
              .filter((item) => {
                var items, context;
                return (
                  (null == (items = item.context)
                    ? void 0
                    : items.filter(
                        (item2) =>
                          "onDesktop" !== item2 && "onMobile" !== item2,
                      ).length) === 0 ||
                  (null == (context = item.context)
                    ? void 0
                    : context.includes("onTrigger"))
                );
              })
              .forEach(runContextualHandler);
          }
        }, []),
        value3 = React.useCallback(() => {
          jsCookie.set(cookie.key, "true", {
            expires: cookie.daysToExpire,
            sameSite: "Strict",
          });
          current
            .filter((item) => {
              var context;
              return null == (context = item.context)
                ? void 0
                : context.includes("onUnsubscribe");
            })
            .forEach(runContextualHandler);
          setFlag17(true);
        }, [cookie?.key]),
        callback2 = React.useCallback(() => {
          jsCookie.remove(cookie?.key, {
            sameSite: "Strict",
          });
          window.onbeforeunload = null;
          setFlag16(false);
          setFlag17(false);
        }, [cookie?.key]),
        value4 = React.useCallback(() => {
          callback2();
          setState(definePropertiesResult);
        }, []),
        value5 = React.useCallback((value6) => {
          let found = current.find((item) => item.id === value6.id),
            definePropertiesResult2 = defineProperties(
              spreadValues({}, value6),
              getOwnPropertyDescriptors({
                context: value6?.context || [],
              }),
            );
          if (found) {
            current[current.indexOf(found)] = definePropertiesResult2;
            return;
          }
          current.push(definePropertiesResult2);
        }, []),
        value7 = React.useCallback(
          (value6 = exitIntentSettings) => {
            callback2();
            setState((previousState) =>
              defineProperties(
                spreadValues(
                  spreadValues({}, previousState || {}),
                  value6 || {},
                ),
                getOwnPropertyDescriptors({
                  cookie: spreadValues(
                    spreadValues({}, previousState?.cookie || {}),
                    value6?.cookie || {},
                  ),
                  desktop: spreadValues(
                    spreadValues({}, previousState?.desktop || {}),
                    value6?.desktop || {},
                  ),
                  mobile: spreadValues(
                    spreadValues({}, previousState?.mobile || {}),
                    value6?.mobile || {},
                  ),
                }),
              ),
            );
          },
          [state],
        );
      React.useEffect(() => {
        setFlag17("true" === jsCookie.get(cookie.key));
      }, []);
      React.useEffect(() => {
        if (isMobileDevice()) {
          let { execute, abort } = createDebouncedTrigger(
            handleMouseleave,
            1e3 * mobile?.delayInSecondsToTrigger,
          );
          return ref2.current
            ? void removeActivityListeners(execute)
            : (isMobileDevice() &&
                mobile?.triggerOnIdle &&
                (removeActivityListeners(execute),
                addActivityListeners(execute)),
              () => {
                abort();
                removeActivityListeners(execute);
              });
        }
        if (isDesktopDevice()) {
          let { execute, abort } = createDebouncedTrigger(
            handleMouseleave,
            1e3 * desktop?.delayInSecondsToTrigger,
          );
          null != desktop &&
            desktop.triggerOnIdle &&
            addActivityListeners(execute);
          null != desktop &&
            desktop.triggerOnMouseLeave &&
            document.body.addEventListener("mouseleave", handleMouseleave);
          null != desktop &&
            desktop.useBeforeUnload &&
            (window.onbeforeunload = () => {
              if (!ref2.current) {
                handleMouseleave();
                return "";
              }
            });
          return () => {
            abort();
            removeActivityListeners(execute);
            document.body.removeEventListener("mouseleave", handleMouseleave);
          };
        }
      });
      return {
        settings: state,
        resetState: callback2,
        isTriggered: flag16,
        unsubscribe: value3,
        resetSettings: value4,
        updateSettings: value7,
        isUnsubscribed: flag17,
        registerHandler: value5,
        willBeTriggered: !(flag17 || flag16),
      };
    })(),
    { isDarkMode, setThemeMode } = Theme("system"),
    {
      user,
      loadUser,
      cloudTokenPayload,
      loadCloudSyncTokenFromCookie,
      logout,
    } = useHostedUser(),
    text2 = cloudTokenPayload?.user
      ? `${cloudTokenPayload.user.id}:${cloudTokenPayload.iat}`
      : null,
    [enabledPluginsMap5, setEnabledPluginsMap5] = useEnabledPluginsMap5({}),
    [activatePlugins2, setActivatePlugins2] = useActivatePlugins2(true),
    [flag18, setFlag18] = React.useState(false),
    [chatsLoaded, setChatsLoaded] = React.useState(false),
    [chatUniqeTags2, setChatUniqeTags2] = useChatUniqeTags2([]),
    [flag19, setFlag19] = React.useState(false),
    [flag20, setFlag20] = React.useState(false),
    [flag21, setFlag21] = React.useState(false),
    [isOpen, setIsOpen] = React.useState(false),
    [plugin, setPlugin] = React.useState(null),
    [flag22, setFlag22] = React.useState(false),
    [extensionURLs] = useExtensionURLs([]),
    [state2, setState2] = React.useState(null),
    value8 = React.useCallback(
      (value) => setState2(value ? "security" : null),
      [],
    ),
    [autoArchiveOldChats] = useAutoArchiveOldChats(""),
    [autoDeleteArchivedChats] = useAutoDeleteArchivedChats(""),
    [isOpen2, setIsOpen2] = React.useState(false),
    [remindBackupDone2] = useRemindBackupDone2(false),
    [flag23, setFlag23] = React.useState(false),
    [shouldScrollToMessage, setShouldScrollToMessage] = React.useState(""),
    [syncInitiatedOnDevice, setSyncInitiatedOnDevice] =
      useSyncInitiatedOnDevice(false),
    [value9] = React.useState(() => !!syncStats?.lastSyncAt),
    [flag24, setFlag24] = React.useState(false),
    isMissing = !!(
      serverHostConfig.managed &&
      user &&
      "anonymous" !== user.externalUserID
    ),
    isOpen3 = isMissing && !!cloudTokenPayload?.user && !value9 && !flag24,
    [text3, setText3] = React.useState(""),
    [character, setCharacter] = React.useState(null),
    [value10] = UserCharactersHook(null),
    items2 = React.useMemo(
      () => hostConfig.systemCharacters || [],
      [hostConfig.systemCharacters],
    ),
    [currentTab, setCurrentTab] = React.useState("chat"),
    [isOpen4, setIsOpen4] = React.useState(false),
    [isOpen5, setIsOpen5] = React.useState(false),
    [isOpen6, setIsOpen6] = React.useState(false),
    [isOpen7, setIsOpen7] = React.useState(false),
    [sentFirstMessage2, setSentFirstMessage2] = useSentFirstMessage2(false),
    [isOpen8, setIsOpen8] = React.useState(false),
    [isOpen9, setIsOpen9] = React.useState(false),
    [currentOpenProjectSettingsPopup, setCurrentOpenProjectSettingsPopup] =
      React.useState(null),
    [chatID2, setChatID2] = React.useState(null),
    findCharacterByID = React.useCallback(
      (value) =>
        [...(value10 || []), ...(items2 || [])].find(
          (item) => item.id === value,
        ),
      [value10, items2],
    ),
    [state3, setState3] = React.useState(
      query?.agent ? findCharacterByID(query.agent) : null,
    ),
    [viewArchivedChats, setViewArchivedChats] = React.useState(false),
    [showFirstMsgTooltip, setShowFirstMsgTooltip] = React.useState(false),
    [flag25, setFlag25] = React.useState(false),
    [isOpen10, setIsOpen10] = React.useState(false),
    [initialChatSystemMessage, setInitialChatSystemMessage] =
      React.useState(""),
    [isOpen11, setIsOpen11] = React.useState(false),
    [isOpen12, setIsOpen12] = React.useState(false),
    [state4, setState4] = React.useState(null),
    [value11] = p$(DEFAULT_SIDEBAR_COLOR_HUE),
    [resetOpenAIProxyAt, setResetOpenAIProxyAt] = useResetOpenAIProxyAt(0),
    [currentCompletionEndpoint, setCurrentCompletionEndpoint] =
      useCurrentCompletionEndpoint(
        "https://api.openai.com/v1/chat/completions",
      ),
    [isOpen13, setIsOpen13] = React.useState(false),
    isMissing2 =
      !flag22 &&
      (hostConfig.hosted
        ? hostConfig.requireLicenseKey
        : false === licenseVerified),
    sidebarColorHue = Number.isInteger(hostConfig?.sidebarColorHue)
      ? hostConfig?.sidebarColorHue
      : value11,
    value12 = React.useCallback(
      ({ action, memory } = {}) => {
        if (memory?.id) {
          "delete" === action && callback((items) => [...items, memory.id]);
          setUserMemories((previousUserMemories) =>
            "delete" === action
              ? handleStore2({
                  store: previousUserMemories,
                  id: memory.id,
                }).store
              : upsertMemory({
                  store: previousUserMemories,
                  memory,
                }).store,
          );
          scheduleSync();
        }
      },
      [setUserMemories, callback, scheduleSync],
    ),
    record = React.useMemo(
      () => ({
        "--sidebar-menu-color": hueToColor({
          hue: sidebarColorHue,
          level: 17,
          saturation: 49,
        }),
        "--sidebar-color": hueToColor({
          hue: sidebarColorHue,
          level: 5,
          saturation: 76,
        }),
        "--popup-color": hueToColor({
          hue: sidebarColorHue,
          level: isDarkMode ? 20 : 5,
        }),
        "--workspace-color": hueToColor({
          hue: sidebarColorHue,
          level: 18,
          saturation: 29,
        }),
        "--main-dark-color": "#1b1d21",
        "--main-dark-popup-color": "#1A1C1F",
        "--brand-color": getHueBackgroundColor({
          hue: sidebarColorHue,
        }),
      }),
      [sidebarColorHue, isDarkMode],
    ),
    ref3 = React.useRef(() => {}),
    callback3 = React.useCallback((value) => {
      if (value) {
        setChats((previousChats) =>
          previousChats.map((previousChat) => {
            let valueEntry = value[previousChat.id];
            if (!valueEntry) return previousChat;
            let value3 = normalizeChats([valueEntry])[0];
            return {
              ...previousChat,
              ...value3,
            };
          }),
        );
        window.localStorage.setItem(
          "TM_crossTabLastSynced",
          new Date().getTime(),
        );
      }
    }, []),
    callback4 = React.useCallback(
      async (items, value = true) => {
        callback3(
          await chatStoreRef.current.bulkUpdateChatFields(
            items.reduce((accumulator, item) => {
              accumulator[item] = {
                archivedAt: value ? new Date() : null,
                syncedAt: null,
              };
              return accumulator;
            }, {}),
          ),
        );
        scheduleSync();
      },
      [callback3, scheduleSync, chatStoreRef],
    ),
    callback5 = React.useCallback(
      async ({ withArchived = viewArchivedChats } = {}) => {
        try {
          let value = await chatStoreRef.current.getAllChats({
              withArchived,
            }),
            flag16 = false;
          setChats((previousChats) =>
            haveChatsChanged(previousChats, value)
              ? ((flag16 = true), value)
              : previousChats,
          );
          setChatsLoaded(true);
          flag16 && setChatUniqeTags2(uniqueTagsByName(value));
          return value;
        } catch (error) {
          captureException(error, {
            extra: {
              source: "load-chat-error",
            },
          });
          console.error("load chat error", error);
        }
      },
      [setChatUniqeTags2, viewArchivedChats],
    ),
    callback6 = React.useCallback(() => {
      let value = JsCookieJsCookie.get("typingmindcloud_token");
      licenseVerified &&
        hasValidActiveProvider &&
        !remindBackupDone2 &&
        !value &&
        callback14();
    }, [licenseVerified, remindBackupDone2, hasValidActiveProvider]),
    value13 = React.useCallback(async (value) => {
      initialChatIdRef.current = createShortId();
      await chatControllersRef.current.addChats([
        {
          id: value,
          messages: [],
          attachmentRegistry: {},
        },
      ]);
    }, []),
    callback7 = React.useCallback(
      async (value) => {
        initialChatIdRef.current = createShortId();
        setSentFirstMessage2(true);
        await chatStoreRef.current.addChats([value]);
        await callback5();
        setViewArchivedChats(false);
        value.title && setText(value.title);
        window.location.hash.startsWith("#chat=") ||
          (window.location.hash = "#chat=" + value.id);
        callback6();
      },
      [callback6, setText, setSentFirstMessage2, callback5],
    ),
    callback8 = (currentTab2) => {
      setCurrentTab(currentTab2);
      if ("chat" === currentTab2)
        window.history.replaceState(void 0, void 0, window.location.pathname);
      else {
        window.history.replaceState(void 0, void 0, "#" + currentTab2);
        setViewArchivedChats(false);
      }
    },
    handleNewChatRequested = React.useCallback(
      async ({ clonedChat, defaultEditting, character: character2 } = {}) => {
        let current = initialChatIdRef.current;
        if (clonedChat) {
          if (clonedChat.newID) {
            current = clonedChat.newID;
            delete clonedChat.newID;
          } else current = createShortId();
          defaultEditting
            ? setDefaultEdittingIndex(clonedChat.messages.length - 1)
            : setDefaultEdittingIndex(-1);
          setText(clonedChat.chatTitle);
          await callback7({
            ...clonedChat,
            id: current,
            createdAt: new Date(),
          });
        } else {
          setText("");
          setDefaultEdittingIndex(-1);
        }
        callback8("chat");
        setChatID(current);
        setLastOpenedChatID(current);
        setState3(character2);
        window.history.replaceState(void 0, void 0, "#chat=" + current);
        setTimeout(() => {
          window.document.getElementById("chat-input-textbox")?.focus();
        }, 100);
        return current;
      },
      [callback7, setLastOpenedChatID],
    ),
    value14 = React.useCallback(
      (value) => {
        let shortId = createShortId(),
          characterByID = findCharacterByID?.(value.settings?.assignedAgentID);
        handleNewChatRequested({
          clonedChat: {
            newID: shortId,
            folderID: value.id,
            messages: [],
            preview: i18n._({
              id: "hIQkLb",
            }),
            createdAt: new Date(),
            updatedAt: new Date(),
            syncedAt: null,
            ...(characterByID
              ? {
                  character: {
                    id: characterByID.id,
                    title: characterByID.title,
                    avatarURL: characterByID.avatarURL,
                  },
                }
              : {}),
          },
        });
      },
      [handleNewChatRequested, findCharacterByID],
    ),
    callback9 = React.useCallback(
      async (items) => {
        await chatStoreRef.current.getChatsByIDs(items).then((result) => {
          result.forEach((item) => {
            collectLocalBlobAttachments(item).forEach((item2) =>
              deleteBlob(item2.localBlobID),
            );
          });
        });
        await chatStoreRef.current.deleteChatsByIDs(items);
        setDeletedChatIDs((previousDeletedChatIDs) => [
          ...previousDeletedChatIDs,
          ...items,
        ]);
        await callback5();
        setChatID((previousChatID) => {
          items.includes(previousChatID) && handleNewChatRequested();
          return previousChatID;
        });
        scheduleSync();
      },
      [callback5, scheduleSync, setDeletedChatIDs, handleNewChatRequested],
    ),
    callback10 = React.useCallback(
      async (value) => {
        callback4(value, true);
      },
      [callback4],
    ),
    callback11 = React.useCallback(
      async (value, value3) => {
        let chatController = getChatController(value),
          value4 = await chatController.bulkUpdateChatFields({
            [value]: value3,
          });
        if (!(chatController === chatControllersRef.current)) {
          callback3(value4);
          scheduleSync();
        }
        return value4;
      },
      [callback3, scheduleSync],
    ),
    callback12 = React.useCallback(
      async (value) => {
        let ErrorResult,
          cloneValueResult = cloneValue(value),
          id = value.id || value.chatID;
        listMessageEntries(cloneValueResult).forEach((item) => {
          item.uuid = uuidv4();
          item.createdAt = new Date();
          item.updatedAt = void 0;
        });
        cloneValueResult = {
          ...cloneValueResult,
          chatID: null,
          createdAt: new Date(),
          updatedAt: new Date(),
          syncedAt: null,
          syncMetadata: void 0,
          tokenUsage: null,
        };
        let localBlobAttachments =
            collectLocalBlobAttachments(cloneValueResult),
          items = await Promise.all(
            localBlobAttachments.map(async (localBlobAttachment) => {
              let blob = await getBlob(localBlobAttachment.localBlobID);
              if (!blob)
                throw Error(
                  `Local blob not found while forking chat, blobID: ${localBlobAttachment.localBlobID}, chatID: ${id}`,
                );
              return {
                blobInfo: localBlobAttachment,
                fileBlob: blob,
                id: uuidv4(),
              };
            }),
          );
        for (let { blobInfo, id: id2 } of items)
          for (let item of [blobInfo.path, blobInfo.duplicateBlobPath].filter(
            Boolean,
          ))
            if (
              !ObjectPathPatcher({
                object: cloneValueResult,
                path: item,
                patch: (value3) => ({
                  metadata: {
                    ...value3.metadata,
                    localBlobID: id2,
                  },
                }),
              })
            )
              throw Error(
                `Content not found for the local blob source in chat data, blob path: ${item}, chatID: ${id}`,
              );
        let items3 = [...items],
          syncedBlobs = collectSyncedBlobs(cloneValueResult),
          set = new Set(
            syncedBlobs.filter(
              (syncedBlob) =>
                new URL(syncedBlob.url).origin !== window.location.origin,
            ),
          ),
          map = new Map(
            (await getBlobPresignTokens([...set])).map((item) => [
              item.blobID,
              item.url,
            ]),
          );
        for (let syncedBlob of syncedBlobs) {
          let url = set.has(syncedBlob)
            ? map.get(syncedBlob.blobID)
            : syncedBlob.url;
          if (!url) throw Error(`Failed to access blob URL: ${syncedBlob.url}`);
          let presignedBlob = await fetchPresignedBlob(url);
          if (!presignedBlob)
            throw Error(`Failed to clone blob from URL: ${syncedBlob.url}`);
          items3.push({
            blobInfo: syncedBlob,
            fileBlob: presignedBlob,
            id: uuidv4(),
          });
        }
        if (!requiresManagedProvider) {
          items3.forEach(({ blobInfo, id: id2 }) => {
            if (
              !ObjectPathPatcher({
                object: cloneValueResult,
                path: blobInfo.path,
                patch: (value3) => ({
                  metadata: {
                    ...value3.metadata,
                    localBlobID: id2,
                  },
                  sync: null,
                }),
              })
            )
              throw Error(
                `Content not found for the blob source in chat data, blob path: ${blobInfo.path}, chatID: ${id} `,
              );
          });
          await Promise.all(
            items3.map(({ id: id2, fileBlob }) =>
              saveBlob({
                id: id2,
                blob: fileBlob,
              }),
            ),
          );
          return cloneValueResult;
        }
        let asyncPriorityQueue = new AsyncPriorityQueue({
          concurrency: 2,
        });
        asyncPriorityQueue.on("error", (value3) => {
          console.error("Failed to upload forked chats attachments:", value3);
          ErrorResult = Error("Failed to upload forked chats attachments");
        });
        items3.forEach(({ blobInfo, fileBlob }) => {
          asyncPriorityQueue.add(async () => {
            let file = new File(
              [fileBlob],
              blobInfo.metadata?.name || `file_${blobInfo.blobID}_cloned`,
              {
                type: fileBlob.type,
              },
            );
            if (!file.size)
              throw Error(
                `Found empty file while forking chat: ${blobInfo.metadata?.name || blobInfo.blobID}`,
              );
            let { blobURL, errorMessage, blobID } = await uploadChatFile({
              file: file,
            });
            if (errorMessage) throw Error(errorMessage);
            let options = {
              at: new Date(),
              blobID,
              url: blobURL,
            };
            for (let item of [blobInfo.path, blobInfo.duplicateBlobPath].filter(
              Boolean,
            ))
              if (
                !ObjectPathPatcher({
                  object: cloneValueResult,
                  path: item,
                  patch: (value3) => ({
                    metadata: {
                      ...value3.metadata,
                      localBlobID: void 0,
                    },
                    sync: options,
                  }),
                })
              )
                throw Error(
                  `Content not found for the blob source in chat data, blob path: ${item}, chatID: ${id} `,
                );
          });
        });
        await asyncPriorityQueue.onIdle();
        if (ErrorResult) throw ErrorResult;
        return cloneValueResult;
      },
      [requiresManagedProvider],
    ),
    value15 = React.useCallback(
      async (
        value,
        { defaultEditting, responseID, responseMessageIndex } = {},
      ) => {
        let setTimeoutResult;
        if (chatID)
          try {
            let value3 = await chatStoreRef.current.getChatData(chatID);
            if (!value3) return;
            setTimeoutResult = setTimeout(() => {
              setIsOpen12(true);
            }, 150);
            let found = value3.messages[value]?.responses?.find(
              (value4) => value4.id === responseID,
            );
            if (responseID && !found)
              throw Error("Multi-model response not found while forking chat");
            let items = responseID
                ? [
                    ...value3.messages.slice(0, value),
                    ...found.messages.slice(0, responseMessageIndex + 1),
                  ]
                : value3.messages.slice(0, value + 1),
              callback12Result = await callback12({
                ...value3,
                messages: items,
              });
            handleNewChatRequested({
              clonedChat: callback12Result,
              defaultEditting,
            });
            setIsOpen12(false);
          } catch (error) {
            console.error("Fork chat error:", error);
            captureException(error, {
              extra: {
                source: "fork-chat-error",
                chatID,
              },
            });
            setState4(error);
            setIsOpen12(true);
          } finally {
            clearTimeout(setTimeoutResult);
          }
      },
      [chatID, handleNewChatRequested, callback12],
    ),
    value16 = React.useCallback(
      async (value) => {
        let setTimeoutResult;
        try {
          setTimeoutResult = setTimeout(() => {
            setIsOpen12(true);
          }, 150);
          let chatTitle =
              value.chatTitle ||
              i18n._({
                id: "q2-WzE",
              }),
            callback12Result = await callback12({
              ...value,
              chatTitle: i18n._({
                id: "gxplCC",
                values: {
                  restoredChatTitle: chatTitle,
                },
              }),
              createdAt: new Date(),
              updatedAt: new Date(),
              syncedAt: null,
            });
          handleNewChatRequested({
            clonedChat: callback12Result,
          });
          setIsOpen12(false);
        } catch (error) {
          console.error("Restore chat error:", error);
          captureException(error, {
            extra: {
              source: "restore-chat-error",
              chatID,
            },
          });
          setState4(error);
          setIsOpen12(true);
        } finally {
          clearTimeout(setTimeoutResult);
        }
      },
      [chatID, handleNewChatRequested, callback12],
    ),
    value17 = React.useCallback(
      async (value) => {
        try {
          let value3 = await chatStoreRef.current.getChatData(value);
          if (!value3) return;
          let chatTitle =
              value3.chatTitle ||
              i18n._({
                id: "q2-WzE",
              }),
            callback12Result = await callback12({
              ...value3,
              chatTitle: i18n._({
                id: "Z9ZxYR",
                values: {
                  duplicatedChatTitle: chatTitle,
                },
              }),
            });
          await handleNewChatRequested({
            clonedChat: callback12Result,
          });
        } catch (error) {
          console.error("Duplicate chat error:", error);
          captureException(error, {
            extra: {
              source: "duplicate-chat-error",
              chatID: value,
            },
          });
          setState4(error);
          setIsOpen12(true);
        }
      },
      [handleNewChatRequested, callback12],
    );
  MountEffectHook(() => {
    let { exec, returnValues } = createSyncExecutor(),
      options =
        isMissing && !value9
          ? {
              debounceMs: 200,
            }
          : void 0,
      callback2 = async () => {
        if (!hostConfig.hosted && !hostConfig.firstParty)
          try {
            let response = await fetch("/config.json"),
              data3 = await response.json();
            setHostConfig({
              hosted: data3.hosted,
              brand: data3.brand,
              tagline: data3.tagline,
              logoURL: data3.logoURL,
            });
          } catch (error) {
            console.error(error);
          }
      };
    async function callback13() {
      if (!autoArchiveOldChats && !autoDeleteArchivedChats) return;
      let items = await chatStoreRef.current.getAllChats({
        withArchived: true,
      });
      autoArchiveOldChats &&
        callback10(
          items
            .filter(
              (item) =>
                !!item.createdAt &&
                !item.archivedAt &&
                !item.favoritedAt &&
                !item.folderID &&
                !item.tags?.length &&
                new Date().getTime() - new Date(item.updatedAt).getTime() >
                  36e5 * Number(autoArchiveOldChats),
            )
            .map((item) => item.id),
        );
      autoDeleteArchivedChats &&
        callback9(
          items
            .filter(
              (item) =>
                !!item.archivedAt &&
                new Date().getTime() - new Date(item.archivedAt).getTime() >
                  36e5 * Number(autoDeleteArchivedChats),
            )
            .map((item) => item.id),
        );
    }
    exec(
      () =>
        void (
          serverHostConfig?.defaultDarkTheme &&
          !getLocalStorage().getItem("TM_useThemeMode") &&
          setThemeMode("dark")
        ),
    );
    exec(
      () =>
        void (
          (query?.import_character || query?.character) &&
          setIsOpen8(true)
        ),
    );
    exec(() => void (query?.import_plugin && setFlag13(true)));
    exec(() => {
      let initialGithubUrl2, isMissing3;
      initialGithubUrl2 = (() => {
        let uRL = new URL(window.location.href);
        if (!uRL.searchParams.has(INSTALL_SKILL_PARAM)) {
          let value = (() => {
            try {
              return parseGithubSkillUrl(
                window.sessionStorage.getItem(PENDING_INSTALL_SKILL_URL_KEY),
              );
            } catch {
              return null;
            }
          })();
          setPendingInstallSkillUrl(null);
          return value;
        }
        let githubSkillUrl = parseGithubSkillUrl(
          uRL.searchParams.get(INSTALL_SKILL_PARAM),
        );
        uRL.searchParams.delete(INSTALL_SKILL_PARAM);
        window.history.replaceState(window.history.state, document.title, uRL);
        setPendingInstallSkillUrl(null);
        return githubSkillUrl;
      })();
      isMissing3 = !serverHostConfig?.managed && !serverHostConfig?.hosted;
      return void (
        initialGithubUrl2 &&
        isMissing3 &&
        setInitialGithubUrl(initialGithubUrl2)
      );
    });
    exec(
      () =>
        void (new URLSearchParams(window.location.search).get("safe_mode")
          ? console.log("Safe mode enabled. Skip loading extensions.")
          : extensionURLs?.length &&
            extensionURLs.forEach((extensionURL) => {
              let element = document.createElement("script");
              element.src = extensionURL;
              element.async = true;
              element.setAttribute("type", "text/javascript");
              console.debug("Loading extension", extensionURL);
              document.body.appendChild(element);
            })),
    );
    exec(
      () =>
        void (
          serverHostConfig?.plugins?.some((value) => value.turnedOnByDefault) &&
          (setActivatePlugins2(true),
          setEnabledPluginsMap5((previousEnabledPluginsMap5 = {}) => ({
            ...previousEnabledPluginsMap5,
            ...Object.fromEntries(
              serverHostConfig.plugins
                .filter((plugin2) => {
                  let matches =
                    void 0 === previousEnabledPluginsMap5[plugin2.id];
                  return plugin2.turnedOnByDefault && matches;
                })
                .map((item) => [
                  item.id,
                  {
                    enabled: true,
                  },
                ]),
            ),
          })))
        ),
    );
    exec(() =>
      (function () {
        if (isInIframe())
          if ("function" == typeof window.document.hasStorageAccess)
            window.document.hasStorageAccess().then(
              function (result) {
                setFlag19(!result);
              },
              function (value) {
                setFlag19(true);
              },
            );
          else
            try {
              document.cookie = "testcookie=1";
              let value = document.cookie.includes("testcookie=1");
              document.cookie =
                "testcookie=1; expires=Thu, 01 Jan 1970 00:00:00 GMT";
              setFlag19(!value);
            } catch (error) {
              setFlag19(true);
            }
      })(),
    );
    exec(() => {
      let captureAttributionFromUrlResult = captureAttributionFromUrl();
      captureAttributionFromUrlResult &&
        trackVercelEvent("marketing-arrival", captureAttributionFromUrlResult);
    });
    exec(
      () =>
        void (
          "http:" === window.location.protocol &&
          "localhost" !== window.location.hostname &&
          window.location.hostname !==
            SharedEnvironment.sharedEnv.NEXT_PUBLIC_LOCAL_HOSTNAME &&
          setFlag20(true)
        ),
    );
    exec(() => void (callback15() && setShowFirstMsgTooltip(true)));
    exec(
      () =>
        void (
          serverHostConfig?.managed &&
          serverHostConfig?.licenseToken &&
          setTimeout(() => {
            callback17(serverHostConfig?.licenseToken);
          }, 100)
        ),
    );
    exec(() => {
      let value;
      value = (event) => {
        "TM_crossTabLastSynced" === event.key && callback5();
      };
      window.addEventListener("storage", value);
      return () => {
        window.removeEventListener("storage", value);
      };
    });
    exec(
      () =>
        void (
          "#pricing" === window.location.hash &&
          (setFlag2(true), (window.location.hash = ""))
        ),
    );
    exec(
      () =>
        void (callback5()
          .then(() => callback13())
          .then(() => {
            setFlag(true);
          })
          .catch((error) => {
            captureException(error, {
              extra: {
                source: "load-main-app-error",
              },
            });
            console.error("load main app error", error);
            setFlag(true);
          }),
        callback2(),
        setTimeout(() => {
          setFlag(true);
        }, 2e3)),
    );
    exec(
      () =>
        void (!("serviceWorker" in navigator)
          ? console.log("Service worker not supported")
          : window.navigator.serviceWorker
              .register("/sw.js", {
                scope: ".",
              })
              .then(
                function (result) {
                  console.log(
                    "Service Worker registration successful with scope: ",
                    result.scope,
                  );
                },
                function (value) {
                  console.log("Service Worker registration failed: ", value);
                },
              )),
    );
    exec(
      () =>
        void (serverHostConfig?.managed !== true ||
        serverHostConfig?.requireLicenseKey
          ? callback19(licenseKey4)
          : callback18()),
    );
    exec(() => scheduleSync(options));
    exec(() =>
      (function () {
        let value = JsCookieJsCookie.get("typingmindcloud_token");
        if (value) {
          let orgID;
          try {
            orgID = (0, ToolboxSection4.f)(value).orgID;
          } catch (error) {
            console.error(error);
          }
          if (orgID) return;
          window.__STOP_LANDING_PAGE = true;
          scheduleSync(options);
        }
      })(),
    );
    exec(() => {
      let value;
      value = () => {
        if ("visible" === document.visibilityState) {
          setShowNotification(false);
          scheduleSync();
          callback20();
        }
      };
      window.document.addEventListener("visibilitychange", value);
      return () => {
        window.document.removeEventListener("visibilitychange", value);
      };
    });
    exec(
      () =>
        void (
          !window.location.hash.startsWith("#chat=") &&
          reopenPreviousChat &&
          lastOpenedChatID &&
          (setChatID(lastOpenedChatID),
          (window.location.hash = "#chat=" + lastOpenedChatID))
        ),
    );
    exec(() => {
      let value;
      value = async () => {
        setIsOpen10(true);
      };
      window.addEventListener("open-unsynced-chats", value);
      return () => {
        window.removeEventListener("open-unsynced-chats", value);
      };
    });
    exec(() => void chatStoreRef.current.cleanupZombieBlobs());
    exec(() => {
      purgeExpiredClientCache();
    });
    exec(() => {
      let value;
      value = async () => {
        let chatHash = parseChatHash(window.location.href);
        if (chatHash?.chatId) {
          let value3 = await chatStoreRef.current.getChatData(chatHash.chatId);
          value3 &&
            callback21(value3, void 0, {
              replaceURL: false,
            });
        }
      };
      window.addEventListener("hashchange", value, false);
      return () => {
        window.removeEventListener("hashchange", value, false);
      };
    });
    exec(
      () =>
        void (
          resetOpenAIProxyAt &&
          Date.now() > resetOpenAIProxyAt &&
          (setCurrentCompletionEndpoint(OPENAI_COMPLETION_ENDPOINTS[0]),
          setResetOpenAIProxyAt(0))
        ),
    );
    exec(
      () =>
        void (
          isOwnAppUrl(window.location.origin) &&
          initializePaddle({
            environment: getBillingEnvironment(),
            token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
          })
        ),
    );
    return () => {
      returnValues.forEach((returnValue) => returnValue());
    };
  });
  React.useEffect(() => {
    let current, value, value3, value4, value5;
    current = syncEventRef.current;
    value = () => {
      syncInitiatedOnDevice || callback15() || setFlag23(true);
    };
    value3 = ({ chatsChanged = true } = {}) => {
      let callback2 = () => {
        setFlag23(false);
        setFlag24(true);
      };
      chatsChanged ? callback5().then(callback2) : callback2();
      ref3.current();
      current.off("syncStarted", value);
    };
    value4 = (value6) => {
      let value7 = ref.current[value6];
      value7 && value7.reloadMessages();
    };
    value5 = (value6) => {
      ref.current[value6]?.reloadChatAttachmentRegistry();
    };
    current.on("syncStarted", value);
    current.on("syncCompleted", value3);
    current.on("syncChatUpdated", value4);
    current.on("syncChatAttachmentRegistryUpdated", value5);
    return () => {
      current.off("syncStarted", value);
      current.off("syncCompleted", value3);
      current.off("syncChatUpdated", value4);
      current.off("syncChatAttachmentRegistryUpdated", value5);
    };
  }, [callback5, syncEventRef, syncInitiatedOnDevice]);
  React.useEffect(() => {
    if (!hostConfig.loginRequired && query.agent && !state3) {
      let { agent, ...value } = query,
        characterByID = findCharacterByID(agent);
      if (characterByID) {
        setState3(characterByID);
        list.replace({
          pathname: list.pathname,
          query: {
            ...value,
          },
        });
      }
    }
  }, [query, state3, findCharacterByID, list, hostConfig.loginRequired]);
  React.useEffect(() => {
    Object.entries(record).forEach(([value, value3]) => {
      document.body.style.setProperty(value, value3);
    });
  }, [record]);
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentTab]);
  React.useEffect(() => {
    isDarkMode
      ? document.documentElement.classList.add("dark")
      : document.documentElement.classList.remove("dark");
  }, [isDarkMode]);
  React.useEffect(() => {
    null !== licenseVerified &&
      (licenseVerified || hostConfig?.managed
        ? unsubscribe()
        : registerHandler({
            id: "openModal",
            handler: () => {
              !window.document.getElementById("headlessui-portal-root") &&
                (licenseVerified || hostConfig?.managed
                  ? unsubscribe()
                  : isOwnAppUrl(window.location.origin) && setIsOpen9(true));
            },
          }));
  }, [licenseVerified, hostConfig, registerHandler, unsubscribe]);
  let callback14 = () => {
    [
      "https://setapp.typingcloud.com",
      "https://www.typingmind.com",
      "http://localhost:8151",
    ].includes(window.location.origin) && setIsOpen2(true);
  };
  React.useEffect(() => {
    if (hostConfig.managed || hostConfig.hosted) return void setFlag14(true);
    if (null !== licenseVerified) {
      if (true === licenseVerified) return void setFlag14(true);
      setTimeout(() => {
        let uRLSearchParams = new URLSearchParams(window.location.search);
        if (
          uRLSearchParams.get("thankyou") ||
          uRLSearchParams.get("paddle_transaction_id") ||
          "#thankyou" === window.location.hash ||
          window.__STOP_LANDING_PAGE
        )
          return void setFlag14(true);
        if ("#show-license" === window.location.hash) {
          setFlag14(true);
          setFlag3(true);
        } else {
          let callback2 = () => {
            let orAssignAbVariant = getOrAssignAbVariant(AB_LANDING_CTA_KEY);
            setFlag22(true);
            trackVercelEvent("show-landing-page", {
              [AB_LANDING_CTA_KEY]: orAssignAbVariant,
            });
          };
          if (!(isOwnAppUrl(window.location.origin) && !resolveStoredLocale()))
            return void callback2();
          let detectBrowserLocaleResult = detectBrowserLocale();
          syncSiteLocaleCookie(detectBrowserLocaleResult);
          if (detectBrowserLocaleResult === i18n.locale)
            return void callback2();
          (0, LocalizationApi.f)(detectBrowserLocaleResult)
            .then(() => {
              document.documentElement.setAttribute("lang", i18n.locale);
            })
            .finally(callback2);
        }
      }, 500);
    }
  }, [hostConfig, licenseVerified]);
  let value18 = React.useCallback(
      async (value) => await chatStoreRef.current.getChatData(value),
      [],
    ),
    callback15 = () =>
      !!new URLSearchParams(window.location.search).get("send-first-message"),
    callback16 = React.useCallback(() => {
      let { "send-first-message": value, ...value3 } = list.query;
      list.push(
        {
          pathname: list.pathname,
          query: value3,
        },
        void 0,
        {
          shallow: true,
        },
      );
    }, [list]),
    callback17 = async (lastVerifiedToken2) => {
      setLastVerifiedToken(lastVerifiedToken2);
      setLicensePayload(await verifyLicenseToken(lastVerifiedToken2));
    },
    callback18 = React.useCallback(async () => {
      if (
        serverHostConfig?.managed === true &&
        !serverHostConfig?.requireLicenseKey &&
        user &&
        "anonymous" === user.externalUserID
      )
        return void setLicenseVerified(true);
      if (!lastVerifiedToken && !serverHostConfig?.licenseToken) {
        setLicenseVerified(false);
        setLicensePayload(null);
        return;
      }
      try {
        let licensePayload2 = await verifyLicenseToken(
          serverHostConfig?.licenseToken || lastVerifiedToken,
        );
        setLicensePayload(licensePayload2);
        setLicenseVerified(true);
        if (
          serverHostConfig?.managed === true &&
          !serverHostConfig?.requireLicenseKey &&
          user &&
          !serverHostConfig.licenseToken
        ) {
          let exp = licensePayload2?.payload?.exp;
          if (exp) {
            let value = Math.floor((exp - Date.now() / 1e3) / 86400);
            console.warn(
              `License verification failed. Current expiration date: ${value} days. `,
            );
            value < 3 && setFlag15(true);
          }
        }
      } catch (error) {
        console.error("verifyLastSavedToken failed:", error);
        setLicenseVerified(false);
        setLicensePayload(null);
        serverHostConfig?.managed !== true ||
          serverHostConfig?.requireLicenseKey ||
          !user ||
          serverHostConfig.licenseToken ||
          setFlag15(true);
      }
    }, [
      lastVerifiedToken,
      setLicenseVerified,
      setLicensePayload,
      serverHostConfig,
      user,
      setFlag15,
    ]),
    callback19 = React.useCallback(
      async (licenseKey42) => {
        if (!licenseKey42) {
          setLicenseVerified(false);
          setLicensePayload(null);
          return;
        }
        try {
          let handleKeyAsNewDeviceResult = await handleKeyAsNewDevice({
            key: licenseKey42,
          });
          if (
            handleKeyAsNewDeviceResult.status >= 500 ||
            429 === handleKeyAsNewDeviceResult.status
          )
            return void (await callback18());
          if (handleKeyAsNewDeviceResult.status >= 400) {
            let data3 = await handleKeyAsNewDeviceResult.json();
            setLicenseError(data3);
            if (data3.limitReached) {
              setLicenseVerified(false);
              setLicensePayload(null);
              setTimeout(() => {
                setFlag3(true);
              }, 1e3);
            } else if (data3.deviceUnlinked) {
              setLicenseVerified(false);
              setLicensePayload(null);
              setLastVerifiedToken("");
              setTimeout(() => {
                setFlag3(true);
                setLicenseKey4("");
                getAppStorage().del("INSTANCE_ID");
              }, 1e3);
            } else {
              console.error(data3);
              await callback18();
            }
            return;
          }
          if (!handleKeyAsNewDeviceResult.ok) {
            console.error(handleKeyAsNewDeviceResult);
            await callback18();
            return;
          }
          let data4 = await handleKeyAsNewDeviceResult.json();
          try {
            let licensePayload2 = await verifyLicenseToken(data4.token);
            data4.instanceID &&
              (await getAppStorage().set("INSTANCE_ID", data4.instanceID));
            setLastVerifiedToken(data4.token);
            setLicensePayload(licensePayload2);
          } catch (error) {
            console.error(error);
            setLicenseVerified(false);
            return;
          }
          setLicenseKey4(licenseKey42);
          setLicenseError(null);
          setLicenseVerified(true);
          return true;
        } catch (error) {
          console.error(error);
          await callback18();
        }
      },
      [
        setLicenseVerified,
        setLicenseError,
        setLicensePayload,
        setLicenseKey4,
        setLastVerifiedToken,
        callback18,
      ],
    ),
    ref4 = React.useRef(Date.now());
  React.useEffect(() => {
    if (
      (serverHostConfig?.managed === true &&
        !serverHostConfig?.requireLicenseKey) ||
      !licenseKey4
    )
      return;
    let interval = () => {
        ref4.current = Date.now();
        callback19(licenseKey4);
      },
      setIntervalResult = setInterval(interval, 36e5),
      handleVisibilitychange = () => {
        let amount = Date.now() - ref4.current;
        "visible" === document.visibilityState && amount >= 6e5 && interval();
      };
    document.addEventListener("visibilitychange", handleVisibilitychange);
    return () => {
      clearInterval(setIntervalResult);
      document.removeEventListener("visibilitychange", handleVisibilitychange);
    };
  }, [
    licenseKey4,
    callback19,
    serverHostConfig?.managed,
    serverHostConfig?.requireLicenseKey,
  ]);
  React.useEffect(() => {
    ref3.current = () => {
      !lastVerifiedToken && licenseKey4 && callback19(licenseKey4);
    };
  }, [lastVerifiedToken, licenseKey4, callback19]);
  React.useEffect(() => {
    let record2 = {};
    cloudTokenPayload?.user?.id && (record2.id = cloudTokenPayload.user.id);
    licensePayload?.payload?.licenseID &&
      (record2.licenseID = licensePayload.payload.licenseID);
    Object.keys(record2).length && setUser(record2);
  }, [licensePayload, cloudTokenPayload]);
  React.useEffect(() => {
    requiresManagedProvider &&
      cloudTokenPayload?.user &&
      !user &&
      setIsOpen13(true);
  }, [requiresManagedProvider, cloudTokenPayload, user]);
  let callback20 = async () => {
      requiresManagedProvider &&
        user &&
        ((await loadUser()) || window.location.reload());
    },
    callback21 = React.useCallback(
      (value, value3, { replaceURL = true } = {}) => {
        replaceURL &&
          window.history.replaceState(value3, void 0, "#chat=" + value.id);
        setChatID(value.id);
        setCurrentTab("chat");
        setLastOpenedChatID(value.id);
        setText(value.title);
        setDefaultEdittingIndex(-1);
        value3?.search && setShouldScrollToMessage(Date.now());
      },
      [
        setChatID,
        setLastOpenedChatID,
        setText,
        setDefaultEdittingIndex,
        setShouldScrollToMessage,
      ],
    ),
    value19 = React.useCallback(
      async (value) => {
        let value3 = await chatStoreRef.current.getChatData(chatID);
        if (value3?.folderID && !value3.messages?.length) {
          await callback11(value3.id, {
            character: {
              id: value.id,
              title: value.title,
              avatarURL: value.avatarURL,
            },
            chatParams: null,
            updatedAt: new Date(),
            syncedAt: null,
          });
          callback21({
            id: value3.id,
            title: value3.chatTitle,
          });
        } else
          handleNewChatRequested({
            character: value,
          });
      },
      [chatID, handleNewChatRequested, callback11, callback21],
    );
  React.useEffect(() => {
    if (
      chats.length &&
      !flag12 &&
      (setFlag12(true), window.location.hash.startsWith("#chat="))
    ) {
      let { chatId } = parseChatHash(window.location.href),
        found = chats.find((chat) => chat.id === chatId);
      found &&
        callback21(found, void 0, {
          replaceURL: false,
        });
    }
  }, [chats, flag12, callback21]);
  let value20 = React.useCallback(() => {
      setFlag18(true);
    }, []),
    value21 = React.useCallback(
      async (value, value3) => {
        let value4 = ref.current[value];
        value4
          ? value4?.updateChatTitle(value3)
          : callback11(value, {
              chatTitle: value3,
              syncedAt: null,
            });
      },
      [callback11],
    ),
    value22 = React.useCallback(
      async (value, value3) => {
        callback3(
          await chatStoreRef.current.bulkUpdateChatFields({
            [value]: {
              tags: value3,
              syncedAt: null,
            },
          }),
        );
        scheduleSync();
      },
      [scheduleSync, callback3],
    ),
    value23 = React.useCallback(() => {
      setIsOpen10(true);
    }, []),
    value24 = React.useCallback(() => {
      setFlag18(true);
    }, []),
    value25 = React.useCallback(
      async (value) => {
        let id = value.id;
        callback3(
          await chatStoreRef.current.bulkUpdateChatFields({
            [id]: {
              favoritedAt: value.favoritedAt ? null : new Date(),
              syncedAt: null,
            },
          }),
        );
        scheduleSync();
      },
      [scheduleSync, callback3],
    ),
    value26 = React.useCallback(
      async (value) => {
        callback4([value], false);
      },
      [callback4],
    ),
    value27 = React.useCallback(
      async (value) => {
        callback4(value, false);
      },
      [callback4],
    ),
    value28 = React.useCallback(
      async (value) => {
        callback4([value], true);
      },
      [callback4],
    ),
    callback22 = React.useCallback(() => {
      let value = Math.floor((Date.now() - count2) / 1e3);
      if (false === licenseVerified && value > 120) {
        setFlag6(true);
        setCount2(Date.now());
      }
    }, [count2, licenseVerified]),
    value29 = React.useCallback(
      (value) => {
        value > 3 && callback22();
        if (callback15() && value > 0) {
          setFlag25(true);
          callback16();
        }
      },
      [callback16, callback22],
    ),
    helper = () => {
      setFlag8(true);
    },
    handleOpenManageSharedLinks = (value) => {
      let value3 = Object.values(shareTypes).includes(value);
      setInitialType(value3 ? value : null);
      value3 && setCount((previousCount) => previousCount + 1);
      setFlag5(true);
    },
    value30 = React.useCallback((chatID22) => {
      setChatID2(chatID22);
    }, []),
    handleExportChats = React.useCallback(
      async (value) => {
        let value3 = {
          data: {
            chats: await chatStoreRef.current.getChatsByIDs(value),
          },
        };
        if (IS_TYPINGMIND_MAC_APP) {
          let value4 = i18n._({
            id: "N1xAiY",
          });
          try {
            toast((value5) => (
              <div className="flex items-center justify-between gap-2 text-red-500 font-semibold">
                <SmallText>
                  <Trans id="p6dT0Z" />
                </SmallText>
                <ExportCopyJsonButton
                  onClick={() => {
                    navigator.clipboard.writeText(JSON.stringify(value3));
                    toast.dismiss(value5.id);
                    toast.success(value4);
                  }}
                >
                  <Trans id="kjMqSj" />
                </ExportCopyJsonButton>
              </div>
            ));
          } catch (error) {
            toast.error(
              i18n._({
                id: "txJZaW",
              }),
            );
          }
        } else {
          let date = new Date(),
            text4 =
              serverHostConfig?.displayBrand === "TypingMind" ||
              serverHostConfig?.displayBrand === "Typing Mind"
                ? "_typingmind"
                : serverHostConfig?.subdomain
                  ? "_" + serverHostConfig?.subdomain
                  : "",
            text5 = `${format(date, "yyyyMMdd_HHmmss")}${text4}_chats.json`,
            blob = new Blob([JSON.stringify(value3)], {
              type: "application/json",
            }),
            objectUrl = URL.createObjectURL(blob),
            element = document.createElement("a");
          element.setAttribute("href", objectUrl);
          element.setAttribute("download", text5);
          document.body.appendChild(element);
          element.click();
          element.remove();
          URL.revokeObjectURL(objectUrl);
        }
      },
      [serverHostConfig],
    ),
    value31 = React.useCallback(
      async (value, value3) =>
        await chatStoreRef.current.searchChats(value, value3),
      [],
    ),
    value32 = React.useCallback(() => {
      setFlag10(true);
    }, []),
    value33 = React.useCallback((plugin2) => {
      if (plugin2) {
        setIsOpen(true);
        setPlugin(plugin2);
      } else callback8("plugins");
    }, []),
    value34 = React.useCallback(
      async (items, value) => {
        callback3(
          await chatStoreRef.current.bulkUpdateChatFields(
            items.reduce((accumulator, item) => {
              accumulator[item] = {
                folderID: value,
                updatedAt: new Date(),
                syncedAt: null,
              };
              return accumulator;
            }, {}),
          ),
        );
        scheduleSync();
      },
      [scheduleSync, callback3],
    ),
    value35 = React.useCallback(
      (value) => !!hostConfig.managed || hasPlanFeature(value, licensePayload),
      [licensePayload, hostConfig],
    ),
    value36 = hostConfig.defaultCharacterID
      ? items2.find((item) => item.id === hostConfig.defaultCharacterID)
      : void 0,
    isChatFeatureEnabledResult = isChatFeatureEnabled(
      "showWorkspaceBar",
      hostConfig.chatFeatures,
    ),
    value37 = React.useMemo(
      () => ({
        serverHostConfig,
        licensePayload,
        userCanUse: value35,
        lastVerifiedToken,
        userDataStoreRef: chatStoreRef,
        decryptPassword: text3,
      }),
      [serverHostConfig, licensePayload, value35, lastVerifiedToken, text3],
    );
  if (fatalError) return <ReloadAfterDelay />;
  if (hostConfig.externalAuthError) {
    let type =
      hostConfig.externalAuthConfig?.type ||
      i18n._({
        id: "rtir7c",
      });
    return (
      <div className="flex items-center justify-center p-4 min-h-screen bg-[#f2edeb] flex-col gap-2">
        {hostConfig.externalAuthConfig?.type === "setapp" ? (
          <RowCentered2>
            <img src="/assets/setapp-logo-vector.svg" className="h-48" />
          </RowCentered2>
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
          <div className="w-full space-y-2 text-black">
            <div className="font-semibold text-sm">
              {hostConfig.externalAuthError?.message}
            </div>
            {hostConfig.externalAuthError?.endpoint ? (
              <div className="text-xs font-semibold tracking-wide flex items-center justify-start gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                </div>
                <div>
                  {hostConfig.externalAuthError?.endpoint}
                  {" ("}
                  {hostConfig.externalAuthError?.status})
                </div>
              </div>
            ) : null}
            <pre className="bg-gray-200 font-mono overflow-auto max-h-[200px] text-xs p-2">
              {hostConfig.externalAuthError?.reason}
            </pre>
          </div>
        </details>
        {hostConfig.externalAuthConfig?.type === "setapp" ? (
          <div className="p-4 text-center max-w-lg mx-auto space-y-2">
            <div className="text-xs text-gray-500 my-4">
              <Trans id="M1bUR8" />
            </div>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <PrimaryButtonLarge
                data-element-id="setapp-reload-button"
                onClick={(event) => {
                  event.currentTarget.disabled = true;
                  setTimeout(() => {
                    window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
                      "SETAPP_FORCE_RELOAD",
                    );
                    setTimeout(() => {
                      window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
                        "SETAPP_REFRESH_TOKEN_FAILED",
                      );
                    }, 3e3);
                  }, 100);
                }}
                type="submit"
              >
                <span>
                  <Trans id="SkV4Zk" />
                </span>
              </PrimaryButtonLarge>
              <SetappContinueWithoutModelsButton
                onClick={(event) => {
                  event.currentTarget.disabled = true;
                  setTimeout(() => {
                    let uRL = new URL(window.location.href);
                    uRL.searchParams.set("fallbackAnonymous", "1");
                    window.location.href = uRL.toString();
                  }, 100);
                }}
                type="submit"
              >
                <span>
                  <Trans id="2DF-3B" />
                </span>
              </SetappContinueWithoutModelsButton>
            </div>
          </div>
        ) : null}
      </div>
    );
  }
  if (flag19)
    return (
      <div className="flex items-center justify-center p-6 min-h-screen bg-gray-100 flex-col gap-4">
        <div className="font-medium text-center text-gray-700">
          <Trans id="F7-g6U" />
        </div>
        <EmbedOpenPopupButton
          onClick={() => {
            window.open(
              window.location.href,
              "TypingMind",
              `width=${window.innerWidth},height=${window.innerHeight}`,
            );
          }}
        >
          <Trans id="EItKmT" />
        </EmbedOpenPopupButton>
        <EmbedOpenTabButton
          onClick={() => {
            window.open(window.location.href, "_blank");
          }}
        >
          <Trans id="3b_hU4" />
        </EmbedOpenTabButton>
      </div>
    );
  if (flag20) {
    let { protocol, hostname } = window.location;
    return (
      <div className="flex items-center justify-center p-6 min-h-screen bg-gray-100 flex-col gap-4">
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
      </div>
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
      <NavBuyButton
        type="button"
        id="nav-buy-button"
        onClick={() => {
          setFlag2(true);
        }}
      >
        <Trans id="nUFPp3" />
      </NavBuyButton>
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
        <div className="text-center">
          {state4 ? (
            <ReactJsxRuntime.Fragment>
              <div className="text-xl font-semibold mb-4 text-center">
                <Trans id="jlkjMY" />
              </div>
              <div>
                <Trans
                  id="ofDolX"
                  components={{
                    0: <br />,
                  }}
                />
              </div>
              <div className="mt-5 sm:mt-6">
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
              </div>
            </ReactJsxRuntime.Fragment>
          ) : (
            <ReactJsxRuntime.Fragment>
              <div className="text-xl font-semibold mb-4 text-center flex items-center justify-center gap-4">
                <LoadingSpinner />
                <span>
                  <Trans id="WG6tc6" />
                </span>
              </div>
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
        </div>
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
        <CenteredHeading>
          <Trans id="faXgrj" />
        </CenteredHeading>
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
        <div className="flex w-full items-stretch justify-center sm:flex-row flex-col">
          <div className="sm:w-1/2">
            <div className="text-white p-8 bg-gradient-to-br from-blue-700 to-blue-600 h-full relative flex items-center justify-between flex-col gap-2 sm:gap-8">
              <h2 className="text-xl font-semibold tracking-wide flex items-center justify-start gap-2">
                <CloudIcon className="w-8 h-8" />
                <span>
                  <Trans id="Ie5XDH" />
                </span>
              </h2>
              <div className="hidden sm:block">
                <div className="my-2 flex items-center justify-start gap-2">
                  <CheckCircleFilledIcon className="text-green-400" />
                  <div>
                    <Trans id="2UeFj9" />
                  </div>
                </div>
                <div className="my-2 flex items-center justify-start gap-2">
                  <CheckCircleFilledIcon className="text-green-400" />
                  <div>
                    <Trans id="bbwmyn" />
                  </div>
                </div>
                <div className="my-2 flex items-center justify-start gap-2">
                  <CheckCircleFilledIcon className="text-green-400" />
                  <div>
                    <Trans id="RQg3Qq" />
                  </div>
                </div>
                <div className="my-2 flex items-center justify-start gap-2">
                  <CheckCircleFilledIcon className="text-green-400" />
                  <div>
                    <Trans id="sW2vKi" />
                  </div>
                </div>
              </div>
              <div className="text-xs opacity-50">
                <UnderlineLink
                  data-element-id="cloud-login-privacy-link"
                  target="_blank"
                  href="/privacy"
                >
                  <Trans id="LcET2C" />
                </UnderlineLink>
                {" | "}
                <UnderlineLink
                  data-element-id="cloud-login-terms-link"
                  target="_blank"
                  href="/terms"
                >
                  <Trans id="xowcRf" />
                </UnderlineLink>
              </div>
            </div>
          </div>
          <div className="sm:w-1/2 p-4 flex items-center justify-center">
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
          </div>
        </div>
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
