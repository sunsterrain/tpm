import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import { renderWorkspaceLayout } from "./ChatWorkspaceViews/WorkspaceLayout.jsx";
import { hK, useLastOpenedChatID, useReopenPreviousChat, useLicenseKey4, useDeletedChatIDs, useLastVerifiedToken, useDeletedMemoryIDs, defineProperties, hq, hE, getOwnPropertyDescriptors, hM, h_, hS, hP, hA, hI, hL, useEnabledPluginsMap5, useActivatePlugins2, useChatUniqeTags2, useExtensionURLs, useAutoArchiveOldChats, useAutoDeleteArchivedChats, useRemindBackupDone2, useSyncInitiatedOnDevice, useSentFirstMessage2, p$, useResetOpenAIProxyAt, useCurrentCompletionEndpoint, cg, cj, cv, cw, ToolboxSection4, initializePaddle, tj, tf, LocalizationApi, ReloadAfterDelay, DescriptionIntroView, ShareChatDialogView, KbWelcomeDialogView, U } from "../ChatPage.jsx";
import { CloudLoginForm_f } from "../account/CloudLoginForm.jsx";
import { ReactIconsLargeSolidPack_h } from "../icons/ReactIconsLargeSolidPack.jsx";
import { ProviderSettings_f } from "../ProviderSettings.jsx";
import { Dialog_f } from "../Dialog.jsx";
import { ChatRuntimeContext_U } from "../chat/ChatRuntimeContext.jsx";
import { AccountSecuritySection_N } from "../account/AccountSecuritySection.jsx";
import { LocaleCookie_D, LocaleCookie_v, V as LocaleCookie_V } from "../LocaleCookie.jsx";
import { RuntimeEnvironment_V } from "../state/RuntimeEnvironment.jsx";
import { RuntimeEnvironment_m } from "../state/RuntimeEnvironment.jsx";
import { y as ApplicationConstants_y } from "../state/ApplicationConstants.jsx";
import { K as ClientCache_K } from "../state/ClientCache.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
import { f as Account_f } from "../Account.jsx";
import { Localization_p } from "../Localization.jsx";
import { Storage_o, Storage_T } from "../Storage.jsx";
import { f as AsyncPriorityQueue_f } from "../state/AsyncPriorityQueue.jsx";
import { p as PresignedResourceFetch_p } from "../attachments/PresignedResourceFetch.jsx";
import { f as SyncBlobPresigning_f } from "../attachments/SyncBlobPresigning.jsx";
import { UuidUtilities_f2 } from "../state/UuidUtilities.jsx";
import { I as ChatStorage_I, W as ChatStorage_W, y as ChatStorage_y } from "../ChatStorage.jsx";
import { O as ChatStorage_O, q as ChatStorage_q, ChatStorage_U } from "../ChatStorage.jsx";
import { handleStore2, MemoryCommandRuntime_C } from "../agents/MemoryCommandRuntime.jsx";
import { UserCharactersHook_f } from "../agents/UserCharactersHook.jsx";
import { HostedUserProvider_y } from "../account/HostedUserProvider.jsx";
import { Theme_f } from "../Theme.jsx";
import { f as Session_f } from "../Session.jsx";
import { Session_S } from "../Session.jsx";
import { ScreenWakeLockAndIcon_f } from "../state/ScreenWakeLockAndIcon.jsx";
import { InstalledModelsHook_f } from "../providers/InstalledModelsHook.jsx";
import { useGenerator } from "../ModelResponse.jsx";
import { ProviderSettingsHook_f } from "../providers/ProviderSettingsHook.jsx";
import { T as ChatStorage_T } from "../ChatStorage.jsx";
import { createShortId, zB as ChatUtilities_zB, hueToColor, f7 as ChatUtilities_f7, normalizeChats, ZI as ChatUtilities_ZI, xP as ChatUtilities_xP, cloneValue, uploadChatFile, u7 as ChatUtilities_u7, ca as ChatUtilities_ca, h7 as ChatUtilities_h7, verifyLicenseToken, handleKeyAsNewDevice, shareTypes, iy as ChatUtilities_iy, JV as ChatUtilities_JV, isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { ServerHostConfigContext_H } from "../state/ServerHostConfigContext.jsx";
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
export function ChatWorkspace({
  fatalError = false
}) {
  let serverHostConfig = ServerHostConfigContext_H(),
    initialChatIdRef = React.useRef(createShortId()),
    chatStoreRef = React.useRef(ChatStorage_T),
    chatControllersRef = React.useRef(hK),
    getChatController = e => chatControllersRef.current.has(e) ? chatControllersRef.current : chatStoreRef.current,
    requiresManagedProvider = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey,
    {
      hasValidActiveProvider
    } = ProviderSettingsHook_f(),
    {
      createGenerator
    } = useGenerator(),
    {
      getModelInfo
    } = InstalledModelsHook_f(),
    [c, u] = React.useState(false),
    [m, b] = React.useState(""),
    [lastOpenedChatID, setLastOpenedChatID] = useLastOpenedChatID(),
    [reopenPreviousChat] = useReopenPreviousChat(false),
    [chatID, setChatID] = React.useState(initialChatIdRef.current),
    [chats, setChats] = React.useState([]),
    [licenseKey4, setLicenseKey4] = useLicenseKey4(""),
    [licenseVerified, setLicenseVerified] = React.useState(!!serverHostConfig.managed && !!serverHostConfig.licenseToken || null),
    [I, z] = React.useState(false),
    [B, q] = React.useState(false),
    [G, K] = React.useState(false),
    [V, Y] = React.useState(false),
    [initialType, setInitialType] = React.useState(null),
    [Q, ee] = React.useState(0),
    [et, es] = React.useState(false),
    [ea, en] = React.useState(0),
    [hostConfig, setHostConfig] = React.useState(serverHostConfig || {
      hosted: false
    }),
    [showNotification, setShowNotification] = React.useState(false),
    [licensePayload, setLicensePayload] = React.useState(null),
    [licenseError, setLicenseError] = React.useState(null),
    [eh, ex] = React.useState(false),
    [data, setData] = React.useState(null),
    [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]),
    [defaultEdittingIndex, setDefaultEdittingIndex] = React.useState(-1),
    [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null),
    [eO, eS] = React.useState(false),
    [eL, eM] = React.useState(false),
    [globalLoading, setGlobalLoading] = React.useState({});
  ScreenWakeLockAndIcon_f(Object.keys(globalLoading).length > 0);
  let [eP, eE] = React.useState(false),
    [eT, eU] = React.useState(false),
    {
      scheduleSync,
      syncEventRef,
      syncDetails,
      syncStats
    } = Session_S(),
    eW = syncDetails?.unsyncedChats,
    eH = React.useMemo(() => new Map((eW || []).map(({
      chatID: e,
      reason
    }) => [e, reason])), [eW]),
    {
      setUserMemories
    } = Session_f(),
    [, eK] = useDeletedMemoryIDs([]),
    eV = React.useRef({}),
    [e$, eY] = React.useState(false),
    [eJ, eZ] = React.useState(false),
    [initialGithubUrl, setInitialGithubUrl] = React.useState(null),
    [e0, e1] = React.useState(false),
    e2 = (0, NextRouter.useRouter)(),
    query = e2.query,
    [data2, setData2] = React.useState(null),
    [e6, e7] = React.useState(false),
    {
      registerHandler,
      unsubscribe
    } = function (e = {}) {
      let t = defineProperties(hq({}, hE), getOwnPropertyDescriptors({
          cookie: hq(hq({}, hE.cookie), e?.cookie),
          desktop: hq(hq({}, hE.desktop), e?.desktop),
          mobile: hq(hq({}, hE.mobile), e?.mobile)
        })),
        [s, a] = React.useState(t),
        [n, i] = React.useState(false),
        [r, l] = React.useState(false),
        o = React.useRef([]).current,
        d = React.useRef(false),
        {
          mobile,
          desktop,
          cookie
        } = s;
      d.current = r || n;
      let h = React.useCallback(() => {
          d.current || (i(true), o.filter(e => {
            var t, s;
            return (null == (t = e.context) ? void 0 : t.filter(e => "onDesktop" !== e && "onMobile" !== e).length) === 0 || (null == (s = e.context) ? void 0 : s.includes("onTrigger"));
          }).forEach(hM));
        }, []),
        x = React.useCallback(() => {
          h_.set(cookie.key, "true", {
            expires: cookie.daysToExpire,
            sameSite: "Strict"
          }), o.filter(e => {
            var t;
            return null == (t = e.context) ? void 0 : t.includes("onUnsubscribe");
          }).forEach(hM), l(true);
        }, [cookie?.key]),
        p = React.useCallback(() => {
          h_.remove(cookie?.key, {
            sameSite: "Strict"
          }), window.onbeforeunload = null, i(false), l(false);
        }, [cookie?.key]),
        f = React.useCallback(() => {
          p(), a(t);
        }, []),
        g = React.useCallback(e => {
          let t = o.find(t => t.id === e.id),
            s = defineProperties(hq({}, e), getOwnPropertyDescriptors({
              context: e?.context || []
            }));
          if (t) {
            o[o.indexOf(t)] = s;
            return;
          }
          o.push(s);
        }, []),
        b = React.useCallback((e = hE) => {
          p(), a(t => defineProperties(hq(hq({}, t || {}), e || {}), getOwnPropertyDescriptors({
            cookie: hq(hq({}, t?.cookie || {}), e?.cookie || {}),
            desktop: hq(hq({}, t?.desktop || {}), e?.desktop || {}),
            mobile: hq(hq({}, t?.mobile || {}), e?.mobile || {})
          })));
        }, [s]);
      return React.useEffect(() => {
        l("true" === h_.get(cookie.key));
      }, []), React.useEffect(() => {
        if (hS()) {
          let {
            execute,
            abort
          } = hP(h, 1e3 * mobile?.delayInSecondsToTrigger);
          return d.current ? void hA(execute) : (hS() && mobile?.triggerOnIdle && (hA(execute), hI(execute)), () => {
            abort(), hA(execute);
          });
        }
        if (hL()) {
          let {
            execute,
            abort
          } = hP(h, 1e3 * desktop?.delayInSecondsToTrigger);
          return null != desktop && desktop.triggerOnIdle && hI(execute), null != desktop && desktop.triggerOnMouseLeave && document.body.addEventListener("mouseleave", h), null != desktop && desktop.useBeforeUnload && (window.onbeforeunload = () => {
            if (!d.current) return h(), "";
          }), () => {
            abort(), hA(execute), document.body.removeEventListener("mouseleave", h);
          };
        }
      }), {
        settings: s,
        resetState: p,
        isTriggered: n,
        unsubscribe: x,
        resetSettings: f,
        updateSettings: b,
        isUnsubscribed: r,
        registerHandler: g,
        willBeTriggered: !(r || n)
      };
    }(),
    {
      isDarkMode,
      setThemeMode
    } = Theme_f("system"),
    {
      user,
      loadUser,
      cloudTokenPayload,
      loadCloudSyncTokenFromCookie,
      logout
    } = HostedUserProvider_y(),
    tl = cloudTokenPayload?.user ? `${cloudTokenPayload.user.id}:${cloudTokenPayload.iat}` : null,
    [enabledPluginsMap5, setEnabledPluginsMap5] = useEnabledPluginsMap5({}),
    [activatePlugins2, setActivatePlugins2] = useActivatePlugins2(true),
    [tm, th] = React.useState(false),
    [chatsLoaded, setChatsLoaded] = React.useState(false),
    [chatUniqeTags2, setChatUniqeTags2] = useChatUniqeTags2([]),
    [ty, tk] = React.useState(false),
    [tN, tC] = React.useState(false),
    [t_, tO] = React.useState(false),
    [tS, tL] = React.useState(false),
    [plugin, setPlugin] = React.useState(null),
    [tA, tP] = React.useState(false),
    [extensionURLs] = useExtensionURLs([]),
    [tT, tD] = React.useState(null),
    tU = React.useCallback(e => tD(e ? "security" : null), []),
    [autoArchiveOldChats] = useAutoArchiveOldChats(""),
    [autoDeleteArchivedChats] = useAutoDeleteArchivedChats(""),
    [tB, tq] = React.useState(false),
    [remindBackupDone2] = useRemindBackupDone2(false),
    [tH, tG] = React.useState(false),
    [shouldScrollToMessage, setShouldScrollToMessage] = React.useState(""),
    [syncInitiatedOnDevice, setSyncInitiatedOnDevice] = useSyncInitiatedOnDevice(false),
    [tX] = React.useState(() => !!syncStats?.lastSyncAt),
    [tQ, t0] = React.useState(false),
    t1 = !!(serverHostConfig.managed && user && "anonymous" !== user.externalUserID),
    t2 = t1 && !!cloudTokenPayload?.user && !tX && !tQ,
    [t5, t4] = React.useState(""),
    [character, setCharacter] = React.useState(null),
    [t7] = UserCharactersHook_f(null),
    t9 = React.useMemo(() => hostConfig.systemCharacters || [], [hostConfig.systemCharacters]),
    [currentTab, setCurrentTab] = React.useState("chat"),
    [st, ss] = React.useState(false),
    [sa, sn] = React.useState(false),
    [si, sr] = React.useState(false),
    [sl, so] = React.useState(false),
    [sentFirstMessage2, setSentFirstMessage2] = useSentFirstMessage2(false),
    [su, sm] = React.useState(false),
    [sh, sp] = React.useState(false),
    [currentOpenProjectSettingsPopup, setCurrentOpenProjectSettingsPopup] = React.useState(null),
    [chatID2, setChatID2] = React.useState(null),
    sv = React.useCallback(e => [...(t7 || []), ...(t9 || [])].find(t => t.id === e), [t7, t9]),
    [sw, sy] = React.useState(query?.agent ? sv(query.agent) : null),
    [viewArchivedChats, setViewArchivedChats] = React.useState(false),
    [showFirstMsgTooltip, setShowFirstMsgTooltip] = React.useState(false),
    [sO, sS] = React.useState(false),
    [sM, sI] = React.useState(false),
    [initialChatSystemMessage, setInitialChatSystemMessage] = React.useState(""),
    [sE, sT] = React.useState(false),
    [sU, sR] = React.useState(false),
    [sz, sF] = React.useState(null),
    [sB] = p$(ChatUtilities_zB),
    [resetOpenAIProxyAt, setResetOpenAIProxyAt] = useResetOpenAIProxyAt(0),
    [currentCompletionEndpoint, setCurrentCompletionEndpoint] = useCurrentCompletionEndpoint("https://api.openai.com/v1/chat/completions"),
    [sK, sV] = React.useState(false),
    s$ = !tA && (hostConfig.hosted ? hostConfig.requireLicenseKey : false === licenseVerified),
    sY = Number.isInteger(hostConfig?.sidebarColorHue) ? hostConfig?.sidebarColorHue : sB,
    sJ = React.useCallback(({
      action,
      memory
    } = {}) => {
      memory?.id && ("delete" === action && eK(e => [...e, memory.id]), setUserMemories(s => "delete" === action ? handleStore2({
        store: s,
        id: memory.id
      }).store : MemoryCommandRuntime_C({
        store: s,
        memory
      }).store), scheduleSync());
    }, [setUserMemories, eK, scheduleSync]),
    sZ = React.useMemo(() => ({
      "--sidebar-menu-color": hueToColor({
        hue: sY,
        level: 17,
        saturation: 49
      }),
      "--sidebar-color": hueToColor({
        hue: sY,
        level: 5,
        saturation: 76
      }),
      "--popup-color": hueToColor({
        hue: sY,
        level: isDarkMode ? 20 : 5
      }),
      "--workspace-color": hueToColor({
        hue: sY,
        level: 18,
        saturation: 29
      }),
      "--main-dark-color": "#1b1d21",
      "--main-dark-popup-color": "#1A1C1F",
      "--brand-color": ChatUtilities_f7({
        hue: sY
      })
    }), [sY, isDarkMode]),
    sX = React.useRef(() => {}),
    sQ = React.useCallback(e => {
      e && (setChats(t => t.map(t => {
        let s = e[t.id];
        if (!s) return t;
        let a = normalizeChats([s])[0];
        return {
          ...t,
          ...a
        };
      })), window.localStorage.setItem("TM_crossTabLastSynced", new Date().getTime()));
    }, []),
    s0 = React.useCallback(async (e, t = true) => {
      sQ(await chatStoreRef.current.bulkUpdateChatFields(e.reduce((e, s) => (e[s] = {
        archivedAt: t ? new Date() : null,
        syncedAt: null
      }, e), {}))), scheduleSync();
    }, [sQ, scheduleSync, chatStoreRef]),
    s1 = React.useCallback(async ({
      withArchived = viewArchivedChats
    } = {}) => {
      try {
        let t = await chatStoreRef.current.getAllChats({
            withArchived
          }),
          s = false;
        return setChats(e => ChatUtilities_ZI(e, t) ? (s = true, t) : e), setChatsLoaded(true), s && setChatUniqeTags2(ChatUtilities_xP(t)), t;
      } catch (error) {
        captureException(error, {
          extra: {
            source: "load-chat-error"
          }
        }), console.error("load chat error", error);
      }
    }, [setChatUniqeTags2, viewArchivedChats]),
    s2 = React.useCallback(() => {
      let e = JsCookieJsCookie.get("typingmindcloud_token");
      licenseVerified && hasValidActiveProvider && !remindBackupDone2 && !e && ar();
    }, [licenseVerified, remindBackupDone2, hasValidActiveProvider]),
    s5 = React.useCallback(async e => {
      initialChatIdRef.current = createShortId(), await chatControllersRef.current.addChats([{
        id: e,
        messages: [],
        attachmentRegistry: {}
      }]);
    }, []),
    s4 = React.useCallback(async e => {
      initialChatIdRef.current = createShortId(), setSentFirstMessage2(true), await chatStoreRef.current.addChats([e]), await s1(), setViewArchivedChats(false), e.title && b(e.title), window.location.hash.startsWith("#chat=") || (window.location.hash = "#chat=" + e.id), s2();
    }, [s2, b, setSentFirstMessage2, s1]),
    s3 = e => {
      setCurrentTab(e), "chat" === e ? window.history.replaceState(void 0, void 0, window.location.pathname) : (window.history.replaceState(void 0, void 0, "#" + e), setViewArchivedChats(false));
    },
    s6 = React.useCallback(async ({
      clonedChat,
      defaultEditting,
      character: a
    } = {}) => {
      let n = initialChatIdRef.current;
      return clonedChat ? (clonedChat.newID ? (n = clonedChat.newID, delete clonedChat.newID) : n = createShortId(), defaultEditting ? setDefaultEdittingIndex(clonedChat.messages.length - 1) : setDefaultEdittingIndex(-1), b(clonedChat.chatTitle), await s4({
        ...clonedChat,
        id: n,
        createdAt: new Date()
      })) : (b(""), setDefaultEdittingIndex(-1)), s3("chat"), setChatID(n), setLastOpenedChatID(n), sy(a), window.history.replaceState(void 0, void 0, "#chat=" + n), setTimeout(() => {
        window.document.getElementById("chat-input-textbox")?.focus();
      }, 100), n;
    }, [s4, setLastOpenedChatID]),
    s7 = React.useCallback(e => {
      let t = createShortId(),
        s = sv?.(e.settings?.assignedAgentID);
      s6({
        clonedChat: {
          newID: t,
          folderID: e.id,
          messages: [],
          preview: i18n._({
            id: "hIQkLb"
          }),
          createdAt: new Date(),
          updatedAt: new Date(),
          syncedAt: null,
          ...(s ? {
            character: {
              id: s.id,
              title: s.title,
              avatarURL: s.avatarURL
            }
          } : {})
        }
      });
    }, [s6, sv]),
    s9 = React.useCallback(async e => {
      await chatStoreRef.current.getChatsByIDs(e).then(e => {
        e.forEach(e => {
          ChatStorage_O(e).forEach(e => ChatStorage_I(e.localBlobID));
        });
      }), await chatStoreRef.current.deleteChatsByIDs(e), setDeletedChatIDs(t => [...t, ...e]), await s1(), setChatID(t => (e.includes(t) && s6(), t)), scheduleSync();
    }, [s1, scheduleSync, setDeletedChatIDs, s6]),
    s8 = React.useCallback(async e => {
      s0(e, true);
    }, [s0]),
    ae = React.useCallback(async (e, t) => {
      let s = getChatController(e),
        a = await s.bulkUpdateChatFields({
          [e]: t
        });
      return s === chatControllersRef.current || (sQ(a), scheduleSync()), a;
    }, [sQ, scheduleSync]),
    as = React.useCallback(async e => {
      let t,
        s = cloneValue(e),
        a = e.id || e.chatID;
      ChatStorage_q(s).forEach(e => {
        e.uuid = UuidUtilities_f2(), e.createdAt = new Date(), e.updatedAt = void 0;
      }), s = {
        ...s,
        chatID: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        syncedAt: null,
        syncMetadata: void 0,
        tokenUsage: null
      };
      let n = ChatStorage_O(s),
        i = await Promise.all(n.map(async e => {
          let t = await ChatStorage_W(e.localBlobID);
          if (!t) throw Error(`Local blob not found while forking chat, blobID: ${e.localBlobID}, chatID: ${a}`);
          return {
            blobInfo: e,
            fileBlob: t,
            id: UuidUtilities_f2()
          };
        }));
      for (let {
        blobInfo,
        id: t
      } of i) for (let n of [blobInfo.path, blobInfo.duplicateBlobPath].filter(Boolean)) if (!ObjectPathPatcher({
        object: s,
        path: n,
        patch: e => ({
          metadata: {
            ...e.metadata,
            localBlobID: t
          }
        })
      })) throw Error(`Content not found for the local blob source in chat data, blob path: ${n}, chatID: ${a}`);
      let l = [...i],
        o = ChatStorage_U(s),
        d = new Set(o.filter(e => new URL(e.url).origin !== window.location.origin)),
        c = new Map((await SyncBlobPresigning_f([...d])).map(e => [e.blobID, e.url]));
      for (let e of o) {
        let t = d.has(e) ? c.get(e.blobID) : e.url;
        if (!t) throw Error(`Failed to access blob URL: ${e.url}`);
        let s = await PresignedResourceFetch_p(t);
        if (!s) throw Error(`Failed to clone blob from URL: ${e.url}`);
        l.push({
          blobInfo: e,
          fileBlob: s,
          id: UuidUtilities_f2()
        });
      }
      if (!requiresManagedProvider) return l.forEach(({
        blobInfo,
        id: t
      }) => {
        if (!ObjectPathPatcher({
          object: s,
          path: blobInfo.path,
          patch: e => ({
            metadata: {
              ...e.metadata,
              localBlobID: t
            },
            sync: null
          })
        })) throw Error(`Content not found for the blob source in chat data, blob path: ${blobInfo.path}, chatID: ${a} `);
      }), await Promise.all(l.map(({
        id: e,
        fileBlob
      }) => ChatStorage_y({
        id: e,
        blob: fileBlob
      }))), s;
      let u = new AsyncPriorityQueue_f({
        concurrency: 2
      });
      if (u.on("error", e => {
        console.error("Failed to upload forked chats attachments:", e), t = Error("Failed to upload forked chats attachments");
      }), l.forEach(({
        blobInfo,
        fileBlob
      }) => {
        u.add(async () => {
          let n = new File([fileBlob], blobInfo.metadata?.name || `file_${blobInfo.blobID}_cloned`, {
            type: fileBlob.type
          });
          if (!n.size) throw Error(`Found empty file while forking chat: ${blobInfo.metadata?.name || blobInfo.blobID}`);
          let {
            blobURL,
            errorMessage,
            blobID
          } = await uploadChatFile({
            file: n
          });
          if (errorMessage) throw Error(errorMessage);
          let o = {
            at: new Date(),
            blobID,
            url: blobURL
          };
          for (let t of [blobInfo.path, blobInfo.duplicateBlobPath].filter(Boolean)) if (!ObjectPathPatcher({
            object: s,
            path: t,
            patch: e => ({
              metadata: {
                ...e.metadata,
                localBlobID: void 0
              },
              sync: o
            })
          })) throw Error(`Content not found for the blob source in chat data, blob path: ${t}, chatID: ${a} `);
        });
      }), await u.onIdle(), t) throw t;
      return s;
    }, [requiresManagedProvider]),
    aa = React.useCallback(async (e, {
      defaultEditting,
      responseID,
      responseMessageIndex
    } = {}) => {
      let i;
      if (chatID) try {
        let r = await chatStoreRef.current.getChatData(chatID);
        if (!r) return;
        i = setTimeout(() => {
          sR(true);
        }, 150);
        let l = r.messages[e]?.responses?.find(e => e.id === responseID);
        if (responseID && !l) throw Error("Multi-model response not found while forking chat");
        let o = responseID ? [...r.messages.slice(0, e), ...l.messages.slice(0, responseMessageIndex + 1)] : r.messages.slice(0, e + 1),
          d = await as({
            ...r,
            messages: o
          });
        s6({
          clonedChat: d,
          defaultEditting
        }), sR(false);
      } catch (error) {
        console.error("Fork chat error:", error), captureException(error, {
          extra: {
            source: "fork-chat-error",
            chatID
          }
        }), sF(error), sR(true);
      } finally {
        clearTimeout(i);
      }
    }, [chatID, s6, as]),
    an = React.useCallback(async e => {
      let t;
      try {
        t = setTimeout(() => {
          sR(true);
        }, 150);
        let s = e.chatTitle || i18n._({
            id: "q2-WzE"
          }),
          a = await as({
            ...e,
            chatTitle: i18n._({
              id: "gxplCC",
              values: {
                restoredChatTitle: s
              }
            }),
            createdAt: new Date(),
            updatedAt: new Date(),
            syncedAt: null
          });
        s6({
          clonedChat: a
        }), sR(false);
      } catch (error) {
        console.error("Restore chat error:", error), captureException(error, {
          extra: {
            source: "restore-chat-error",
            chatID
          }
        }), sF(error), sR(true);
      } finally {
        clearTimeout(t);
      }
    }, [chatID, s6, as]),
    ai = React.useCallback(async e => {
      try {
        let t = await chatStoreRef.current.getChatData(e);
        if (!t) return;
        let s = t.chatTitle || i18n._({
            id: "q2-WzE"
          }),
          n = await as({
            ...t,
            chatTitle: i18n._({
              id: "Z9ZxYR",
              values: {
                duplicatedChatTitle: s
              }
            })
          });
        await s6({
          clonedChat: n
        });
      } catch (error) {
        console.error("Duplicate chat error:", error), captureException(error, {
          extra: {
            source: "duplicate-chat-error",
            chatID: e
          }
        }), sF(error), sR(true);
      }
    }, [s6, as]);
  MountEffectHook(() => {
    let {
        exec,
        returnValues
      } = ChatUtilities_u7(),
      n = t1 && !tX ? {
        debounceMs: 200
      } : void 0,
      i = async () => {
        if (!hostConfig.hosted && !hostConfig.firstParty) try {
          let e = await fetch("/config.json"),
            t = await e.json();
          setHostConfig({
            hosted: t.hosted,
            brand: t.brand,
            tagline: t.tagline,
            logoURL: t.logoURL
          });
        } catch (error) {
          console.error(error);
        }
      };
    async function r() {
      if (!autoArchiveOldChats && !autoDeleteArchivedChats) return;
      let e = await chatStoreRef.current.getAllChats({
        withArchived: true
      });
      autoArchiveOldChats && s8(e.filter(e => !!e.createdAt && !e.archivedAt && !e.favoritedAt && !e.folderID && !e.tags?.length && new Date().getTime() - new Date(e.updatedAt).getTime() > 36e5 * Number(autoArchiveOldChats)).map(e => e.id)), autoDeleteArchivedChats && s9(e.filter(e => !!e.archivedAt && new Date().getTime() - new Date(e.archivedAt).getTime() > 36e5 * Number(autoDeleteArchivedChats)).map(e => e.id));
    }
    return exec(() => void (serverHostConfig?.defaultDarkTheme && !Storage_o().getItem("TM_useThemeMode") && setThemeMode("dark"))), exec(() => void ((query?.import_character || query?.character) && sm(true))), exec(() => void (query?.import_plugin && eZ(true))), exec(() => {
      let e, s;
      return e = (() => {
        let uRL = new URL(window.location.href);
        if (!uRL.searchParams.has(cg)) {
          let e = (() => {
            try {
              return cj(window.sessionStorage.getItem(cv));
            } catch {
              return null;
            }
          })();
          return cw(null), e;
        }
        let t = cj(uRL.searchParams.get(cg));
        return uRL.searchParams.delete(cg), window.history.replaceState(window.history.state, document.title, uRL), cw(null), t;
      })(), s = !serverHostConfig?.managed && !serverHostConfig?.hosted, void (e && s && setInitialGithubUrl(e));
    }), exec(() => void (new URLSearchParams(window.location.search).get("safe_mode") ? console.log("Safe mode enabled. Skip loading extensions.") : extensionURLs?.length && extensionURLs.forEach(e => {
      let t = document.createElement("script");
      t.src = e, t.async = true, t.setAttribute("type", "text/javascript"), console.debug("Loading extension", e), document.body.appendChild(t);
    }))), exec(() => void (serverHostConfig?.plugins?.some(e => e.turnedOnByDefault) && (setActivatePlugins2(true), setEnabledPluginsMap5((e = {}) => ({
      ...e,
      ...Object.fromEntries(serverHostConfig.plugins.filter(t => {
        let s = void 0 === e[t.id];
        return t.turnedOnByDefault && s;
      }).map(e => [e.id, {
        enabled: true
      }]))
    }))))), exec(() => function () {
      if (ChatUtilities_ca()) if ("function" == typeof window.document.hasStorageAccess) window.document.hasStorageAccess().then(function (e) {
        tk(!e);
      }, function (e) {
        tk(true);
      });else try {
        document.cookie = "testcookie=1";
        let e = document.cookie.includes("testcookie=1");
        document.cookie = "testcookie=1; expires=Thu, 01 Jan 1970 00:00:00 GMT", tk(!e);
      } catch (error) {
        tk(true);
      }
    }()), exec(() => {
      let e = Localization_p();
      e && Account_f("marketing-arrival", e);
    }), exec(() => void ("http:" === window.location.protocol && "localhost" !== window.location.hostname && window.location.hostname !== SharedEnvironment.sharedEnv.NEXT_PUBLIC_LOCAL_HOSTNAME && tC(true))), exec(() => void (ao() && setShowFirstMsgTooltip(true))), exec(() => void (serverHostConfig?.managed && serverHostConfig?.licenseToken && setTimeout(() => {
      ac(serverHostConfig?.licenseToken);
    }, 100))), exec(() => {
      let e;
      return e = e => {
        "TM_crossTabLastSynced" === e.key && s1();
      }, window.addEventListener("storage", e), () => {
        window.removeEventListener("storage", e);
      };
    }), exec(() => void ("#pricing" === window.location.hash && (z(true), window.location.hash = ""))), exec(() => void (s1().then(() => r()).then(() => {
      u(true);
    }).catch(e => {
      captureException(e, {
        extra: {
          source: "load-main-app-error"
        }
      }), console.error("load main app error", e), u(true);
    }), i(), setTimeout(() => {
      u(true);
    }, 2e3))), exec(() => void (!("serviceWorker" in navigator) ? console.log("Service worker not supported") : window.navigator.serviceWorker.register("/sw.js", {
      scope: "."
    }).then(function (e) {
      console.log("Service Worker registration successful with scope: ", e.scope);
    }, function (e) {
      console.log("Service Worker registration failed: ", e);
    }))), exec(() => void (serverHostConfig?.managed !== true || serverHostConfig?.requireLicenseKey ? am(licenseKey4) : au())), exec(() => scheduleSync(n)), exec(() => function () {
      let e = JsCookieJsCookie.get("typingmindcloud_token");
      if (e) {
        let t;
        try {
          t = (0, ToolboxSection4.f)(e).orgID;
        } catch (error) {
          console.error(error);
        }
        if (t) return;
        window.__STOP_LANDING_PAGE = true, scheduleSync(n);
      }
    }()), exec(() => {
      let e;
      return e = () => {
        "visible" === document.visibilityState && (setShowNotification(false), scheduleSync(), ax());
      }, window.document.addEventListener("visibilitychange", e), () => {
        window.document.removeEventListener("visibilitychange", e);
      };
    }), exec(() => void (!window.location.hash.startsWith("#chat=") && reopenPreviousChat && lastOpenedChatID && (setChatID(lastOpenedChatID), window.location.hash = "#chat=" + lastOpenedChatID))), exec(() => {
      let e;
      return e = async () => {
        sI(true);
      }, window.addEventListener("open-unsynced-chats", e), () => {
        window.removeEventListener("open-unsynced-chats", e);
      };
    }), exec(() => void chatStoreRef.current.cleanupZombieBlobs()), exec(() => {
      ClientCache_K();
    }), exec(() => {
      let e;
      return e = async () => {
        let e = ChatUtilities_h7(window.location.href);
        if (e?.chatId) {
          let t = await chatStoreRef.current.getChatData(e.chatId);
          t && ap(t, void 0, {
            replaceURL: false
          });
        }
      }, window.addEventListener("hashchange", e, false), () => {
        window.removeEventListener("hashchange", e, false);
      };
    }), exec(() => void (resetOpenAIProxyAt && Date.now() > resetOpenAIProxyAt && (setCurrentCompletionEndpoint(ApplicationConstants_y[0]), setResetOpenAIProxyAt(0)))), exec(() => void (RuntimeEnvironment_m(window.location.origin) && initializePaddle({
      environment: RuntimeEnvironment_V(),
      token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN
    }))), () => {
      returnValues.forEach(e => e());
    };
  }), React.useEffect(() => {
    let e, t, s, a, n;
    return e = syncEventRef.current, t = () => {
      syncInitiatedOnDevice || ao() || tG(true);
    }, s = ({
      chatsChanged = true
    } = {}) => {
      let a = () => {
        tG(false), t0(true);
      };
      chatsChanged ? s1().then(a) : a(), sX.current(), e.off("syncStarted", t);
    }, a = e => {
      let t = eV.current[e];
      t && t.reloadMessages();
    }, n = e => {
      eV.current[e]?.reloadChatAttachmentRegistry();
    }, e.on("syncStarted", t), e.on("syncCompleted", s), e.on("syncChatUpdated", a), e.on("syncChatAttachmentRegistryUpdated", n), () => {
      e.off("syncStarted", t), e.off("syncCompleted", s), e.off("syncChatUpdated", a), e.off("syncChatAttachmentRegistryUpdated", n);
    };
  }, [s1, syncEventRef, syncInitiatedOnDevice]), React.useEffect(() => {
    if (!hostConfig.loginRequired && query.agent && !sw) {
      let {
          agent,
          ...t
        } = query,
        s = sv(agent);
      s && (sy(s), e2.replace({
        pathname: e2.pathname,
        query: {
          ...t
        }
      }));
    }
  }, [query, sw, sv, e2, hostConfig.loginRequired]), React.useEffect(() => {
    Object.entries(sZ).forEach(([e, t]) => {
      document.body.style.setProperty(e, t);
    });
  }, [sZ]), React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentTab]), React.useEffect(() => {
    isDarkMode ? document.documentElement.classList.add("dark") : document.documentElement.classList.remove("dark");
  }, [isDarkMode]), React.useEffect(() => {
    null !== licenseVerified && (licenseVerified || hostConfig?.managed ? unsubscribe() : registerHandler({
      id: "openModal",
      handler: () => {
        !window.document.getElementById("headlessui-portal-root") && (licenseVerified || hostConfig?.managed ? unsubscribe() : RuntimeEnvironment_m(window.location.origin) && sp(true));
      }
    }));
  }, [licenseVerified, hostConfig, registerHandler, unsubscribe]);
  let ar = () => {
    ["https://setapp.typingcloud.com", "https://www.typingmind.com", "http://localhost:8151"].includes(window.location.origin) && tq(true);
  };
  React.useEffect(() => {
    if (hostConfig.managed || hostConfig.hosted) return void e1(true);
    if (null !== licenseVerified) {
      if (true === licenseVerified) return void e1(true);
      setTimeout(() => {
        let uRLSearchParams = new URLSearchParams(window.location.search);
        if (uRLSearchParams.get("thankyou") || uRLSearchParams.get("paddle_transaction_id") || "#thankyou" === window.location.hash || window.__STOP_LANDING_PAGE) return void e1(true);
        if ("#show-license" === window.location.hash) e1(true), q(true);else {
          let e = () => {
            let e = tj(tf);
            tP(true), Account_f("show-landing-page", {
              [tf]: e
            });
          };
          if (!(RuntimeEnvironment_m(window.location.origin) && !LocaleCookie_D())) return void e();
          let t = LocaleCookie_v();
          if (LocaleCookie_V(t), t === i18n.locale) return void e();
          (0, LocalizationApi.f)(t).then(() => {
            document.documentElement.setAttribute("lang", i18n.locale);
          }).finally(e);
        }
      }, 500);
    }
  }, [hostConfig, licenseVerified]);
  let al = React.useCallback(async e => await chatStoreRef.current.getChatData(e), []),
    ao = () => !!new URLSearchParams(window.location.search).get("send-first-message"),
    ad = React.useCallback(() => {
      let {
        "send-first-message": e,
        ...t
      } = e2.query;
      e2.push({
        pathname: e2.pathname,
        query: t
      }, void 0, {
        shallow: true
      });
    }, [e2]),
    ac = async e => {
      setLastVerifiedToken(e), setLicensePayload(await verifyLicenseToken(e));
    },
    au = React.useCallback(async () => {
      if (serverHostConfig?.managed === true && !serverHostConfig?.requireLicenseKey && user && "anonymous" === user.externalUserID) return void setLicenseVerified(true);
      if (!lastVerifiedToken && !serverHostConfig?.licenseToken) {
        setLicenseVerified(false), setLicensePayload(null);
        return;
      }
      try {
        let e = await verifyLicenseToken(serverHostConfig?.licenseToken || lastVerifiedToken);
        if (setLicensePayload(e), setLicenseVerified(true), serverHostConfig?.managed === true && !serverHostConfig?.requireLicenseKey && user && !serverHostConfig.licenseToken) {
          let t = e?.payload?.exp;
          if (t) {
            let e = Math.floor((t - Date.now() / 1e3) / 86400);
            console.warn(`License verification failed. Current expiration date: ${e} days. `), e < 3 && e7(true);
          }
        }
      } catch (error) {
        console.error("verifyLastSavedToken failed:", error), setLicenseVerified(false), setLicensePayload(null), serverHostConfig?.managed !== true || serverHostConfig?.requireLicenseKey || !user || serverHostConfig.licenseToken || e7(true);
      }
    }, [lastVerifiedToken, setLicenseVerified, setLicensePayload, serverHostConfig, user, e7]),
    am = React.useCallback(async e => {
      if (!e) {
        setLicenseVerified(false), setLicensePayload(null);
        return;
      }
      try {
        let t = await handleKeyAsNewDevice({
          key: e
        });
        if (t.status >= 500 || 429 === t.status) return void (await au());
        if (t.status >= 400) {
          let e = await t.json();
          setLicenseError(e), e.limitReached ? (setLicenseVerified(false), setLicensePayload(null), setTimeout(() => {
            q(true);
          }, 1e3)) : e.deviceUnlinked ? (setLicenseVerified(false), setLicensePayload(null), setLastVerifiedToken(""), setTimeout(() => {
            q(true), setLicenseKey4(""), Storage_T().del("INSTANCE_ID");
          }, 1e3)) : (console.error(e), await au());
          return;
        }
        if (!t.ok) {
          console.error(t), await au();
          return;
        }
        let s = await t.json();
        try {
          let e = await verifyLicenseToken(s.token);
          s.instanceID && (await Storage_T().set("INSTANCE_ID", s.instanceID)), setLastVerifiedToken(s.token), setLicensePayload(e);
        } catch (error) {
          console.error(error), setLicenseVerified(false);
          return;
        }
        return setLicenseKey4(e), setLicenseError(null), setLicenseVerified(true), true;
      } catch (error) {
        console.error(error), await au();
      }
    }, [setLicenseVerified, setLicenseError, setLicensePayload, setLicenseKey4, setLastVerifiedToken, au]),
    ah = React.useRef(Date.now());
  React.useEffect(() => {
    if (serverHostConfig?.managed === true && !serverHostConfig?.requireLicenseKey || !licenseKey4) return;
    let e = () => {
        ah.current = Date.now(), am(licenseKey4);
      },
      s = setInterval(e, 36e5),
      a = () => {
        let t = Date.now() - ah.current;
        "visible" === document.visibilityState && t >= 6e5 && e();
      };
    return document.addEventListener("visibilitychange", a), () => {
      clearInterval(s), document.removeEventListener("visibilitychange", a);
    };
  }, [licenseKey4, am, serverHostConfig?.managed, serverHostConfig?.requireLicenseKey]), React.useEffect(() => {
    sX.current = () => {
      !lastVerifiedToken && licenseKey4 && am(licenseKey4);
    };
  }, [lastVerifiedToken, licenseKey4, am]), React.useEffect(() => {
    let e = {};
    cloudTokenPayload?.user?.id && (e.id = cloudTokenPayload.user.id), licensePayload?.payload?.licenseID && (e.licenseID = licensePayload.payload.licenseID), Object.keys(e).length && setUser(e);
  }, [licensePayload, cloudTokenPayload]), React.useEffect(() => {
    requiresManagedProvider && cloudTokenPayload?.user && !user && sV(true);
  }, [requiresManagedProvider, cloudTokenPayload, user]);
  let ax = async () => {
      requiresManagedProvider && user && ((await loadUser()) || window.location.reload());
    },
    ap = React.useCallback((e, t, {
      replaceURL = true
    } = {}) => {
      replaceURL && window.history.replaceState(t, void 0, "#chat=" + e.id), setChatID(e.id), setCurrentTab("chat"), setLastOpenedChatID(e.id), b(e.title), setDefaultEdittingIndex(-1), t?.search && setShouldScrollToMessage(Date.now());
    }, [setChatID, setLastOpenedChatID, b, setDefaultEdittingIndex, setShouldScrollToMessage]),
    af = React.useCallback(async e => {
      let t = await chatStoreRef.current.getChatData(chatID);
      t?.folderID && !t.messages?.length ? (await ae(t.id, {
        character: {
          id: e.id,
          title: e.title,
          avatarURL: e.avatarURL
        },
        chatParams: null,
        updatedAt: new Date(),
        syncedAt: null
      }), ap({
        id: t.id,
        title: t.chatTitle
      })) : s6({
        character: e
      });
    }, [chatID, s6, ae, ap]);
  React.useEffect(() => {
    if (chats.length && !e$ && (eY(true), window.location.hash.startsWith("#chat="))) {
      let {
          chatId
        } = ChatUtilities_h7(window.location.href),
        t = chats.find(t => t.id === chatId);
      t && ap(t, void 0, {
        replaceURL: false
      });
    }
  }, [chats, e$, ap]);
  let ag = React.useCallback(() => {
      th(true);
    }, []),
    aj = React.useCallback(async (e, t) => {
      let s = eV.current[e];
      s ? s?.updateChatTitle(t) : ae(e, {
        chatTitle: t,
        syncedAt: null
      });
    }, [ae]),
    av = React.useCallback(async (e, t) => {
      sQ(await chatStoreRef.current.bulkUpdateChatFields({
        [e]: {
          tags: t,
          syncedAt: null
        }
      })), scheduleSync();
    }, [scheduleSync, sQ]),
    aw = React.useCallback(() => {
      sI(true);
    }, []),
    ay = React.useCallback(() => {
      th(true);
    }, []),
    ak = React.useCallback(async e => {
      let t = e.id;
      sQ(await chatStoreRef.current.bulkUpdateChatFields({
        [t]: {
          favoritedAt: e.favoritedAt ? null : new Date(),
          syncedAt: null
        }
      })), scheduleSync();
    }, [scheduleSync, sQ]),
    aN = React.useCallback(async e => {
      s0([e], false);
    }, [s0]),
    aC = React.useCallback(async e => {
      s0(e, false);
    }, [s0]),
    a_ = React.useCallback(async e => {
      s0([e], true);
    }, [s0]),
    aO = React.useCallback(() => {
      let e = Math.floor((Date.now() - ea) / 1e3);
      false === licenseVerified && e > 120 && (es(true), en(Date.now()));
    }, [ea, licenseVerified]),
    aL = React.useCallback(e => {
      e > 3 && aO(), ao() && e > 0 && (sS(true), ad());
    }, [ad, aO]),
    aM = () => {
      eS(true);
    },
    aI = e => {
      let t = Object.values(shareTypes).includes(e);
      setInitialType(t ? e : null), t && ee(e => e + 1), Y(true);
    },
    aA = React.useCallback(e => {
      setChatID2(e);
    }, []),
    aP = React.useCallback(async e => {
      let s = {
        data: {
          chats: await chatStoreRef.current.getChatsByIDs(e)
        }
      };
      if (ChatUtilities_iy) {
        let e = i18n._({
          id: "N1xAiY"
        });
        try {
          toast(t => <div className={"flex items-center justify-between gap-2 text-red-500 font-semibold"}>
                {[<span className={"text-sm"}>
                    {<Trans id={"p6dT0Z"} />}
                  </span>, <button data-element-id={"export-copy-json-button"} className={"whitespace-nowrap inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"} onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(s)), toast.dismiss(t.id), toast.success(e);
            }}>
                    {<Trans id={"kjMqSj"} />}
                  </button>]}
              </div>);
        } catch (error) {
          toast.error(i18n._({
            id: "txJZaW"
          }));
        }
      } else {
        let date = new Date(),
          a = serverHostConfig?.displayBrand === "TypingMind" || serverHostConfig?.displayBrand === "Typing Mind" ? "_typingmind" : serverHostConfig?.subdomain ? "_" + serverHostConfig?.subdomain : "",
          n = `${format(date, "yyyyMMdd_HHmmss")}${a}_chats.json`,
          i = new Blob([JSON.stringify(s)], {
            type: "application/json"
          }),
          r = URL.createObjectURL(i),
          l = document.createElement("a");
        l.setAttribute("href", r), l.setAttribute("download", n), document.body.appendChild(l), l.click(), l.remove(), URL.revokeObjectURL(r);
      }
    }, [serverHostConfig]),
    aE = React.useCallback(async (e, t) => await chatStoreRef.current.searchChats(e, t), []),
    aT = React.useCallback(() => {
      eE(true);
    }, []),
    aD = React.useCallback(e => {
      e ? (tL(true), setPlugin(e)) : s3("plugins");
    }, []),
    aU = React.useCallback(async (e, t) => {
      sQ(await chatStoreRef.current.bulkUpdateChatFields(e.reduce((e, s) => (e[s] = {
        folderID: t,
        updatedAt: new Date(),
        syncedAt: null
      }, e), {}))), scheduleSync();
    }, [scheduleSync, sQ]),
    aR = React.useCallback(e => !!hostConfig.managed || ChatUtilities_JV(e, licensePayload), [licensePayload, hostConfig]),
    az = hostConfig.defaultCharacterID ? t9.find(e => e.id === hostConfig.defaultCharacterID) : void 0,
    aF = isChatFeatureEnabled("showWorkspaceBar", hostConfig.chatFeatures),
    aB = React.useMemo(() => ({
      serverHostConfig,
      licensePayload,
      userCanUse: aR,
      lastVerifiedToken,
      userDataStoreRef: chatStoreRef,
      decryptPassword: t5
    }), [serverHostConfig, licensePayload, aR, lastVerifiedToken, t5]);
  if (fatalError) return <ReloadAfterDelay />;
  if (hostConfig.externalAuthError) {
    let e = hostConfig.externalAuthConfig?.type || i18n._({
      id: "rtir7c"
    });
    return <div className={"flex items-center justify-center p-4 min-h-screen bg-[#f2edeb] flex-col gap-2"}>
        {[hostConfig.externalAuthConfig?.type === "setapp" ? <div className={"flex items-center justify-center gap-2"}>
              {<img src={"/assets/setapp-logo-vector.svg"} className={"h-48"} />}
            </div> : null, <div className={"font-semibold text-gray-500 text-center tracking-wide"}>
            {[<span>
                {<Trans id={"mX4AEN"} values={{
            externalAuthType: e
          }} />}
              </span>, <br />, <br />, <span className={"inline-flex items-center justify-center gap-2"}>
                {<Trans id={"cQKduU"} />}
              </span>, <br />, <br />, <Trans id={"xZ40r1"} />, <br />, <br />]}
          </div>, <details className={"max-w-lg mx-auto space-y-2"}>
            {[<summary className={"text-gray-500"}>
                {<span className={"hover:underline cursor-pointer font-semibold"}>
                    {<Trans id={"dxFcof"} />}
                  </span>}
              </summary>, <div className={"w-full space-y-2 text-black"}>
                {[<div className={"font-semibold text-sm"}>
                    {hostConfig.externalAuthError?.message}
                  </div>, hostConfig.externalAuthError?.endpoint ? <div className={"text-xs font-semibold tracking-wide flex items-center justify-start gap-2"}>
                      {[<div className={"w-2 h-2 bg-red-500 rounded-full"}>
                          {<div className={"w-2 h-2 bg-red-500 rounded-full animate-ping"} />}
                        </div>, <div>
                          {[hostConfig.externalAuthError?.endpoint, " (", hostConfig.externalAuthError?.status, ")"]}
                        </div>]}
                    </div> : null, <pre className={"bg-gray-200 font-mono overflow-auto max-h-[200px] text-xs p-2"}>
                    {hostConfig.externalAuthError?.reason}
                  </pre>]}
              </div>]}
          </details>, hostConfig.externalAuthConfig?.type === "setapp" ? <div className={"p-4 text-center max-w-lg mx-auto space-y-2"}>
              {[<div className={"text-xs text-gray-500 my-4"}>
                  {<Trans id={"M1bUR8"} />}
                </div>, <div className={"flex items-center justify-center gap-2 flex-wrap"}>
                  {[<button data-element-id={"setapp-reload-button"} onClick={e => {
            e.currentTarget.disabled = true, setTimeout(() => {
              window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage("SETAPP_FORCE_RELOAD"), setTimeout(() => {
                window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage("SETAPP_REFRESH_TOKEN_FAILED");
              }, 3e3);
            }, 100);
          }} type={"submit"} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"}>
                      {<span>{<Trans id={"SkV4Zk"} />}</span>}
                    </button>, <button data-element-id={"setapp-continue-without-models-button"} onClick={e => {
            e.currentTarget.disabled = true, setTimeout(() => {
              let uRL = new URL(window.location.href);
              uRL.searchParams.set("fallbackAnonymous", "1"), window.location.href = uRL.toString();
            }, 100);
          }} type={"submit"} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-gray-800 bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-300 disabled:text-gray-500 gap-2"}>
                      {<span>{<Trans id={"2DF-3B"} />}</span>}
                    </button>]}
                </div>]}
            </div> : null]}
      </div>;
  }
  if (ty) return <div className={"flex items-center justify-center p-6 min-h-screen bg-gray-100 flex-col gap-4"}>
        {[<div className={"font-medium text-center text-gray-700"}>
            {<Trans id={"F7-g6U"} />}
          </div>, <button data-element-id={"embed-open-popup-button"} onClick={() => {
      window.open(window.location.href, "TypingMind", `width=${window.innerWidth},height=${window.innerHeight}`);
    }} className={"font-medium text-center text-blue-500 hover:underline text-sm"}>
            {<Trans id={"EItKmT"} />}
          </button>, <button data-element-id={"embed-open-tab-button"} onClick={() => {
      window.open(window.location.href, "_blank");
    }} className={"font-medium text-center text-blue-500 hover:underline text-sm"}>
            {<Trans id={"3b_hU4"} />}
          </button>]}
      </div>;
  if (tN) {
    let {
      protocol,
      hostname
    } = window.location;
    return <div className={"flex items-center justify-center p-6 min-h-screen bg-gray-100 flex-col gap-4"}>
        {[<div className={"font-medium text-center text-gray-700 max-w-md mx-auto"}>
            {<Trans id={"mtOkiP"} />}
          </div>, <div className={"font-medium text-center text-gray-700 max-w-md mx-auto"}>
            {[<div>
                {<Trans id={"GQEJXn"} values={{
            protocol
          }} />}
              </div>, <div>
                {<Trans id={"ptSjT1"} values={{
            hostname
          }} />}
              </div>]}
          </div>]}
      </div>;
  }
  return AccountSecuritySection_N(hostConfig.mfaRequirement) ? <div className={"custom-theme"}>
      {[<PageMetadata hostConfig={hostConfig} />, <MfaRequired requirement={hostConfig.mfaRequirement} workspaceName={hostConfig.name} onLogout={logout} logoutClearsLocalData={true} />]}
    </div> : hostConfig.loginRequired ? <ReactJsxRuntime.Fragment>
      {[<div className={"custom-theme"}>
          {[<PageMetadata hostConfig={hostConfig} />, <LoginPageBgView hostConfig={hostConfig} />]}
        </div>, hostConfig.customCode?.bodyCode ? <div dangerouslySetInnerHTML={{
      __html: hostConfig.customCode.bodyCode
    }} /> : null]}
    </ReactJsxRuntime.Fragment> : <ChatRuntimeContext_U value={aB}>
      {[<InitialContextErrorDialogView findCharacterByID={sv} userCharactersLoaded={null !== t7} onInitialSystemMessageLoaded={setInitialChatSystemMessage} onNewChatRequested={s6} />, <noscript>{<DescriptionIntroView />}</noscript>, renderWorkspaceLayout({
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
      a: chatStoreRef,
      t: serverHostConfig,
      shouldScrollToMessage,
      sw,
      al,
      lastVerifiedToken,
      aM,
      aL,
      s5,
      s4,
      r: requiresManagedProvider,
      setShowNotification,
      defaultEdittingIndex,
      user,
      eV,
      ae,
      i: getChatController,
      createGenerator,
      getModelInfo,
      sJ,
      n: chatControllersRef,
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
      t_
    }), hostConfig.customCode?.bodyCode ? <div dangerouslySetInnerHTML={{
      __html: hostConfig.customCode.bodyCode
    }} /> : null, <button data-element-id={"nav-buy-button"} type={"button"} id={"nav-buy-button"} className={"hidden"} onClick={() => {
      z(true);
    }}>
          {<Trans id={"nUFPp3"} />}
        </button>, <PluginsDialogView open={tS} setOpen={tL} plugin={plugin} />, serverHostConfig?.managed ? <AccountDialogView target={t2 ? null : tT} setTarget={tD} opensAfterLogin={true} /> : null, <BackupReminder open={tB} setOpen={tq} setOpenBackupSync={ex} />, <Dialog_f data-element-id={"fork-chat-dialog"} open={sU} setOpen={() => {}} wide={true} showCloseButton={false}>
          {<div className={"text-center"}>
              {sz ? <ReactJsxRuntime.Fragment>
                  {[<div className={"text-xl font-semibold mb-4 text-center"}>
                      {<Trans id={"jlkjMY"} />}
                    </div>, <div>
                      {<Trans id={"ofDolX"} components={{
              0: <br />
            }} />}
                    </div>, <div className={"mt-5 sm:mt-6"}>
                      {<ThemedButton data-element-id={"close-modal-button"} type={"button"} theme={"slate"} onClick={() => {
              sR(false), sF(null);
            }}>
                          {<Trans id={"yz7wBu"} />}
                        </ThemedButton>}
                    </div>]}
                </ReactJsxRuntime.Fragment> : <ReactJsxRuntime.Fragment>
                  {[<div className={"text-xl font-semibold mb-4 text-center flex items-center justify-center gap-4"}>
                      {[<LoadingSpinner />, <span>{<Trans id={"WG6tc6"} />}</span>]}
                    </div>, <div>
                      {<Trans id={"8jBuvz"} components={{
              0: <br />
            }} />}
                    </div>]}
                </ReactJsxRuntime.Fragment>}
            </div>}
        </Dialog_f>, <FirstSyncDialogView open={tH && user?.externalUserID !== "anonymous" && !t2} onClose={() => tG(false)} onPutToBackground={() => {
      tG(false), setSyncInitiatedOnDevice(true);
    }} />, <FirstSyncScreenView open={t2} />, <Tooltip className={"hidden sm:block"} id={"global"} effect={"solid"} style={{
      zIndex: 9999,
      fontSize: "13px",
      borderRadius: "7px",
      padding: "5px 10px"
    }} />, <Dialog_f data-element-id={"share-character-dialog"} wide={true} open={!!character} setOpen={() => setCharacter(null)}>
          {<ShareAgent character={character} onOpenManageSharedLinks={() => {
        setCharacter(null), aI();
      }} showManageSharedLinks={!!aI} />}
        </Dialog_f>, <Dialog_f data-element-id={"support-dialog"} open={st} setOpen={ss} wide={true}>
          {<FeedbackSupportItemView />}
        </Dialog_f>, <Dialog_f data-element-id={"api-keys-dialog"} open={sa} setOpen={sn} showCloseButton={false} wide2={true}>
          {[<h2 className={"text-center text-xl font-bold"}>
              {<Trans id={"faXgrj"} />}
            </h2>, <ProviderSettings_f isAPIKeyOptional={hostConfig?.isAPIKeyOptional} onCompleted={() => {
        sn(false);
      }} />]}
        </Dialog_f>, <Dialog_f data-element-id={"data-mode-dialog"} open={si} setOpen={() => {}} showCloseButton={false} wide2={true} position={"top"}>
          {<DataModeSelection licensePayload={licensePayload} savedLicenseKey={licenseKey4} onLocalOnlyModeConfirmed={() => {
        sr(false);
      }} onCloudSyncDone={() => {
        sr(false), loadCloudSyncTokenFromCookie(), scheduleSync();
      }} />}
        </Dialog_f>, <Dialog_f data-element-id={"cloud-login-dialog"} open={sl} setOpen={so} showCloseButton={false} max={true} padding={false}>
          {<div className={"flex w-full items-stretch justify-center sm:flex-row flex-col"}>
              {[<div className={"sm:w-1/2"}>
                  {<div className={"text-white p-8 bg-gradient-to-br from-blue-700 to-blue-600 h-full relative flex items-center justify-between flex-col gap-2 sm:gap-8"}>
                      {[<h2 className={"text-xl font-semibold tracking-wide flex items-center justify-start gap-2"}>
                          {[<ReactIconsLargeSolidPack_h className={"w-8 h-8"} />, <span>{<Trans id={"Ie5XDH"} />}</span>]}
                        </h2>, <div className={"hidden sm:block"}>
                          {[<div className={"my-2 flex items-center justify-start gap-2"}>
                              {[<CheckCircleFilledIcon className={"text-green-400"} />, <div>{<Trans id={"2UeFj9"} />}</div>]}
                            </div>, <div className={"my-2 flex items-center justify-start gap-2"}>
                              {[<CheckCircleFilledIcon className={"text-green-400"} />, <div>{<Trans id={"bbwmyn"} />}</div>]}
                            </div>, <div className={"my-2 flex items-center justify-start gap-2"}>
                              {[<CheckCircleFilledIcon className={"text-green-400"} />, <div>{<Trans id={"RQg3Qq"} />}</div>]}
                            </div>, <div className={"my-2 flex items-center justify-start gap-2"}>
                              {[<CheckCircleFilledIcon className={"text-green-400"} />, <div>{<Trans id={"sW2vKi"} />}</div>]}
                            </div>]}
                        </div>, <div className={"text-xs opacity-50"}>
                          {[<a data-element-id={"cloud-login-privacy-link"} target={"_blank"} href={"/privacy"} className={"hover:underline"}>
                              {<Trans id={"LcET2C"} />}
                            </a>, " | ", <a data-element-id={"cloud-login-terms-link"} target={"_blank"} href={"/terms"} className={"hover:underline"}>
                              {<Trans id={"xowcRf"} />}
                            </a>]}
                        </div>]}
                    </div>}
                </div>, <div className={"sm:w-1/2 p-4 flex items-center justify-center"}>
                  {<CloudLoginForm_f defaultEmail={licensePayload?.payload?.email} onLoggedIn={() => {
            so(false), loadCloudSyncTokenFromCookie(), scheduleSync({
              debounceMs: 200
            });
          }} />}
                </div>]}
            </div>}
        </Dialog_f>, isChatFeatureEnabled("useProjectSettings", hostConfig.chatFeatures) ? <ProjectSettingsDialogView currentOpenProjectSettingsPopup={currentOpenProjectSettingsPopup} setCurrentOpenProjectSettingsPopup={setCurrentOpenProjectSettingsPopup} /> : null, <ImportAgentsDialog open={su} setOpen={sm} selectCharacter={e => s6({
      character: e
    })} />, <OauthCallbackDialogView />, <ExitIntentDialogView open={sh} setOpen={sp} setOpenBuy={z} />, <ShareChatDialogView chatID={chatID2} open={!!chatID2} setOpen={() => setChatID2(null)} onOpenManageSharedLinks={aI} />, <UnsyncedChatsDialog open={sM} setOpen={sI} onChatSelected={e => {
      s3("chat"), ap(e);
    }} onExportChats={aP} />, <KbWelcomeDialogView open={sE} setOpen={sT} onGotoKBClicked={() => s3("files")} />, <SyncErrorDialogView onOpenSync={() => {
      ex(true);
    }} />, requiresManagedProvider ? <AdminSessionExpiredDialogView open={sK} setOpen={() => {}} email={cloudTokenPayload?.user?.email} /> : null, <U>
          {({
        requestShowTip
      }) => <ReactJsxRuntime.Fragment>
              {[<ReviewWidget requestShowTip={requestShowTip} />, <MobileAppTipDismissButtonView requestShowTip={requestShowTip} />, <CloudUserIDHasSentFirstMessageView cloudUserID={cloudTokenPayload?.user?.id} hasSentFirstMessage={sentFirstMessage2} isStreaming={false} isInCheckout={false} requestShowTip={requestShowTip} />]}
            </ReactJsxRuntime.Fragment>}
        </U>]}
    </ChatRuntimeContext_U>;
}
