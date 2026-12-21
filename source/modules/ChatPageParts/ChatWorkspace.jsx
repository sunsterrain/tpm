import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import { renderWorkspaceLayout } from "./ChatWorkspaceViews/WorkspaceLayout.jsx";
import { ServerHostConfigContextApi, ChatUtilitiesApi, ChatStorageSection17, hK, ProviderSettingsHookApi, ModelResponseApi, InstalledModelsHookApi, useLastOpenedChatID, useReopenPreviousChat, useLicenseKey4, useDeletedChatIDs, useLastVerifiedToken, ScreenWakeLockAndIconApi, SessionApi, SessionSection1, useDeletedMemoryIDs, defineProperties, hq, hE, getOwnPropertyDescriptors, hM, h_, hS, hP, hA, hI, hL, ThemeApi, HostedUserProviderApi, useEnabledPluginsMap5, useActivatePlugins2, useChatUniqeTags2, useExtensionURLs, useAutoArchiveOldChats, useAutoDeleteArchivedChats, useRemindBackupDone2, useSyncInitiatedOnDevice, UserCharactersHookApi, useSentFirstMessage2, p$, useResetOpenAIProxyAt, useCurrentCompletionEndpoint, MemoryCommandRuntimeSection3, SentryBrowser, JsCookie, Locale, ChatStorageSection6, ChatStorageSection8, UuidUtilitiesApi, ObjectPathPatcherApi, SyncBlobPresigningApi, PresignedResourceFetchApi, AsyncPriorityQueueApi, MountEffectHookApi, StorageApi, cg, cj, cv, cw, LocalizationSection1, AccountSection1, SharedEnvironmentApi, ToolboxSection4, ClientCacheApi, ApplicationConstantsApi, RuntimeEnvironmentApi, initializePaddle, RuntimeEnvironmentSection1, tj, tf, LocaleCookieApi, LocalizationApi, ReactHotToast, Translation, DateFns, ChatPageView, AccountSecuritySectionSection1, ChatRuntimeContextApi, DescriptionIntroView, ChatSidebar, CustomBrandSectionContainerView, ChatController, LazyAgents, LazyModels, LazyPlugins, LazyFiles, LazyMemories, LazyTeams, LazyTestPanel, LazySettingsPanel, LazySettings, ThemedButtonApi, ArrowRightIconApi, BuyLicenseDialogView, DialogApi, LinkedDeviceManagementApi, BackupSyncDialogView, SpeechSettingsDialogView, SkillArchiveUploaderApi, PluginImportDialogApi, LoadingSpinnerApi, ReactTooltip, ProviderSettingsApi, ReactIconsLargeSolidPackApi, CheckCircleFilledIconApi, CloudLoginFormApi, ShareChatDialogView, KbWelcomeDialogView, U } from "../ChatPage.jsx";
import * as React from "react";
import * as NextRouter from "next/router";
import { PageMetadata } from "./PageMetadata.jsx";
import { MfaRequired } from "./MfaRequired.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { LoginPageBgView } from "./LoginPageBgView.jsx";
import { InitialContextErrorDialogView } from "./InitialContextErrorDialogView.jsx";
import { Navigation } from "./Navigation.jsx";
import { WorkspaceBar } from "./WorkspaceBar.jsx";
import { MfaRequiredBannerView } from "./MfaRequiredBannerView.jsx";
import { ChatIDUserDataStoreRefView } from "./ChatIDUserDataStoreRefView.jsx";
import { ChatComposer } from "./ChatComposer.jsx";
import { DelayEnterView } from "./DelayEnterView.jsx";
import { LandingPage } from "./LandingPage.jsx";
import { PurchaseConfirmation } from "./PurchaseConfirmation.jsx";
import { CustomLicenseBuyDialogView } from "./CustomLicenseBuyDialogView.jsx";
import { CustomLicenseReminderDialogView } from "./CustomLicenseReminderDialogView.jsx";
import { LicenseReminderDialogView } from "./LicenseReminderDialogView.jsx";
import { MacAppDialogView } from "./MacAppDialogView.jsx";
import { ManageSharedLinks } from "./ManageSharedLinks.jsx";
import { ImportDataDialog } from "./ImportDataDialog.jsx";
import { CloudStorageLimitDialog } from "./CloudStorageLimitDialog.jsx";
import { OnLoadedView } from "./OnLoadedView.jsx";
import { ChatPageView23 } from "./ChatPageView23.jsx";
import { DecryptKeysDialog } from "./DecryptKeysDialog.jsx";
import { AdminAuthDialog } from "./AdminAuthDialog.jsx";
import { UnsupportedBrowserDialogView } from "./UnsupportedBrowserDialogView.jsx";
import { ProfileSettings } from "./ProfileSettings.jsx";
import { SidebarColorDialogView } from "./SidebarColorDialogView.jsx";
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
  let serverHostConfig = (0, ServerHostConfigContextApi.H)(),
    initialChatIdRef = (0, React.useRef)((0, ChatUtilitiesApi.createShortId)()),
    chatStoreRef = (0, React.useRef)(ChatStorageSection17.T),
    chatControllersRef = (0, React.useRef)(hK),
    getChatController = e => chatControllersRef.current.has(e) ? chatControllersRef.current : chatStoreRef.current,
    requiresManagedProvider = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey,
    {
      hasValidActiveProvider
    } = (0, ProviderSettingsHookApi.f)(),
    {
      createGenerator
    } = (0, ModelResponseApi.f)(),
    {
      getModelInfo
    } = (0, InstalledModelsHookApi.f)(),
    [c, u] = (0, React.useState)(false),
    [m, b] = (0, React.useState)(""),
    [lastOpenedChatID, setLastOpenedChatID] = useLastOpenedChatID(),
    [reopenPreviousChat] = useReopenPreviousChat(false),
    [chatID, setChatID] = (0, React.useState)(initialChatIdRef.current),
    [chats, setChats] = (0, React.useState)([]),
    [licenseKey4, setLicenseKey4] = useLicenseKey4(""),
    [licenseVerified, setLicenseVerified] = (0, React.useState)(!!serverHostConfig.managed && !!serverHostConfig.licenseToken || null),
    [I, z] = (0, React.useState)(false),
    [B, q] = (0, React.useState)(false),
    [G, K] = (0, React.useState)(false),
    [V, Y] = (0, React.useState)(false),
    [initialType, setInitialType] = (0, React.useState)(null),
    [Q, ee] = (0, React.useState)(0),
    [et, es] = (0, React.useState)(false),
    [ea, en] = (0, React.useState)(0),
    [hostConfig, setHostConfig] = (0, React.useState)(serverHostConfig || {
      hosted: false
    }),
    [showNotification, setShowNotification] = (0, React.useState)(false),
    [licensePayload, setLicensePayload] = (0, React.useState)(null),
    [licenseError, setLicenseError] = (0, React.useState)(null),
    [eh, ex] = (0, React.useState)(false),
    [data, setData] = (0, React.useState)(null),
    [deletedChatIDs, setDeletedChatIDs] = useDeletedChatIDs([]),
    [defaultEdittingIndex, setDefaultEdittingIndex] = (0, React.useState)(-1),
    [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null),
    [eO, eS] = (0, React.useState)(false),
    [eL, eM] = (0, React.useState)(false),
    [globalLoading, setGlobalLoading] = (0, React.useState)({});
  (0, ScreenWakeLockAndIconApi.f)(Object.keys(globalLoading).length > 0);
  let [eP, eE] = (0, React.useState)(false),
    [eT, eU] = (0, React.useState)(false),
    {
      scheduleSync,
      syncEventRef,
      syncDetails,
      syncStats
    } = (0, SessionApi.S)(),
    eW = syncDetails?.unsyncedChats,
    eH = (0, React.useMemo)(() => new Map((eW || []).map(({
      chatID: e,
      reason
    }) => [e, reason])), [eW]),
    {
      setUserMemories
    } = (0, SessionSection1.f)(),
    [, eK] = useDeletedMemoryIDs([]),
    eV = (0, React.useRef)({}),
    [e$, eY] = (0, React.useState)(false),
    [eJ, eZ] = (0, React.useState)(false),
    [initialGithubUrl, setInitialGithubUrl] = (0, React.useState)(null),
    [e0, e1] = (0, React.useState)(false),
    e2 = (0, NextRouter.useRouter)(),
    query = e2.query,
    [data2, setData2] = (0, React.useState)(null),
    [e6, e7] = (0, React.useState)(false),
    {
      registerHandler,
      unsubscribe
    } = function (e = {}) {
      let t = defineProperties(hq({}, hE), getOwnPropertyDescriptors({
          cookie: hq(hq({}, hE.cookie), e?.cookie),
          desktop: hq(hq({}, hE.desktop), e?.desktop),
          mobile: hq(hq({}, hE.mobile), e?.mobile)
        })),
        [s, a] = (0, React.useState)(t),
        [n, i] = (0, React.useState)(false),
        [r, l] = (0, React.useState)(false),
        o = (0, React.useRef)([]).current,
        d = (0, React.useRef)(false),
        {
          mobile,
          desktop,
          cookie
        } = s;
      d.current = r || n;
      let h = (0, React.useCallback)(() => {
          d.current || (i(true), o.filter(e => {
            var t, s;
            return (null == (t = e.context) ? void 0 : t.filter(e => "onDesktop" !== e && "onMobile" !== e).length) === 0 || (null == (s = e.context) ? void 0 : s.includes("onTrigger"));
          }).forEach(hM));
        }, []),
        x = (0, React.useCallback)(() => {
          h_.set(cookie.key, "true", {
            expires: cookie.daysToExpire,
            sameSite: "Strict"
          }), o.filter(e => {
            var t;
            return null == (t = e.context) ? void 0 : t.includes("onUnsubscribe");
          }).forEach(hM), l(true);
        }, [cookie?.key]),
        p = (0, React.useCallback)(() => {
          h_.remove(cookie?.key, {
            sameSite: "Strict"
          }), window.onbeforeunload = null, i(false), l(false);
        }, [cookie?.key]),
        f = (0, React.useCallback)(() => {
          p(), a(t);
        }, []),
        g = (0, React.useCallback)(e => {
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
        b = (0, React.useCallback)((e = hE) => {
          p(), a(t => defineProperties(hq(hq({}, t || {}), e || {}), getOwnPropertyDescriptors({
            cookie: hq(hq({}, t?.cookie || {}), e?.cookie || {}),
            desktop: hq(hq({}, t?.desktop || {}), e?.desktop || {}),
            mobile: hq(hq({}, t?.mobile || {}), e?.mobile || {})
          })));
        }, [s]);
      return (0, React.useEffect)(() => {
        l("true" === h_.get(cookie.key));
      }, []), (0, React.useEffect)(() => {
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
    } = (0, ThemeApi.f)("system"),
    {
      user,
      loadUser,
      cloudTokenPayload,
      loadCloudSyncTokenFromCookie,
      logout
    } = (0, HostedUserProviderApi.y)(),
    tl = cloudTokenPayload?.user ? `${cloudTokenPayload.user.id}:${cloudTokenPayload.iat}` : null,
    [enabledPluginsMap5, setEnabledPluginsMap5] = useEnabledPluginsMap5({}),
    [activatePlugins2, setActivatePlugins2] = useActivatePlugins2(true),
    [tm, th] = (0, React.useState)(false),
    [chatsLoaded, setChatsLoaded] = (0, React.useState)(false),
    [chatUniqeTags2, setChatUniqeTags2] = useChatUniqeTags2([]),
    [ty, tk] = (0, React.useState)(false),
    [tN, tC] = (0, React.useState)(false),
    [t_, tO] = (0, React.useState)(false),
    [tS, tL] = (0, React.useState)(false),
    [plugin, setPlugin] = (0, React.useState)(null),
    [tA, tP] = (0, React.useState)(false),
    [extensionURLs] = useExtensionURLs([]),
    [tT, tD] = (0, React.useState)(null),
    tU = (0, React.useCallback)(e => tD(e ? "security" : null), []),
    [autoArchiveOldChats] = useAutoArchiveOldChats(""),
    [autoDeleteArchivedChats] = useAutoDeleteArchivedChats(""),
    [tB, tq] = (0, React.useState)(false),
    [remindBackupDone2] = useRemindBackupDone2(false),
    [tH, tG] = (0, React.useState)(false),
    [shouldScrollToMessage, setShouldScrollToMessage] = (0, React.useState)(""),
    [syncInitiatedOnDevice, setSyncInitiatedOnDevice] = useSyncInitiatedOnDevice(false),
    [tX] = (0, React.useState)(() => !!syncStats?.lastSyncAt),
    [tQ, t0] = (0, React.useState)(false),
    t1 = !!(serverHostConfig.managed && user && "anonymous" !== user.externalUserID),
    t2 = t1 && !!cloudTokenPayload?.user && !tX && !tQ,
    [t5, t4] = (0, React.useState)(""),
    [character, setCharacter] = (0, React.useState)(null),
    [t7] = (0, UserCharactersHookApi.f)(null),
    t9 = (0, React.useMemo)(() => hostConfig.systemCharacters || [], [hostConfig.systemCharacters]),
    [currentTab, setCurrentTab] = (0, React.useState)("chat"),
    [st, ss] = (0, React.useState)(false),
    [sa, sn] = (0, React.useState)(false),
    [si, sr] = (0, React.useState)(false),
    [sl, so] = (0, React.useState)(false),
    [sentFirstMessage2, setSentFirstMessage2] = useSentFirstMessage2(false),
    [su, sm] = (0, React.useState)(false),
    [sh, sp] = (0, React.useState)(false),
    [currentOpenProjectSettingsPopup, setCurrentOpenProjectSettingsPopup] = (0, React.useState)(null),
    [chatID2, setChatID2] = (0, React.useState)(null),
    sv = (0, React.useCallback)(e => [...(t7 || []), ...(t9 || [])].find(t => t.id === e), [t7, t9]),
    [sw, sy] = (0, React.useState)(query?.agent ? sv(query.agent) : null),
    [viewArchivedChats, setViewArchivedChats] = (0, React.useState)(false),
    [showFirstMsgTooltip, setShowFirstMsgTooltip] = (0, React.useState)(false),
    [sO, sS] = (0, React.useState)(false),
    [sM, sI] = (0, React.useState)(false),
    [initialChatSystemMessage, setInitialChatSystemMessage] = (0, React.useState)(""),
    [sE, sT] = (0, React.useState)(false),
    [sU, sR] = (0, React.useState)(false),
    [sz, sF] = (0, React.useState)(null),
    [sB] = p$(ChatUtilitiesApi.zB),
    [resetOpenAIProxyAt, setResetOpenAIProxyAt] = useResetOpenAIProxyAt(0),
    [currentCompletionEndpoint, setCurrentCompletionEndpoint] = useCurrentCompletionEndpoint("https://api.openai.com/v1/chat/completions"),
    [sK, sV] = (0, React.useState)(false),
    s$ = !tA && (hostConfig.hosted ? hostConfig.requireLicenseKey : false === licenseVerified),
    sY = Number.isInteger(hostConfig?.sidebarColorHue) ? hostConfig?.sidebarColorHue : sB,
    sJ = (0, React.useCallback)(({
      action,
      memory
    } = {}) => {
      memory?.id && ("delete" === action && eK(e => [...e, memory.id]), setUserMemories(s => "delete" === action ? (0, MemoryCommandRuntimeSection3.n)({
        store: s,
        id: memory.id
      }).store : (0, MemoryCommandRuntimeSection3.C)({
        store: s,
        memory
      }).store), scheduleSync());
    }, [setUserMemories, eK, scheduleSync]),
    sZ = (0, React.useMemo)(() => ({
      "--sidebar-menu-color": (0, ChatUtilitiesApi.hueToColor)({
        hue: sY,
        level: 17,
        saturation: 49
      }),
      "--sidebar-color": (0, ChatUtilitiesApi.hueToColor)({
        hue: sY,
        level: 5,
        saturation: 76
      }),
      "--popup-color": (0, ChatUtilitiesApi.hueToColor)({
        hue: sY,
        level: isDarkMode ? 20 : 5
      }),
      "--workspace-color": (0, ChatUtilitiesApi.hueToColor)({
        hue: sY,
        level: 18,
        saturation: 29
      }),
      "--main-dark-color": "#1b1d21",
      "--main-dark-popup-color": "#1A1C1F",
      "--brand-color": (0, ChatUtilitiesApi.f7)({
        hue: sY
      })
    }), [sY, isDarkMode]),
    sX = (0, React.useRef)(() => {}),
    sQ = (0, React.useCallback)(e => {
      e && (setChats(t => t.map(t => {
        let s = e[t.id];
        if (!s) return t;
        let a = (0, ChatUtilitiesApi.normalizeChats)([s])[0];
        return {
          ...t,
          ...a
        };
      })), window.localStorage.setItem("TM_crossTabLastSynced", new Date().getTime()));
    }, []),
    s0 = (0, React.useCallback)(async (e, t = true) => {
      sQ(await chatStoreRef.current.bulkUpdateChatFields(e.reduce((e, s) => (e[s] = {
        archivedAt: t ? new Date() : null,
        syncedAt: null
      }, e), {}))), scheduleSync();
    }, [sQ, scheduleSync, chatStoreRef]),
    s1 = (0, React.useCallback)(async ({
      withArchived = viewArchivedChats
    } = {}) => {
      try {
        let t = await chatStoreRef.current.getAllChats({
            withArchived
          }),
          s = false;
        return setChats(e => (0, ChatUtilitiesApi.ZI)(e, t) ? (s = true, t) : e), setChatsLoaded(true), s && setChatUniqeTags2((0, ChatUtilitiesApi.xP)(t)), t;
      } catch (error) {
        SentryBrowser.y(error, {
          extra: {
            source: "load-chat-error"
          }
        }), console.error("load chat error", error);
      }
    }, [setChatUniqeTags2, viewArchivedChats]),
    s2 = (0, React.useCallback)(() => {
      let e = JsCookie.f.get("typingmindcloud_token");
      licenseVerified && hasValidActiveProvider && !remindBackupDone2 && !e && ar();
    }, [licenseVerified, remindBackupDone2, hasValidActiveProvider]),
    s5 = (0, React.useCallback)(async e => {
      initialChatIdRef.current = (0, ChatUtilitiesApi.createShortId)(), await chatControllersRef.current.addChats([{
        id: e,
        messages: [],
        attachmentRegistry: {}
      }]);
    }, []),
    s4 = (0, React.useCallback)(async e => {
      initialChatIdRef.current = (0, ChatUtilitiesApi.createShortId)(), setSentFirstMessage2(true), await chatStoreRef.current.addChats([e]), await s1(), setViewArchivedChats(false), e.title && b(e.title), window.location.hash.startsWith("#chat=") || (window.location.hash = "#chat=" + e.id), s2();
    }, [s2, b, setSentFirstMessage2, s1]),
    s3 = e => {
      setCurrentTab(e), "chat" === e ? window.history.replaceState(void 0, void 0, window.location.pathname) : (window.history.replaceState(void 0, void 0, "#" + e), setViewArchivedChats(false));
    },
    s6 = (0, React.useCallback)(async ({
      clonedChat,
      defaultEditting,
      character: a
    } = {}) => {
      let n = initialChatIdRef.current;
      return clonedChat ? (clonedChat.newID ? (n = clonedChat.newID, delete clonedChat.newID) : n = (0, ChatUtilitiesApi.createShortId)(), defaultEditting ? setDefaultEdittingIndex(clonedChat.messages.length - 1) : setDefaultEdittingIndex(-1), b(clonedChat.chatTitle), await s4({
        ...clonedChat,
        id: n,
        createdAt: new Date()
      })) : (b(""), setDefaultEdittingIndex(-1)), s3("chat"), setChatID(n), setLastOpenedChatID(n), sy(a), window.history.replaceState(void 0, void 0, "#chat=" + n), setTimeout(() => {
        window.document.getElementById("chat-input-textbox")?.focus();
      }, 100), n;
    }, [s4, setLastOpenedChatID]),
    s7 = (0, React.useCallback)(e => {
      let t = (0, ChatUtilitiesApi.createShortId)(),
        s = sv?.(e.settings?.assignedAgentID);
      s6({
        clonedChat: {
          newID: t,
          folderID: e.id,
          messages: [],
          preview: Locale.f._({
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
    s9 = (0, React.useCallback)(async e => {
      await chatStoreRef.current.getChatsByIDs(e).then(e => {
        e.forEach(e => {
          (0, ChatStorageSection6.O)(e).forEach(e => (0, ChatStorageSection8.I)(e.localBlobID));
        });
      }), await chatStoreRef.current.deleteChatsByIDs(e), setDeletedChatIDs(t => [...t, ...e]), await s1(), setChatID(t => (e.includes(t) && s6(), t)), scheduleSync();
    }, [s1, scheduleSync, setDeletedChatIDs, s6]),
    s8 = (0, React.useCallback)(async e => {
      s0(e, true);
    }, [s0]),
    ae = (0, React.useCallback)(async (e, t) => {
      let s = getChatController(e),
        a = await s.bulkUpdateChatFields({
          [e]: t
        });
      return s === chatControllersRef.current || (sQ(a), scheduleSync()), a;
    }, [sQ, scheduleSync]),
    as = (0, React.useCallback)(async e => {
      let t,
        s = (0, ChatUtilitiesApi.cloneValue)(e),
        a = e.id || e.chatID;
      (0, ChatStorageSection6.q)(s).forEach(e => {
        e.uuid = (0, UuidUtilitiesApi.f)(), e.createdAt = new Date(), e.updatedAt = void 0;
      }), s = {
        ...s,
        chatID: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        syncedAt: null,
        syncMetadata: void 0,
        tokenUsage: null
      };
      let n = (0, ChatStorageSection6.O)(s),
        i = await Promise.all(n.map(async e => {
          let t = await (0, ChatStorageSection8.W)(e.localBlobID);
          if (!t) throw Error(`Local blob not found while forking chat, blobID: ${e.localBlobID}, chatID: ${a}`);
          return {
            blobInfo: e,
            fileBlob: t,
            id: (0, UuidUtilitiesApi.f)()
          };
        }));
      for (let {
        blobInfo,
        id: t
      } of i) for (let n of [blobInfo.path, blobInfo.duplicateBlobPath].filter(Boolean)) if (!(0, ObjectPathPatcher)({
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
        o = (0, ChatStorageSection6.U)(s),
        d = new Set(o.filter(e => new URL(e.url).origin !== window.location.origin)),
        c = new Map((await (0, SyncBlobPresigningApi.f)([...d])).map(e => [e.blobID, e.url]));
      for (let e of o) {
        let t = d.has(e) ? c.get(e.blobID) : e.url;
        if (!t) throw Error(`Failed to access blob URL: ${e.url}`);
        let s = await (0, PresignedResourceFetchApi.p)(t);
        if (!s) throw Error(`Failed to clone blob from URL: ${e.url}`);
        l.push({
          blobInfo: e,
          fileBlob: s,
          id: (0, UuidUtilitiesApi.f)()
        });
      }
      if (!requiresManagedProvider) return l.forEach(({
        blobInfo,
        id: t
      }) => {
        if (!(0, ObjectPathPatcher)({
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
      }) => (0, ChatStorageSection8.y)({
        id: e,
        blob: fileBlob
      }))), s;
      let u = new AsyncPriorityQueueApi.f({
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
          } = await (0, ChatUtilitiesApi.uploadChatFile)({
            file: n
          });
          if (errorMessage) throw Error(errorMessage);
          let o = {
            at: new Date(),
            blobID,
            url: blobURL
          };
          for (let t of [blobInfo.path, blobInfo.duplicateBlobPath].filter(Boolean)) if (!(0, ObjectPathPatcher)({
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
    aa = (0, React.useCallback)(async (e, {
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
        console.error("Fork chat error:", error), SentryBrowser.y(error, {
          extra: {
            source: "fork-chat-error",
            chatID
          }
        }), sF(error), sR(true);
      } finally {
        clearTimeout(i);
      }
    }, [chatID, s6, as]),
    an = (0, React.useCallback)(async e => {
      let t;
      try {
        t = setTimeout(() => {
          sR(true);
        }, 150);
        let s = e.chatTitle || Locale.f._({
            id: "q2-WzE"
          }),
          a = await as({
            ...e,
            chatTitle: Locale.f._({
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
        console.error("Restore chat error:", error), SentryBrowser.y(error, {
          extra: {
            source: "restore-chat-error",
            chatID
          }
        }), sF(error), sR(true);
      } finally {
        clearTimeout(t);
      }
    }, [chatID, s6, as]),
    ai = (0, React.useCallback)(async e => {
      try {
        let t = await chatStoreRef.current.getChatData(e);
        if (!t) return;
        let s = t.chatTitle || Locale.f._({
            id: "q2-WzE"
          }),
          n = await as({
            ...t,
            chatTitle: Locale.f._({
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
        console.error("Duplicate chat error:", error), SentryBrowser.y(error, {
          extra: {
            source: "duplicate-chat-error",
            chatID: e
          }
        }), sF(error), sR(true);
      }
    }, [s6, as]);
  (0, MountEffectHook)(() => {
    let {
        exec,
        returnValues
      } = (0, ChatUtilitiesApi.u7)(),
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
    return exec(() => void (serverHostConfig?.defaultDarkTheme && !(0, StorageApi.o)().getItem("TM_useThemeMode") && setThemeMode("dark"))), exec(() => void ((query?.import_character || query?.character) && sm(true))), exec(() => void (query?.import_plugin && eZ(true))), exec(() => {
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
      if ((0, ChatUtilitiesApi.ca)()) if ("function" == typeof window.document.hasStorageAccess) window.document.hasStorageAccess().then(function (e) {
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
      let e = (0, LocalizationSection1.p)();
      e && (0, AccountSection1.f)("marketing-arrival", e);
    }), exec(() => void ("http:" === window.location.protocol && "localhost" !== window.location.hostname && window.location.hostname !== SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_LOCAL_HOSTNAME && tC(true))), exec(() => void (ao() && setShowFirstMsgTooltip(true))), exec(() => void (serverHostConfig?.managed && serverHostConfig?.licenseToken && setTimeout(() => {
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
      SentryBrowser.y(e, {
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
      let e = JsCookie.f.get("typingmindcloud_token");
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
      (0, ClientCacheApi.K)();
    }), exec(() => {
      let e;
      return e = async () => {
        let e = (0, ChatUtilitiesApi.h7)(window.location.href);
        if (e?.chatId) {
          let t = await chatStoreRef.current.getChatData(e.chatId);
          t && ap(t, void 0, {
            replaceURL: false
          });
        }
      }, window.addEventListener("hashchange", e, false), () => {
        window.removeEventListener("hashchange", e, false);
      };
    }), exec(() => void (resetOpenAIProxyAt && Date.now() > resetOpenAIProxyAt && (setCurrentCompletionEndpoint(ApplicationConstantsApi.y[0]), setResetOpenAIProxyAt(0)))), exec(() => void ((0, RuntimeEnvironmentApi.m)(window.location.origin) && initializePaddle({
      environment: (0, RuntimeEnvironmentSection1.V)(),
      token: SharedEnvironmentApi.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN
    }))), () => {
      returnValues.forEach(e => e());
    };
  }), (0, React.useEffect)(() => {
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
  }, [s1, syncEventRef, syncInitiatedOnDevice]), (0, React.useEffect)(() => {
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
  }, [query, sw, sv, e2, hostConfig.loginRequired]), (0, React.useEffect)(() => {
    Object.entries(sZ).forEach(([e, t]) => {
      document.body.style.setProperty(e, t);
    });
  }, [sZ]), (0, React.useEffect)(() => {
    window.scrollTo(0, 0);
  }, [currentTab]), (0, React.useEffect)(() => {
    isDarkMode ? document.documentElement.classList.add("dark") : document.documentElement.classList.remove("dark");
  }, [isDarkMode]), (0, React.useEffect)(() => {
    null !== licenseVerified && (licenseVerified || hostConfig?.managed ? unsubscribe() : registerHandler({
      id: "openModal",
      handler: () => {
        !window.document.getElementById("headlessui-portal-root") && (licenseVerified || hostConfig?.managed ? unsubscribe() : (0, RuntimeEnvironmentApi.m)(window.location.origin) && sp(true));
      }
    }));
  }, [licenseVerified, hostConfig, registerHandler, unsubscribe]);
  let ar = () => {
    ["https://setapp.typingcloud.com", "https://www.typingmind.com", "http://localhost:8151"].includes(window.location.origin) && tq(true);
  };
  (0, React.useEffect)(() => {
    if (hostConfig.managed || hostConfig.hosted) return void e1(true);
    if (null !== licenseVerified) {
      if (true === licenseVerified) return void e1(true);
      setTimeout(() => {
        let uRLSearchParams = new URLSearchParams(window.location.search);
        if (uRLSearchParams.get("thankyou") || uRLSearchParams.get("paddle_transaction_id") || "#thankyou" === window.location.hash || window.__STOP_LANDING_PAGE) return void e1(true);
        if ("#show-license" === window.location.hash) e1(true), q(true);else {
          let e = () => {
            let e = tj(tf);
            tP(true), (0, AccountSection1.f)("show-landing-page", {
              [tf]: e
            });
          };
          if (!((0, RuntimeEnvironmentApi.m)(window.location.origin) && !(0, LocaleCookieApi.D)())) return void e();
          let t = (0, LocaleCookieApi.v)();
          if ((0, LocaleCookieApi.V)(t), t === Locale.f.locale) return void e();
          (0, LocalizationApi.f)(t).then(() => {
            document.documentElement.setAttribute("lang", Locale.f.locale);
          }).finally(e);
        }
      }, 500);
    }
  }, [hostConfig, licenseVerified]);
  let al = (0, React.useCallback)(async e => await chatStoreRef.current.getChatData(e), []),
    ao = () => !!new URLSearchParams(window.location.search).get("send-first-message"),
    ad = (0, React.useCallback)(() => {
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
      setLastVerifiedToken(e), setLicensePayload(await (0, ChatUtilitiesApi.cx)(e));
    },
    au = (0, React.useCallback)(async () => {
      if (serverHostConfig?.managed === true && !serverHostConfig?.requireLicenseKey && user && "anonymous" === user.externalUserID) return void setLicenseVerified(true);
      if (!lastVerifiedToken && !serverHostConfig?.licenseToken) {
        setLicenseVerified(false), setLicensePayload(null);
        return;
      }
      try {
        let e = await (0, ChatUtilitiesApi.cx)(serverHostConfig?.licenseToken || lastVerifiedToken);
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
    am = (0, React.useCallback)(async e => {
      if (!e) {
        setLicenseVerified(false), setLicensePayload(null);
        return;
      }
      try {
        let t = await (0, ChatUtilitiesApi.ZY)({
          key: e
        });
        if (t.status >= 500 || 429 === t.status) return void (await au());
        if (t.status >= 400) {
          let e = await t.json();
          setLicenseError(e), e.limitReached ? (setLicenseVerified(false), setLicensePayload(null), setTimeout(() => {
            q(true);
          }, 1e3)) : e.deviceUnlinked ? (setLicenseVerified(false), setLicensePayload(null), setLastVerifiedToken(""), setTimeout(() => {
            q(true), setLicenseKey4(""), (0, StorageApi.T)().del("INSTANCE_ID");
          }, 1e3)) : (console.error(e), await au());
          return;
        }
        if (!t.ok) {
          console.error(t), await au();
          return;
        }
        let s = await t.json();
        try {
          let e = await (0, ChatUtilitiesApi.cx)(s.token);
          s.instanceID && (await (0, StorageApi.T)().set("INSTANCE_ID", s.instanceID)), setLastVerifiedToken(s.token), setLicensePayload(e);
        } catch (error) {
          console.error(error), setLicenseVerified(false);
          return;
        }
        return setLicenseKey4(e), setLicenseError(null), setLicenseVerified(true), true;
      } catch (error) {
        console.error(error), await au();
      }
    }, [setLicenseVerified, setLicenseError, setLicensePayload, setLicenseKey4, setLastVerifiedToken, au]),
    ah = (0, React.useRef)(Date.now());
  (0, React.useEffect)(() => {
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
  }, [licenseKey4, am, serverHostConfig?.managed, serverHostConfig?.requireLicenseKey]), (0, React.useEffect)(() => {
    sX.current = () => {
      !lastVerifiedToken && licenseKey4 && am(licenseKey4);
    };
  }, [lastVerifiedToken, licenseKey4, am]), (0, React.useEffect)(() => {
    let e = {};
    cloudTokenPayload?.user?.id && (e.id = cloudTokenPayload.user.id), licensePayload?.payload?.licenseID && (e.licenseID = licensePayload.payload.licenseID), Object.keys(e).length && SentryBrowser.N(e);
  }, [licensePayload, cloudTokenPayload]), (0, React.useEffect)(() => {
    requiresManagedProvider && cloudTokenPayload?.user && !user && sV(true);
  }, [requiresManagedProvider, cloudTokenPayload, user]);
  let ax = async () => {
      requiresManagedProvider && user && ((await loadUser()) || window.location.reload());
    },
    ap = (0, React.useCallback)((e, t, {
      replaceURL = true
    } = {}) => {
      replaceURL && window.history.replaceState(t, void 0, "#chat=" + e.id), setChatID(e.id), setCurrentTab("chat"), setLastOpenedChatID(e.id), b(e.title), setDefaultEdittingIndex(-1), t?.search && setShouldScrollToMessage(Date.now());
    }, [setChatID, setLastOpenedChatID, b, setDefaultEdittingIndex, setShouldScrollToMessage]),
    af = (0, React.useCallback)(async e => {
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
  (0, React.useEffect)(() => {
    if (chats.length && !e$ && (eY(true), window.location.hash.startsWith("#chat="))) {
      let {
          chatId
        } = (0, ChatUtilitiesApi.h7)(window.location.href),
        t = chats.find(t => t.id === chatId);
      t && ap(t, void 0, {
        replaceURL: false
      });
    }
  }, [chats, e$, ap]);
  let ag = (0, React.useCallback)(() => {
      th(true);
    }, []),
    aj = (0, React.useCallback)(async (e, t) => {
      let s = eV.current[e];
      s ? s?.updateChatTitle(t) : ae(e, {
        chatTitle: t,
        syncedAt: null
      });
    }, [ae]),
    av = (0, React.useCallback)(async (e, t) => {
      sQ(await chatStoreRef.current.bulkUpdateChatFields({
        [e]: {
          tags: t,
          syncedAt: null
        }
      })), scheduleSync();
    }, [scheduleSync, sQ]),
    aw = (0, React.useCallback)(() => {
      sI(true);
    }, []),
    ay = (0, React.useCallback)(() => {
      th(true);
    }, []),
    ak = (0, React.useCallback)(async e => {
      let t = e.id;
      sQ(await chatStoreRef.current.bulkUpdateChatFields({
        [t]: {
          favoritedAt: e.favoritedAt ? null : new Date(),
          syncedAt: null
        }
      })), scheduleSync();
    }, [scheduleSync, sQ]),
    aN = (0, React.useCallback)(async e => {
      s0([e], false);
    }, [s0]),
    aC = (0, React.useCallback)(async e => {
      s0(e, false);
    }, [s0]),
    a_ = (0, React.useCallback)(async e => {
      s0([e], true);
    }, [s0]),
    aO = (0, React.useCallback)(() => {
      let e = Math.floor((Date.now() - ea) / 1e3);
      false === licenseVerified && e > 120 && (es(true), en(Date.now()));
    }, [ea, licenseVerified]),
    aL = (0, React.useCallback)(e => {
      e > 3 && aO(), ao() && e > 0 && (sS(true), ad());
    }, [ad, aO]),
    aM = () => {
      eS(true);
    },
    aI = e => {
      let t = Object.values(ChatUtilitiesApi.shareTypes).includes(e);
      setInitialType(t ? e : null), t && ee(e => e + 1), Y(true);
    },
    aA = (0, React.useCallback)(e => {
      setChatID2(e);
    }, []),
    aP = (0, React.useCallback)(async e => {
      let s = {
        data: {
          chats: await chatStoreRef.current.getChatsByIDs(e)
        }
      };
      if (ChatUtilitiesApi.iy) {
        let e = Locale.f._({
          id: "N1xAiY"
        });
        try {
          (0, ReactHotToast.c)(t => <div className={"flex items-center justify-between gap-2 text-red-500 font-semibold"}>
                {[<span className={"text-sm"}>
                    {<Translation.O id={"p6dT0Z"} />}
                  </span>, <button data-element-id={"export-copy-json-button"} className={"whitespace-nowrap inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"} onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(s)), ReactHotToast.c.dismiss(t.id), ReactHotToast.c.success(e);
            }}>
                    {<Translation.O id={"kjMqSj"} />}
                  </button>]}
              </div>);
        } catch (error) {
          ReactHotToast.c.error(Locale.f._({
            id: "txJZaW"
          }));
        }
      } else {
        let date = new Date(),
          a = serverHostConfig?.displayBrand === "TypingMind" || serverHostConfig?.displayBrand === "Typing Mind" ? "_typingmind" : serverHostConfig?.subdomain ? "_" + serverHostConfig?.subdomain : "",
          n = `${(0, DateFns.f)(date, "yyyyMMdd_HHmmss")}${a}_chats.json`,
          i = new Blob([JSON.stringify(s)], {
            type: "application/json"
          }),
          r = URL.createObjectURL(i),
          l = document.createElement("a");
        l.setAttribute("href", r), l.setAttribute("download", n), document.body.appendChild(l), l.click(), l.remove(), URL.revokeObjectURL(r);
      }
    }, [serverHostConfig]),
    aE = (0, React.useCallback)(async (e, t) => await chatStoreRef.current.searchChats(e, t), []),
    aT = (0, React.useCallback)(() => {
      eE(true);
    }, []),
    aD = (0, React.useCallback)(e => {
      e ? (tL(true), setPlugin(e)) : s3("plugins");
    }, []),
    aU = (0, React.useCallback)(async (e, t) => {
      sQ(await chatStoreRef.current.bulkUpdateChatFields(e.reduce((e, s) => (e[s] = {
        folderID: t,
        updatedAt: new Date(),
        syncedAt: null
      }, e), {}))), scheduleSync();
    }, [scheduleSync, sQ]),
    aR = (0, React.useCallback)(e => !!hostConfig.managed || (0, ChatUtilitiesApi.JV)(e, licensePayload), [licensePayload, hostConfig]),
    az = hostConfig.defaultCharacterID ? t9.find(e => e.id === hostConfig.defaultCharacterID) : void 0,
    aF = (0, ChatUtilitiesApi.isChatFeatureEnabled)("showWorkspaceBar", hostConfig.chatFeatures),
    aB = (0, React.useMemo)(() => ({
      serverHostConfig: serverHostConfig,
      licensePayload,
      userCanUse: aR,
      lastVerifiedToken,
      userDataStoreRef: chatStoreRef,
      decryptPassword: t5
    }), [serverHostConfig, licensePayload, aR, lastVerifiedToken, t5]);
  if (fatalError) return <ChatPageView />;
  if (hostConfig.externalAuthError) {
    let e = hostConfig.externalAuthConfig?.type || Locale.f._({
      id: "rtir7c"
    });
    return <div className={"flex items-center justify-center p-4 min-h-screen bg-[#f2edeb] flex-col gap-2"}>
        {[hostConfig.externalAuthConfig?.type === "setapp" ? <div className={"flex items-center justify-center gap-2"}>
              {<img src={"/assets/setapp-logo-vector.svg"} className={"h-48"} />}
            </div> : null, <div className={"font-semibold text-gray-500 text-center tracking-wide"}>
            {[<span>
                {<Translation.O id={"mX4AEN"} values={{
            externalAuthType: e
          }} />}
              </span>, <br />, <br />, <span className={"inline-flex items-center justify-center gap-2"}>
                {<Translation.O id={"cQKduU"} />}
              </span>, <br />, <br />, <Translation.O id={"xZ40r1"} />, <br />, <br />]}
          </div>, <details className={"max-w-lg mx-auto space-y-2"}>
            {[<summary className={"text-gray-500"}>
                {<span className={"hover:underline cursor-pointer font-semibold"}>
                    {<Translation.O id={"dxFcof"} />}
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
                  {<Translation.O id={"M1bUR8"} />}
                </div>, <div className={"flex items-center justify-center gap-2 flex-wrap"}>
                  {[<button data-element-id={"setapp-reload-button"} onClick={e => {
            e.currentTarget.disabled = true, setTimeout(() => {
              window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage("SETAPP_FORCE_RELOAD"), setTimeout(() => {
                window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage("SETAPP_REFRESH_TOKEN_FAILED");
              }, 3e3);
            }, 100);
          }} type={"submit"} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"}>
                      {<span>{<Translation.O id={"SkV4Zk"} />}</span>}
                    </button>, <button data-element-id={"setapp-continue-without-models-button"} onClick={e => {
            e.currentTarget.disabled = true, setTimeout(() => {
              let uRL = new URL(window.location.href);
              uRL.searchParams.set("fallbackAnonymous", "1"), window.location.href = uRL.toString();
            }, 100);
          }} type={"submit"} className={"inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-gray-800 bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-300 disabled:text-gray-500 gap-2"}>
                      {<span>{<Translation.O id={"2DF-3B"} />}</span>}
                    </button>]}
                </div>]}
            </div> : null]}
      </div>;
  }
  if (ty) return <div className={"flex items-center justify-center p-6 min-h-screen bg-gray-100 flex-col gap-4"}>
        {[<div className={"font-medium text-center text-gray-700"}>
            {<Translation.O id={"F7-g6U"} />}
          </div>, <button data-element-id={"embed-open-popup-button"} onClick={() => {
      window.open(window.location.href, "TypingMind", `width=${window.innerWidth},height=${window.innerHeight}`);
    }} className={"font-medium text-center text-blue-500 hover:underline text-sm"}>
            {<Translation.O id={"EItKmT"} />}
          </button>, <button data-element-id={"embed-open-tab-button"} onClick={() => {
      window.open(window.location.href, "_blank");
    }} className={"font-medium text-center text-blue-500 hover:underline text-sm"}>
            {<Translation.O id={"3b_hU4"} />}
          </button>]}
      </div>;
  if (tN) {
    let {
      protocol,
      hostname
    } = window.location;
    return <div className={"flex items-center justify-center p-6 min-h-screen bg-gray-100 flex-col gap-4"}>
        {[<div className={"font-medium text-center text-gray-700 max-w-md mx-auto"}>
            {<Translation.O id={"mtOkiP"} />}
          </div>, <div className={"font-medium text-center text-gray-700 max-w-md mx-auto"}>
            {[<div>
                {<Translation.O id={"GQEJXn"} values={{
            protocol
          }} />}
              </div>, <div>
                {<Translation.O id={"ptSjT1"} values={{
            hostname
          }} />}
              </div>]}
          </div>]}
      </div>;
  }
  return (0, AccountSecuritySectionSection1.N)(hostConfig.mfaRequirement) ? <div className={"custom-theme"}>
      {[<PageMetadata hostConfig={hostConfig} />, <MfaRequired requirement={hostConfig.mfaRequirement} workspaceName={hostConfig.name} onLogout={logout} logoutClearsLocalData={true} />]}
    </div> : hostConfig.loginRequired ? <ReactJsxRuntime.Fragment>
      {[<div className={"custom-theme"}>
          {[<PageMetadata hostConfig={hostConfig} />, <LoginPageBgView hostConfig={hostConfig} />]}
        </div>, hostConfig.customCode?.bodyCode ? <div dangerouslySetInnerHTML={{
      __html: hostConfig.customCode.bodyCode
    }} /> : null]}
    </ReactJsxRuntime.Fragment> : <ChatRuntimeContextApi.U value={aB}>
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
          {<Translation.O id={"nUFPp3"} />}
        </button>, <PluginsDialogView open={tS} setOpen={tL} plugin={plugin} />, serverHostConfig?.managed ? <AccountDialogView target={t2 ? null : tT} setTarget={tD} opensAfterLogin={true} /> : null, <BackupReminder open={tB} setOpen={tq} setOpenBackupSync={ex} />, <DialogApi.f data-element-id={"fork-chat-dialog"} open={sU} setOpen={() => {}} wide={true} showCloseButton={false}>
          {<div className={"text-center"}>
              {sz ? <ReactJsxRuntime.Fragment>
                  {[<div className={"text-xl font-semibold mb-4 text-center"}>
                      {<Translation.O id={"jlkjMY"} />}
                    </div>, <div>
                      {<Translation.O id={"ofDolX"} components={{
              0: <br />
            }} />}
                    </div>, <div className={"mt-5 sm:mt-6"}>
                      {<ThemedButton data-element-id={"close-modal-button"} type={"button"} theme={"slate"} onClick={() => {
              sR(false), sF(null);
            }}>
                          {<Translation.O id={"yz7wBu"} />}
                        </ThemedButton>}
                    </div>]}
                </ReactJsxRuntime.Fragment> : <ReactJsxRuntime.Fragment>
                  {[<div className={"text-xl font-semibold mb-4 text-center flex items-center justify-center gap-4"}>
                      {[<LoadingSpinner />, <span>{<Translation.O id={"WG6tc6"} />}</span>]}
                    </div>, <div>
                      {<Translation.O id={"8jBuvz"} components={{
              0: <br />
            }} />}
                    </div>]}
                </ReactJsxRuntime.Fragment>}
            </div>}
        </DialogApi.f>, <FirstSyncDialogView open={tH && user?.externalUserID !== "anonymous" && !t2} onClose={() => tG(false)} onPutToBackground={() => {
      tG(false), setSyncInitiatedOnDevice(true);
    }} />, <FirstSyncScreenView open={t2} />, <ReactTooltip.f className={"hidden sm:block"} id={"global"} effect={"solid"} style={{
      zIndex: 9999,
      fontSize: "13px",
      borderRadius: "7px",
      padding: "5px 10px"
    }} />, <DialogApi.f data-element-id={"share-character-dialog"} wide={true} open={!!character} setOpen={() => setCharacter(null)}>
          {<ShareAgent character={character} onOpenManageSharedLinks={() => {
        setCharacter(null), aI();
      }} showManageSharedLinks={!!aI} />}
        </DialogApi.f>, <DialogApi.f data-element-id={"support-dialog"} open={st} setOpen={ss} wide={true}>
          {<FeedbackSupportItemView />}
        </DialogApi.f>, <DialogApi.f data-element-id={"api-keys-dialog"} open={sa} setOpen={sn} showCloseButton={false} wide2={true}>
          {[<h2 className={"text-center text-xl font-bold"}>
              {<Translation.O id={"faXgrj"} />}
            </h2>, <ProviderSettingsApi.f isAPIKeyOptional={hostConfig?.isAPIKeyOptional} onCompleted={() => {
        sn(false);
      }} />]}
        </DialogApi.f>, <DialogApi.f data-element-id={"data-mode-dialog"} open={si} setOpen={() => {}} showCloseButton={false} wide2={true} position={"top"}>
          {<DataModeSelection licensePayload={licensePayload} savedLicenseKey={licenseKey4} onLocalOnlyModeConfirmed={() => {
        sr(false);
      }} onCloudSyncDone={() => {
        sr(false), loadCloudSyncTokenFromCookie(), scheduleSync();
      }} />}
        </DialogApi.f>, <DialogApi.f data-element-id={"cloud-login-dialog"} open={sl} setOpen={so} showCloseButton={false} max={true} padding={false}>
          {<div className={"flex w-full items-stretch justify-center sm:flex-row flex-col"}>
              {[<div className={"sm:w-1/2"}>
                  {<div className={"text-white p-8 bg-gradient-to-br from-blue-700 to-blue-600 h-full relative flex items-center justify-between flex-col gap-2 sm:gap-8"}>
                      {[<h2 className={"text-xl font-semibold tracking-wide flex items-center justify-start gap-2"}>
                          {[<ReactIconsLargeSolidPackApi.h className={"w-8 h-8"} />, <span>{<Translation.O id={"Ie5XDH"} />}</span>]}
                        </h2>, <div className={"hidden sm:block"}>
                          {[<div className={"my-2 flex items-center justify-start gap-2"}>
                              {[<CheckCircleFilledIcon className={"text-green-400"} />, <div>{<Translation.O id={"2UeFj9"} />}</div>]}
                            </div>, <div className={"my-2 flex items-center justify-start gap-2"}>
                              {[<CheckCircleFilledIcon className={"text-green-400"} />, <div>{<Translation.O id={"bbwmyn"} />}</div>]}
                            </div>, <div className={"my-2 flex items-center justify-start gap-2"}>
                              {[<CheckCircleFilledIcon className={"text-green-400"} />, <div>{<Translation.O id={"RQg3Qq"} />}</div>]}
                            </div>, <div className={"my-2 flex items-center justify-start gap-2"}>
                              {[<CheckCircleFilledIcon className={"text-green-400"} />, <div>{<Translation.O id={"sW2vKi"} />}</div>]}
                            </div>]}
                        </div>, <div className={"text-xs opacity-50"}>
                          {[<a data-element-id={"cloud-login-privacy-link"} target={"_blank"} href={"/privacy"} className={"hover:underline"}>
                              {<Translation.O id={"LcET2C"} />}
                            </a>, " | ", <a data-element-id={"cloud-login-terms-link"} target={"_blank"} href={"/terms"} className={"hover:underline"}>
                              {<Translation.O id={"xowcRf"} />}
                            </a>]}
                        </div>]}
                    </div>}
                </div>, <div className={"sm:w-1/2 p-4 flex items-center justify-center"}>
                  {<CloudLoginFormApi.f defaultEmail={licensePayload?.payload?.email} onLoggedIn={() => {
            so(false), loadCloudSyncTokenFromCookie(), scheduleSync({
              debounceMs: 200
            });
          }} />}
                </div>]}
            </div>}
        </DialogApi.f>, (0, ChatUtilitiesApi.isChatFeatureEnabled)("useProjectSettings", hostConfig.chatFeatures) ? <ProjectSettingsDialogView currentOpenProjectSettingsPopup={currentOpenProjectSettingsPopup} setCurrentOpenProjectSettingsPopup={setCurrentOpenProjectSettingsPopup} /> : null, <ImportAgentsDialog open={su} setOpen={sm} selectCharacter={e => s6({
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
    </ChatRuntimeContextApi.U>;
}
