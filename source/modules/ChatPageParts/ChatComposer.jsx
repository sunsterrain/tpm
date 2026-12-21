import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { renderChatHeader } from "./ChatComposerViews/ChatHeader.jsx";
import { renderConversationBody } from "./ChatComposerViews/ConversationBody.jsx";
import { renderComposerTextArea } from "./ChatComposerViews/ComposerTextArea.jsx";
import { renderComposerActions } from "./ChatComposerViews/ComposerActions.jsx";
import { renderSendControls } from "./ChatComposerViews/SendControls.jsx";
import { ActivePromotionHookApi, useDraftContent, o8, ChatUtilitiesApi, useFolderList, useDefaultModel, useDefaultSystemMessage, useCustomModels2, useCharacterSettings2, InstalledModelsHookApi, ProviderSettingsHookApi, DefaultModelParametersHookApi, useStreaming, useModelsSettings2, useThinkingOptions, OpenAIChatCompletionsAdapterSection2, useUserProfiles, useEnterToSend, useSoundMode, useVoiceAutoSend, useAutomaticTitle, useContextSummarySettings, ApplicationConstantsApi, useEnhancedRendering, useFinalizeResponseSettings2, useSearchEngine, SessionApi, useKeyboardShortcuts6, useShowPlayButton, useAutoSpeech, useEnabledPluginsMap2, useActivatePlugins, useUserPluginSettings, ChatRuntimeContextApi, useFontSize2, AttachmentReferenceResolverApi, de, useOpenEditorClicked, useSyncSettingsEnabledMap, useShowEstimatedCost2, usePinArtifacts, iK, FileFormatAndMimeUtilitiesApi, PluginIdentityApi, ChatUploads, SkillArchiveUtilitiesApi, usePluginOAuthTokens, useTitleGenerationSettings, o$, useEnableBackgroundMode, useEnableKB, useMemorySettings, MemoryCommandRuntimeSection5, SessionSection1, useContentWidth3, useCustomNumberMessagesToLoad2, useQueueDelaySeconds, OAuthClientApi, useHiddenInputActions, aJ, useEnableFloatingToolbar2, dt, InteractionHooksApi, useDropzone, AttachmentContentBuildersApi, ChatStorageSection8, ReactHotToast, Locale, Translation, MountEffectHookApi, JsCookie, UsageLimitUtilitiesSection1, ProviderCatalogApi, lo, UuidUtilitiesApi, MemoryCommandRuntimeSection3, ModelResponseSection5, ClientCacheApi, ModelResponseSection2, ModelResponseSection3, SyncBlobPresigningApi, ModelResponseSection4, SentryBrowser, oy, ChatStorageSection7, AccountSection1, LocaleCookieApi, SupportedLocaleCatalogApi, ExampleChatDataApi, ToolboxSection6, ChatUtilitiesSection1, MemoryCommandRuntimeSection1, BuiltInPluginCatalogApi, ChatStorageSection1, handleMessagesMessageUUID, ow, MirrorInRtlWidthView, DialogApi, ChatStorageSection12, ThemedButtonApi, AccountSection2, SaleCouponButtonApi, ConversationStart, AlignView, MathRendererApi, MessageRenderingApi, CheckIconApi, MessageContentApi, ChatPageView19, ReactIconsFiveGlyphPackApi, PluginIconApi, PluginOAuthAuthenticationApi, ChatPageView17, ChatPageView16, ChatPageView10, CloseIconApi, ReactIconsSevenGlyphPackApi, ReactIconsMediumPackApi, EditPencilIconApi, ReactTooltip, AttachmentAndImageViewerApi, PresignedResourceFetchApi, InfoCircleIconApi, ModelPicker, ChatPageView21, WidthHeightView17, ResolvedImageAndCharacterAvatarApi, ReactTextareaAutosize, TextRangeExtractorSection1, SearchShortcutButtonView, ds, ChatStorageSection13, ChatbotIconApi, ChatStorageApi, ChatStorageSection10, DocumentUploadAndTextInputSection1, ChatStorageSection14, ContentModelView, LoadingSpinnerApi, FillSecondaryfillView6, ChatPageView15, HeadlessuiReact, ChevronUpIconApi, ConfigurableToggleSwitchApi, LazyCanvas, LazyDocumentPreview, Lazymodule215107, Lazymodule242288, ConfirmationButtonApi, WebSearchSourcesDialogView, ModelAndProviderIconsApi, InputQueueView, AttachmentAndImageViewerSection2, AttachmentAndImageViewerSection4 } from "../ChatPage.jsx";
import * as React from "react";
import * as Lodash from "lodash";
import * as NextRouter from "next/router";
import { useKeyboardShortcut } from "./useKeyboardShortcut.jsx";
import { MessageUserAvatarButtonView } from "./MessageUserAvatarButtonView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ProjectInfo } from "./ProjectInfo.jsx";
import { ChatTitleMenuContainerView } from "./ChatTitleMenuContainerView.jsx";
import { PinnedCharacters } from "./PinnedCharacters.jsx";
import { CurrentCharacter } from "./CurrentCharacter.jsx";
import { DynamicContextResultsExpandButtonView } from "./DynamicContextResultsExpandButtonView.jsx";
import { ContextLengthLimitButtonView } from "./ContextLengthLimitButtonView.jsx";
import { ChatPageView9 } from "./ChatPageView9.jsx";
import { ChatPageView20 } from "./ChatPageView20.jsx";
import { ApiKeyProviders } from "./ApiKeyProviders.jsx";
import { CorsErrorEnableProxyButtonView } from "./CorsErrorEnableProxyButtonView.jsx";
import { BulkChatActions } from "./BulkChatActions.jsx";
import { DelayEnterView } from "./DelayEnterView.jsx";
import { EnabledPlugins } from "./EnabledPlugins.jsx";
import { ChatSearch } from "./ChatSearch.jsx";
import { AgentCombobox } from "./AgentCombobox.jsx";
import { PromptCombobox } from "./PromptCombobox.jsx";
import { VoiceInputButtonView } from "./VoiceInputButtonView.jsx";
import { ToggleKbButtonView } from "./ToggleKbButtonView.jsx";
import { ToggleThinkingButtonView2 } from "./ToggleThinkingButtonView2.jsx";
import { ToggleThinkingButtonView } from "./ToggleThinkingButtonView.jsx";
import { ChatRightPanelView } from "./ChatRightPanelView.jsx";
import { ModelSettingsDialog } from "./ModelSettingsDialog.jsx";
import { ChatLimitsDialog } from "./ChatLimitsDialog.jsx";
import { OutputSettingsDialogView } from "./OutputSettingsDialogView.jsx";
import { ToolCallDetails } from "./ToolCallDetails.jsx";
import { SelectionPanel } from "./SelectionPanel.jsx";
import { SideChat } from "./SideChat.jsx";
import { ChatSnapshotViewerDialogView } from "./ChatSnapshotViewerDialogView.jsx";
import { ShareArtifact } from "./ShareArtifact.jsx";
import { ResponseStatsDialog } from "./ResponseStatsDialog.jsx";
export function ChatComposer({
  chatID,
  overrideBotAvatarURL,
  setOpenBuy,
  onMessagesCountChanged,
  onTemporaryChatStarted = async () => {},
  onNewChatPersisted = async () => {},
  onNewChatRequested = () => {},
  onCreateNewChatInFolder = () => {},
  onNotification = () => {},
  onUnauthorized = () => {},
  sidebarOpen = true,
  sidebarWidth = 0,
  customBrandSection,
  useClientSideModel = true,
  preloadChatData,
  preloadUserData,
  defaultEdittingIndex = -1,
  onChatSelected,
  allowChangeModel,
  orgDefaultModel,
  welcomeMessage,
  showWelcomeMessage,
  chatFeatures,
  orgPrompts,
  footerMessage,
  onSpeechSettingClick,
  allowCustomModel,
  showBuyButton,
  onSidebarMenuClick,
  onCloseDesktopSidebar,
  orgModelSettings,
  systemCharacters,
  systemModels,
  searchTarget,
  authenticated,
  onUserProfileClick,
  defaultSelectedCharacter,
  allowResetCharacter = true,
  requireSelectCharacterBeforeChat,
  onGlobalModelSettingsClick,
  onOpenPluginsSetings,
  onForkChat,
  setOpenCharacterList,
  showNavBar = true,
  onOpenShareChatPopup,
  onExportChat,
  allowToShowCostEstimation,
  showFirstMsgTooltip,
  setShowFirstMsgTooltip,
  orgForcedCharacter,
  initialChatSystemMessage,
  chatController,
  setKBWelcomePopup,
  onRequestCloudLogin,
  onRestoreToNewChat,
  onOpenProjectSettings,
  onEditChatTitle,
  onDeleteChat,
  setCloudStorageExceedPopupData,
  onOpenManageSharedLinks
}) {
  let ev,
    ew,
    ey,
    ek,
    eN,
    eC,
    e_,
    eO,
    eS = (0, ActivePromotionHookApi.f)(),
    {
      percentOff,
      endDateShort
    } = eS || {},
    [loading, setLoading] = (0, React.useState)(!!chatController?.getIsLoading()),
    [eP, eE] = (0, React.useState)(""),
    [eT, eU] = (0, React.useState)(""),
    eR = (0, React.useRef)(onUnauthorized);
  (0, React.useEffect)(() => {
    eR.current = onUnauthorized;
  }, [onUnauthorized]);
  let [draftContent, setDraftContent] = useDraftContent({}),
    eq = preloadChatData ? chatID : "GLOBAL_NEW_CHAT_DRAFT_ID",
    [eW, eH] = (0, React.useState)(eq),
    eG = draftContent?.[eW],
    [messages, setMessages] = (0, React.useState)(preloadChatData?.messages || []),
    [attachmentRegistry, setAttachmentRegistry] = (0, React.useState)(preloadChatData?.attachmentRegistry || {}),
    [chatTitle, setChatTitle] = (0, React.useState)(preloadChatData?.chatTitle || ""),
    [eX, eQ] = (0, React.useState)(false),
    [e0, e1] = (0, React.useState)(null),
    [e2, e5] = (0, React.useState)(false),
    e4 = (0, React.useCallback)(e => {
      chatController.saveMessages(e);
    }, [chatController]),
    e3 = 0 === messages.length,
    [content, setContent] = (0, React.useState)(o8(eG) || defaultEdittingIndex > -1 && (0, ChatUtilitiesApi.getMessageText)(messages[defaultEdittingIndex]?.content) || ""),
    [folderList] = useFolderList([]),
    e8 = preloadChatData && folderList.find(e => e.id === preloadChatData.folderID),
    te = (0, ChatUtilitiesApi.isChatFeatureEnabled)("modelSettings", chatFeatures) ? e8?.settings?.model : null,
    tt = e3 && !te,
    [defaultModel, setDefaultModel] = useDefaultModel(ChatUtilitiesApi.defaultModelId),
    [defaultSystemMessage] = useDefaultSystemMessage(ChatUtilitiesApi.defaultSystemPrompt),
    [customModels2] = useCustomModels2([]),
    [characterSettings2] = useCharacterSettings2({}),
    to = preloadUserData?.userCharacters,
    td = 0 === (0, React.useMemo)(() => [...(to || []), ...(systemCharacters || [])].filter(Boolean).filter(e => (0, ChatUtilitiesApi.q0)({
      character: e,
      characterSettings: characterSettings2
    })), [to, systemCharacters, characterSettings2]).length ? "center" : "top",
    tc = (0, React.useCallback)(e => [...(to || []), ...(systemCharacters || [])].find(t => t.id === e), [to, systemCharacters]),
    {
      getModelInfo,
      getAvailableDefaultModel,
      installedModels,
      setUserInstalledModelIDs
    } = (0, InstalledModelsHookApi.f)(),
    {
      getProviderInfoByID,
      getProviderWithSettingsByID,
      checkProviderConfigured
    } = (0, ProviderSettingsHookApi.f)(),
    [fallbackCharacter, setFallbackCharacter] = (0, React.useState)(() => {
      if (preloadChatData) {
        let e = tc(preloadChatData.character?.id);
        return !e && e3 ? e8?.settings?.assignedAgentID ? tc(e8?.settings?.assignedAgentID) : null : e;
      }
      return defaultSelectedCharacter || null;
    }),
    ty = () => fallbackCharacter?.isEnforceDefaultModel && fallbackCharacter?.defaultModel ? {
      model: fallbackCharacter.defaultModel
    } : allowChangeModel ? preloadChatData?.model ? {
      model: preloadChatData.model,
      multiModels: preloadChatData?.selectedMultimodelIDs
    } : te ? {
      model: te
    } : {
      model: getAvailableDefaultModel(),
      multiModels: Array.isArray(defaultModel) ? defaultModel : null
    } : {
      model: orgDefaultModel
    },
    [fallbackModel, setFallbackModel] = (0, React.useState)(() => ty().model),
    tC = (0, React.useMemo)(() => customModels2.find(e => e.id === fallbackModel), [customModels2, fallbackModel]),
    t_ = (0, React.useMemo)(() => tC || getModelInfo(fallbackModel) || {
      ...getModelInfo(getAvailableDefaultModel()),
      isUsingFallbackModel: true
    }, [fallbackModel, getModelInfo, tC, getAvailableDefaultModel]),
    [selectedMultimodelIDs, setSelectedMultimodelIDs] = (0, React.useState)(() => {
      let {
          multiModels
        } = ty(),
        t = (Array.isArray(multiModels) ? multiModels : []).filter(e => getModelInfo(e));
      return t.length ? t : [t_.id];
    }),
    {
      defaultModelParameters,
      setDefaultModelParameters
    } = (0, DefaultModelParametersHookApi.f)(),
    [streaming] = useStreaming(true),
    [modelsSettings2] = useModelsSettings2({}),
    [thinkingOptions, setThinkingOptions] = useThinkingOptions(null),
    tT = (0, React.useMemo)(() => ({
      ...defaultModelParameters,
      streaming,
      systemMessage: initialChatSystemMessage || defaultSystemMessage,
      thinkingOptions: thinkingOptions?.enabled ? {
        enabled: true
      } : null
    }), [defaultModelParameters, streaming, defaultSystemMessage, initialChatSystemMessage, thinkingOptions]),
    tD = (0, React.useCallback)(e => {
      let t = getModelInfo(e),
        s = t?.reasoningSupported || t?.thinkingSupported;
      return {
        ...(t?.streamOutputSupported === false ? {
          streaming: false
        } : {}),
        ...(!s ? {
          reasoningEffort: null
        } : {}),
        ...(!t?.thinkingSupported ? {
          thinkingOptions: null
        } : {})
      };
    }, [getModelInfo]),
    tU = (0, React.useCallback)(({
      model: e,
      character: t
    }) => {
      let s = preloadChatData?.chatParams,
        a = (0, OpenAIChatCompletionsAdapterSection2.f)(t),
        n = modelsSettings2[e]?.overrideGlobalParams ? modelsSettings2[e].modelParameters : null,
        i = tD(e);
      return {
        ...tT,
        ...(s || a || n),
        ...i
      };
    }, [tT, tD, modelsSettings2, preloadChatData]),
    {
      streaming: streaming2,
      systemMessage,
      thinkingOptions: thinkingOptions2,
      ...tW
    } = tU({
      model: fallbackModel,
      character: fallbackCharacter
    }),
    [modelParameters, setModelParameters] = (0, React.useState)(tW),
    [streaming3, setStreaming3] = (0, React.useState)(streaming2),
    [systemMessage2, setSystemMessage2] = (0, React.useState)(systemMessage),
    [estimatedCost, setEstimatedCost] = (0, React.useState)(preloadChatData?.tokenUsage),
    [persisted, setPersisted] = (0, React.useState)(!!preloadChatData),
    [deltaMessage, setDeltaMessage] = (0, React.useState)({}),
    [userProfiles] = useUserProfiles([]),
    st = (0, React.useMemo)(() => (userProfiles || []).find(e => e.isCurrent), [userProfiles]),
    [enterToSend, setEnterToSend] = useEnterToSend(true),
    [soundMode] = useSoundMode(true),
    [si, sr] = (0, React.useState)(preloadChatData?.chatParams?.showOutputSettings || ""),
    [outputTone, setOutputTone] = (0, React.useState)(preloadChatData?.chatParams?.outputTone || ""),
    [outputLanguage, setOutputLanguage] = (0, React.useState)(preloadChatData?.chatParams?.outputLanguage || ""),
    [outputStyle, setOutputStyle] = (0, React.useState)(preloadChatData?.chatParams?.outputStyle || ""),
    [outputFormat, setOutputFormat] = (0, React.useState)(preloadChatData?.chatParams?.outputFormat || ""),
    [outputCustomInstructions, setOutputCustomInstructions] = (0, React.useState)((0, ChatUtilitiesApi.tc)(preloadChatData?.chatParams)),
    sC = !!(outputTone || outputLanguage || outputStyle || outputFormat || outputCustomInstructions),
    [voiceAutoSend] = useVoiceAutoSend(false),
    [sM, sI] = (0, React.useState)(false),
    [automaticTitle] = useAutomaticTitle(true),
    [contextSummarySettings] = useContextSummarySettings({
      enabled: true,
      prompt: ApplicationConstantsApi.J
    }),
    [enhancedRendering] = useEnhancedRendering(true),
    [finalizeResponseSettings2] = useFinalizeResponseSettings2({
      prompt: ApplicationConstantsApi.h
    }),
    [edittingIndex, setEdittingIndex] = (0, React.useState)(defaultEdittingIndex),
    [searchEngine] = useSearchEngine("google"),
    {
      syncStats
    } = (0, SessionApi.S)(),
    [keyboardShortcuts6] = useKeyboardShortcuts6(ChatUtilitiesApi.keyboardShortcuts),
    [skippedMessagesCount, setSkippedMessagesCount] = (0, React.useState)(0),
    [showPlayButton] = useShowPlayButton(false),
    [autoSpeech] = useAutoSpeech(false),
    [sY, sJ] = (0, React.useState)(false),
    [sZ, sX] = (0, React.useState)(false),
    [enabledPluginsMap2] = useEnabledPluginsMap2({}),
    [activatePlugins, setActivatePlugins] = useActivatePlugins(true),
    [userPluginSettings] = useUserPluginSettings({}),
    s5 = (0, ChatRuntimeContextApi.s)(),
    {
      firstAssistantMessage,
      assistantTitle,
      isAPIKeyOptional,
      exampleChats,
      charactersByMessageLimits = [],
      hasUsageLimits,
      metadata,
      managed,
      allowUserAPIKey,
      showKnowledgeBaseResults,
      currentUser
    } = s5.serverHostConfig || {},
    ah = currentUser?.externalUserID === "anonymous",
    ax = metadata?.fileUploadMaxTokens,
    ap = metadata?.finalizeResponsePrompt?.trim() || finalizeResponseSettings2?.prompt?.trim() || ApplicationConstantsApi.h,
    [af, ag] = (0, React.useState)(false),
    [aj, av] = (0, React.useState)(false),
    [fontSize2] = useFontSize2("small"),
    [ay, ak] = (0, React.useState)(false),
    [aN, aC] = (0, React.useState)({
      open: false,
      sources: []
    }),
    [a_, aO] = (0, React.useState)(defaultEdittingIndex > -1 && Array.isArray(messages[defaultEdittingIndex]?.content) && (0, AttachmentReferenceResolverApi.I)({
      content: messages[defaultEdittingIndex].content,
      attachments: attachmentRegistry
    }).filter(e => "text" !== e.type) || de(eG) || []),
    [aS, aL] = (0, React.useState)(false),
    [aM, aI] = (0, React.useState)(0),
    [aA, aP] = (0, React.useState)(new Set()),
    [aE, aT] = (0, React.useState)(new Map()),
    aD = (0, React.useMemo)(() => {
      let e = 0,
        t = 0;
      for (let s of a_) {
        let a = aE.get(s.id);
        a && (e += a.progress * a.total, t += a.total);
      }
      return t ? Math.floor(e / t * 100) : 0;
    }, [a_, aE]),
    [inert, setInert] = (0, React.useState)(false),
    az = (0, React.useRef)(false),
    aF = (0, React.useCallback)(() => {
      az.current = false, setInert(false);
    }, []),
    [aB, aq] = (0, React.useState)(new Set()),
    [aW, aH] = (0, React.useState)(false),
    [aG, aK] = (0, React.useState)(false),
    aV = !!content && aG,
    [openEditorClicked, setOpenEditorClicked] = useOpenEditorClicked(false),
    [aX, aQ] = (0, React.useState)(false),
    [model, setModel] = (0, React.useState)(false),
    [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({}),
    [inputQueue, setInputQueue] = (0, React.useState)([]),
    [showEstimatedCost2] = useShowEstimatedCost2(false),
    [a6, a7] = (0, React.useState)(true),
    [a8, ne] = (0, React.useState)(false),
    [pinArtifacts, setPinArtifacts] = usePinArtifacts(true),
    [results, setResults] = (0, React.useState)([]),
    ni = (0, ChatUtilitiesApi.isChatFeatureEnabled)("allowTemporaryChats", chatFeatures),
    [isTemporaryChat, setIsTemporaryChat] = (0, React.useState)(() => ni && !preloadChatData && fallbackCharacter?.temporaryChatByDefault === true),
    {
      activePanel,
      openPanel,
      closePanel
    } = function ({
      sidebarOpen: e,
      sidebarWidth: t,
      onCloseDesktopSidebar: s
    }) {
      let [a, n] = (0, React.useState)(null),
        i = (0, React.useCallback)(() => n(null), []),
        r = (0, React.useCallback)(e => {
          iK(e, t) || s(), n(e);
        }, [s, t]);
      return (0, React.useEffect)(() => {
        let s = () => {
          a && e && !iK(a, t) && i();
        };
        return s(), window.addEventListener("resize", s), () => window.removeEventListener("resize", s);
      }, [a, e, t, i]), {
        activePanel: a,
        openPanel: r,
        closePanel: i
      };
    }({
      sidebarOpen,
      sidebarWidth,
      onCloseDesktopSidebar
    }),
    np = activePanel?.type === "draft",
    ng = (0, React.useCallback)(() => {
      openPanel({
        type: "draft",
        editingIndex: edittingIndex
      });
    }, [openPanel, edittingIndex]);
  (0, React.useEffect)(() => {
    np && activePanel.editingIndex !== edittingIndex && closePanel();
  }, [np, activePanel, edittingIndex, closePanel]);
  let [nb, nj] = (0, React.useState)(null),
    nv = (0, React.useCallback)(({
      src,
      alt,
      name
    }) => nj({
      src,
      alt,
      name
    }), []),
    nw = (0, React.useCallback)(({
      attachment
    }) => {
      if ((0, FileFormatAndMimeUtilitiesApi.E)(attachment)) return void nj({
        attachment
      });
      let t = !!attachment.id && activePanel?.attachment?.id === attachment.id;
      activePanel?.type === "attachment" && t ? closePanel() : openPanel({
        type: "attachment",
        attachment
      });
    }, [activePanel, openPanel, closePanel]),
    ny = activePanel?.type === "chat-info",
    nk = (0, React.useCallback)(() => {
      ny ? closePanel() : openPanel({
        type: "chat-info",
        maxWidth: 450
      });
    }, [ny, openPanel, closePanel]),
    nN = (0, React.useCallback)(e => openPanel({
      type: "artifacts",
      id: e
    }), [openPanel]),
    {
      selectedArtifact,
      showNextLatestArtifact,
      artifactsGroupsMap,
      artifactVersions,
      selectArtifact
    } = function ({
      messages: e,
      selectedArtifactID,
      autoOpenEnabled,
      onSelect,
      onClose
    }) {
      let i = (0, React.useRef)(false),
        r = (0, React.useMemo)(() => e.flatMap(e => "tm_multi_responses" === e.type ? e.responses.flatMap(e => e.messages) : e).filter(ChatUtilitiesApi.B5), [e]),
        l = (0, React.useMemo)(() => {
          let e = new Map();
          for (let t = r.length - 1; t >= 0; t--) {
            let s = r[t],
              a = (0, PluginIdentityApi.f)(s),
              n = e.get(a);
            n ? n.unshift(s) : e.set(a, [s]);
          }
          return e;
        }, [r]),
        o = (0, React.useMemo)(() => {
          let e = new Map();
          for (let t of l.values()) t.forEach((s, a) => {
            e.set(s.uuid, {
              versionNumber: a + 1,
              versionCount: t.length
            });
          });
          return e;
        }, [l]),
        d = (0, React.useCallback)(e => {
          r.some(t => t.uuid === e) && onSelect(e);
        }, [r, onSelect]),
        c = (0, React.useCallback)(() => {
          i.current = true;
        }, []);
      (0, React.useEffect)(() => {
        i.current && (i.current = false, r.length && autoOpenEnabled && window.innerWidth >= 1024 && onSelect(r[r.length - 1].uuid));
      }, [r, autoOpenEnabled, onSelect]);
      let u = selectedArtifactID ? r.find(e => e.uuid === selectedArtifactID) || r[r.length - 1] : null;
      return (0, React.useEffect)(() => {
        selectedArtifactID && (u ? u.uuid !== selectedArtifactID && onSelect(u.uuid) : onClose());
      }, [selectedArtifactID, u, onSelect, onClose]), {
        selectedArtifact: u,
        artifactsGroupsMap: l,
        artifactVersions: o,
        selectArtifact: d,
        showNextLatestArtifact: c
      };
    }({
      messages,
      selectedArtifactID: activePanel?.type === "artifacts" ? activePanel.id : null,
      autoOpenEnabled: pinArtifacts && (!activePanel || "artifacts" === activePanel.type),
      onSelect: nN,
      onClose: closePanel
    }),
    nT = (0, React.useRef)(new ChatUploads({
      chatID
    })),
    {
      allPlugins
    } = (0, SkillArchiveUtilitiesApi.f)({
      preloadedInstalledPlugins: preloadUserData?.installedPlugins
    }),
    [pluginOAuthTokens, setPluginOAuthTokens] = usePluginOAuthTokens({}),
    [plugin, setPlugin] = (0, React.useState)(null),
    [character, setCharacter] = (0, React.useState)(() => {
      let e = preloadChatData?.messages?.[preloadChatData?.messages?.length - 1]?.inlineCharacterInfo?.id;
      return e && tc(e) || null;
    }),
    [titleGenerationSettings] = useTitleGenerationSettings({
      prompt: ChatUtilitiesApi.chatTitlePrompt,
      model: ""
    }),
    [nK, nJ] = o$({
      model: ""
    }),
    [nZ, nX] = (0, React.useState)(thinkingOptions2),
    [enableBackgroundMode, setEnableBackgroundMode] = useEnableBackgroundMode(false),
    [enableKB, setEnableKB] = useEnableKB(false),
    [memorySettings] = useMemorySettings(MemoryCommandRuntimeSection5.l),
    {
      getLatestUserMemories,
      getMemoriesByEntity
    } = (0, SessionSection1.f)(),
    [contentWidth3] = useContentWidth3(ApplicationConstantsApi.j),
    [customNumberMessagesToLoad2] = useCustomNumberMessagesToLoad2(ChatUtilitiesApi.VI),
    [ie, is] = (0, React.useState)(null),
    [response, setResponse] = (0, React.useState)(null),
    id = (0, React.useRef)(new Set()),
    [queueDelaySeconds] = useQueueDelaySeconds(ChatUtilitiesApi.FA),
    [iu, im] = (0, React.useState)([]),
    {
      mcpConnections,
      getClientSideMCPClient
    } = (0, OAuthClientApi.f)(),
    [hiddenInputActions, setHiddenInputActions] = useHiddenInputActions(ChatUtilitiesApi.hV),
    [iw, iy] = (0, React.useState)(false),
    {
      renderShortcut
    } = aJ(),
    [selectMode, setSelectMode] = (0, React.useState)(false),
    [selectedMessageUUIDs, setSelectedMessageUUIDs] = (0, React.useState)(new Set()),
    iM = (0, React.useMemo)(() => (0, ChatUtilitiesApi.isChatFeatureEnabled)("openInCodePen", chatFeatures), [chatFeatures]),
    iI = (0, ChatUtilitiesApi.isChatFeatureEnabled)("showMultiResponseInfo", chatFeatures),
    iA = chatFeatures?.actionButtons !== false && (0, ChatUtilitiesApi.isChatFeatureEnabled)("actionButtons.select-mode", chatFeatures),
    iP = parseInt(customNumberMessagesToLoad2),
    [iE, iR] = (0, React.useState)(false),
    [iz, iB] = (0, React.useState)(null),
    [enableFloatingToolbar2] = useEnableFloatingToolbar2(true),
    [i0, i1] = (0, React.useState)(null),
    [i2, i5] = (0, React.useState)(false),
    [snapshotID, setSnapshotID] = (0, React.useState)(null),
    i6 = (0, ChatUtilitiesApi.isChatFeatureEnabled)("useMemory", chatFeatures),
    i7 = (0, React.useMemo)(() => i6 && fallbackCharacter ? getMemoriesByEntity({
      entity: "agent",
      entityID: fallbackCharacter.id
    }) : [], [i6, fallbackCharacter, getMemoriesByEntity]),
    i9 = (0, React.useMemo)(() => i6 && aX?.id ? getMemoriesByEntity({
      entity: "agent",
      entityID: aX.id
    }) : [], [i6, aX?.id, getMemoriesByEntity]),
    i8 = i6 ? memorySettings : null,
    re = (0, React.useCallback)(() => {
      setDraftContent(e => {
        if (!e || !(eW in e)) return e || {};
        let {
          [eW]: t,
          ...s
        } = e;
        return s;
      });
    }, [eW, setDraftContent]),
    rt = (0, React.useCallback)(e => {
      "function" == typeof e ? setContent(t => {
        let s = e(t);
        return "string" != typeof s || -1 !== edittingIndex || isTemporaryChat || setDraftContent(e => dt(e, eW, {
          content: s
        })), s;
      }) : (setContent(e), "string" != typeof e || -1 !== edittingIndex || isTemporaryChat || setDraftContent(t => dt(t, eW, {
        content: e
      })));
    }, [eW, edittingIndex, isTemporaryChat, setDraftContent, setContent]);
  (0, React.useEffect)(() => {
    -1 !== edittingIndex || isTemporaryChat || setDraftContent(e => dt(e, eW, {
      attachmentFiles: a_
    }));
  }, [eW, a_, edittingIndex, isTemporaryChat, setDraftContent]), (0, React.useEffect)(() => {
    isTemporaryChat && re();
  }, [re, isTemporaryChat]), (0, React.useEffect)(() => {
    if (isTemporaryChat && persisted) return () => {
      chatController.stopAllGenerators(), chatController.destroy();
    };
  }, [chatController, isTemporaryChat, persisted]);
  let divRef = (0, React.useRef)(),
    divRef2 = (0, React.useRef)(),
    divRef3 = (0, React.useRef)(),
    _ViewlSRef = (0, React.useRef)(),
    rr = (0, React.useRef)(),
    divRef4 = (0, React.useRef)(),
    buttonRef = (0, React.useRef)(),
    buttonRef2 = (0, React.useRef)();
  (0, InteractionHooksApi.m)(divRef, () => sJ(false)), (0, InteractionHooksApi.m)(divRef2, e => {
    buttonRef2.current?.contains(e.target) || sX(false);
  }), (0, InteractionHooksApi.m)(divRef4, e => {
    buttonRef.current?.contains(e.target) || av(false);
  });
  let rc = (0, React.useCallback)((e, t = true, s) => {
      if (!divRef3.current) return;
      let a = e;
      a || (a = divRef3.current.scrollHeight), divRef3.current.scrollTo({
        top: a,
        behavior: function () {
          try {
            return window.self !== window.top;
          } catch (error) {
            return true;
          }
        }() || !t ? void 0 : "smooth"
      });
    }, []),
    ru = (0, React.useCallback)((e, t) => {
      rc(e, false, t);
    }, [rc]),
    rm = (0, React.useCallback)((e = "end", t) => {
      let s = document.querySelectorAll(".response-block")[0];
      rc(Math.max(s?.offsetTop - 100 + ("end" === e ? s?.offsetHeight : 0), 0), true, t);
    }, [rc]),
    rh = (0, React.useMemo)(() => Lodash.default.throttle(() => ru(void 0, "throttle_scroll"), 100), [ru]),
    rx = (0, React.useCallback)(({
      model: e,
      character: t
    }) => {
      if (!e3) {
        let {
          streaming: t,
          reasoningEffort,
          thinkingOptions: a
        } = tD(e);
        void 0 !== t && setStreaming3(t), void 0 !== reasoningEffort && setModelParameters(e => ({
          ...e,
          reasoningEffort
        })), void 0 !== a && nX(a);
        return;
      }
      let {
        streaming: s,
        systemMessage: a,
        thinkingOptions: n,
        ...i
      } = tU({
        model: e,
        character: t
      });
      setModelParameters(i), setStreaming3(s), nX(n), void 0 !== a && setSystemMessage2(a);
    }, [tD, tU, e3]),
    rp = e => {
      setFallbackCharacter(e), !persisted && ni && e?.temporaryChatByDefault && setIsTemporaryChat(true);
      let t = fallbackModel;
      e?.isEnforceDefaultModel && e?.defaultModel && (setFallbackModel(t = e.defaultModel), setSelectedMultimodelIDs([t])), rx({
        model: t,
        character: e
      });
    },
    rf = (0, React.useCallback)(e => {
      setFallbackModel(e), rx({
        model: e,
        character: fallbackCharacter
      });
    }, [fallbackCharacter, rx]),
    rg = {
      ...ChatUtilitiesApi.keyboardShortcuts,
      ...keyboardShortcuts6
    },
    {
      getRootProps,
      isDragActive
    } = useDropzone({
      onDrop: (0, React.useCallback)(async e => {
        try {
          let t = await (0, AttachmentContentBuildersApi.D)(e, {
              saveBlob: ChatStorageSection8.y
            }),
            s = t.filter(e => e instanceof Error).map(e => e.message);
          if (s.length) {
            let e = s.join(", ");
            ReactHotToast.c.error(Locale.f._({
              id: "n8MJ9m",
              values: {
                unsupportedFileNames: e
              }
            }));
          }
          let a = [...a_, ...t].filter(Boolean);
          if (ax) {
            let e = a.reduce((e, t) => e + t.metadata?.estimatedTokens || 0, 0);
            if (a.length > 100) throw Error(Locale.f._({
              id: "5u-jhV",
              values: {
                fileUploadMaxTokens: ax
              }
            }));
            if (e > ax) throw Error(Locale.f._({
              id: "-mOvod",
              values: {
                fileUploadMaxTokens: ax
              }
            }));
          }
          aO(a);
        } catch (error) {
          console.error("error while parsing dropped files:", error);
          let message = error.message;
          ReactHotToast.c.error(Locale.f._({
            id: "Uhcg5w",
            values: {
              errorMessage: message
            }
          }));
        }
      }, [a_, ax]),
      noClick: true,
      multiple: true,
      disabled: inert || !(0, ChatUtilitiesApi.isChatFeatureEnabled)("uploadDocument", chatFeatures)
    }),
    {
      i18n
    } = (0, Translation.z)(),
    rw = (0, React.useRef)(null),
    divRef5 = (0, React.useRef)(null),
    divRef6 = (0, React.useRef)(null),
    rN = (0, InteractionHooksApi.l)(),
    rC = (0, React.useRef)(false),
    r_ = (0, NextRouter.useRouter)(),
    query = r_.query,
    rS = (0, ChatUtilitiesApi.isChatFeatureEnabled)("communityPrompts", chatFeatures),
    rL = (0, React.useCallback)(e => {
      (e || (0, ChatUtilitiesApi.isWideViewport)()) && rw.current?.focus();
    }, []),
    rM = (0, React.useCallback)(() => {
      closePanel(), requestAnimationFrame(() => rL(true));
    }, [closePanel, rL]),
    rI = managed && !allowUserAPIKey,
    rA = !rI,
    rP = !rI,
    rE = messages[messages.length - 1],
    rT = selectedMultimodelIDs.length > 1,
    rD = rT && rE && "tm_multi_responses" === rE.type && !rE.primaryResponseID && selectedMultimodelIDs.length === rE.responses.length && Lodash.default.isEmpty(Lodash.default.xor(selectedMultimodelIDs, rE.responses.map(e => e.model)));
  (0, MountEffectHook)(() => {
    let {
      exec,
      returnValues
    } = (0, ChatUtilitiesApi.u7)();
    return exec(() => void (defaultModel && orgModelSettings && !orgModelSettings[defaultModel] && !customModels2?.find(e => e.id === defaultModel) && setDefaultModel(orgDefaultModel))), exec(() => {
      let e;
      return (e = nT.current).onProgress(aT), e.onPendingAttachmentsChanged(e => {
        aP(new Set(e));
      }), e.onUploaded(({
        attachment,
        url,
        blobID
      }) => {
        aO(a => a.map(a => a.id === attachment.id ? {
          ...a,
          metadata: {
            ...a.metadata,
            base64: void 0,
            localBlobID: void 0
          },
          text: "tm_text_file" === a.type ? void 0 : a.text,
          sync: {
            at: new Date(),
            blobID,
            url
          }
        } : a));
      }), e.onError((e, t) => {
        t ? ReactHotToast.c.error(e) : ReactHotToast.c.error(Locale.f._({
          id: "xC39vd",
          values: {
            errorMessage: e
          }
        }));
      }), e.onUploadFailed(({
        attachment,
        error
      }) => {
        aF(), "storage_limit_exceeded" === error && setCloudStorageExceedPopupData?.({
          exceededAttachment: attachment
        }), rP ? aq(t => (t.add(attachment.id), new Set(t))) : aO(t => t.filter(t => t.id !== attachment.id));
      }), () => {
        az.current = false, e.clearCallbacks();
      };
    }), exec(() => (rC.current = true, () => {
      rC.current = false;
    })), exec(() => function () {
      let e = [],
        t = (t, s) => {
          chatController.on(t, s), e.push(() => chatController.off(t, s));
        };
      if (t("messagesUpdated", e => {
        setMessages(e);
      }), t("attachmentRegistryUpdated", e => {
        setAttachmentRegistry(e);
      }), t("loadingStateUpdated", e => {
        setLoading(e);
      }), t("titleUpdated", e => {
        setChatTitle(e);
      }), t("tokenUsageUpdated", e => {
        setEstimatedCost(e);
      }), preloadChatData?.savedControllerState) {
        let {
          activeResponseGenerators = []
        } = preloadChatData.savedControllerState;
        activeResponseGenerators.map(e => {
          if (chatController.getActiveGenerators().find(t => t.getID() === e.id)) return;
          let t = lB({
            generatorID: e.id,
            metadata: e.metadata
          });
          t.restore(e), e.metadata?.type === "GEN_MAIN_CHAT" ? chatController.setMainChatGenerator(t) : e.metadata?.type === "GEN_MULTI_RESPONSE" && chatController.setMultiResponseGenerator({
            generator: t,
            responseID: e.metadata?.responseID,
            messageUUID: e.metadata?.messageUUID,
            getErrorMessage: lH
          });
        });
      }
      return chatController.getActiveGenerators().forEach(e => {
        e.getMetadata()?.type === "GEN_MAIN_CHAT" && lK(e);
      }), () => {
        e.forEach(e => e()), 0 === chatController.getActiveGenerators().length && chatController.destroy();
      };
    }()), exec(() => {
      var e;
      let t, s, a, n;
      return t = true, s = e => {
        if (e && e.length) {
          if (t) {
            t = false;
            return;
          }
          lk();
        }
      }, a = null, e = function (e, t) {
        var s;
        return function () {
          clearTimeout(s);
          var a = Array.prototype.slice.call(arguments);
          a.unshift(this), s = setTimeout(t.bind.apply(t, a), e);
        };
      }, n = setTimeout(() => {
        (a = new ResizeObserver(e(500, s))).observe(divRef5.current), a.observe(divRef6.current);
      }, 1e3), () => {
        a?.disconnect(), clearTimeout(n);
      };
    }), exec(() => void (content?.length && rw.current?.setSelectionRange(content.length, content.length, "forward"))), exec(() => void (preloadChatData && !dv() && ru(null, "preload_chat_data"))), exec(() => function () {
      let {
        messageId
      } = (0, ChatUtilitiesApi.h7)(window.location.href);
      if (messageId) {
        let t = messages.findIndex(t => t.uuid === messageId),
          s = messages[t];
        s && _ViewlSRef.current?.scrollToMessageUUID(s.uuid);
      }
    }()), exec(() => void setTimeout(() => {
      rL();
    }, 300)), exec(() => () => id.current.forEach(e => e())), () => {
      returnValues.forEach(e => e());
    };
  }), (0, React.useEffect)(() => {
    query.message && chatID && (rt(query.message), r_.replace({
      pathname: "/"
    }, void 0, {
      shallow: true
    }));
  }, [chatID, query.message, r_, rt]);
  let rU = t_?.thinkingSupported && (0, ChatUtilitiesApi.isChatFeatureEnabled)("showThinkingProcess", chatFeatures);
  (0, React.useEffect)(() => {
    rU || nX(null);
  }, [rU, nX]), (0, React.useEffect)(() => {
    !modelParameters.reasoningEffort && nZ && nX(null);
  }, [modelParameters.reasoningEffort, nZ]);
  let rR = syncSettingsEnabledMap.attachments ?? ChatUtilitiesApi.defaultExportSelections.attachments;
  (0, React.useEffect)(() => {
    (!isTemporaryChat || rI) && syncStats?.apis?.blobv2 && rR && JsCookie.f.get("typingmindcloud_token") && a_.filter(e => !e.sync && e.type !== AttachmentReferenceResolverApi.U && !attachmentRegistry[e.id] && !aA.has(e.id) && !aB.has(e.id)).forEach(e => {
      nT.current.queueUpload(e, {
        temporary: true
      });
    });
  }, [a_, attachmentRegistry, rR, syncStats, aA, aB, isTemporaryChat, rI]);
  let rz = searchTarget?.messageIndex ?? -1;
  (0, React.useEffect)(() => {
    if (iP && preloadChatData?.messages && -1 !== rz) {
      let e = preloadChatData.messages;
      _ViewlSRef.current?.setVisibleMessagesRange({
        start: Math.max(rz - parseInt(iP / 2), 0),
        end: Math.min(rz + parseInt(iP / 2), e.length - 1)
      }), setTimeout(() => {
        document.getElementById("highlighted-message")?.scrollIntoView({
          behavior: "smooth"
        });
      }, 100);
    }
  }, [preloadChatData, rz, iP]);
  let rB = (0, React.useMemo)(() => fallbackCharacter?.avatarURL || t_.iconUrl || overrideBotAvatarURL || void 0, [fallbackCharacter?.avatarURL, t_.iconUrl, overrideBotAvatarURL]),
    rq = (0, React.useMemo)(() => {
      let e = charactersByMessageLimits.filter(e => e.entity === UsageLimitUtilitiesSection1.p.MODEL && e.entityID === t_.id).map(e => e.rule.quantity),
        t = charactersByMessageLimits.filter(e => e.entity === UsageLimitUtilitiesSection1.p.CHARACTER && e.entityID === fallbackCharacter?.id).map(e => e.rule.quantity),
        s = charactersByMessageLimits.filter(e => e.entity === UsageLimitUtilitiesSection1.p.USER).map(e => e.rule.quantity),
        a = [...e, ...t, ...charactersByMessageLimits.filter(e => e.entity === UsageLimitUtilitiesSection1.p.ORG).map(e => e.rule.quantity), ...s];
      return a.length ? Math.min(...a) : 0;
    }, [fallbackCharacter, charactersByMessageLimits, t_]),
    r1 = rq > 0,
    r5 = r1 ? Math.max(rq - (0, ChatUtilitiesApi.Uj)({
      outputTone,
      outputLanguage,
      outputStyle,
      outputFormat,
      outputCustomInstructions
    }), 0) : void 0,
    lh = (0, React.useMemo)(() => Object.keys(enabledPluginsMap2).filter(e => enabledPluginsMap2[e]?.enabled).filter(Boolean).map(e => allPlugins.find(t => t.id === e)).filter(Boolean), [enabledPluginsMap2, allPlugins]),
    lx = (0, React.useMemo)(() => {
      let e = getProviderInfoByID(t_?.providerID),
        t = (0, ProviderCatalogApi.D)({
          providerInfo: e,
          apiType: t_?.apiType
        }),
        s = (0, OpenAIChatCompletionsAdapterSection2.W)(t?.supportedParameters || [], t_?.supportedParameters || []).find(e => "reasoningEffort" === e.name);
      return Array.isArray(s?.options) ? s.options : null;
    }, [getProviderInfoByID, t_]),
    lp = rU && (!lx || lx.some(e => "none" !== e)),
    lg = (0, React.useCallback)(e => {
      let t = e?.reasoningEffort || null,
        s = e?.enabled ? {
          enabled: true
        } : null;
      nX(s), setModelParameters(e => ({
        ...e,
        reasoningEffort: t
      })), e3 && (setThinkingOptions(s), setDefaultModelParameters(e => ({
        ...e,
        reasoningEffort: t
      })));
    }, [e3, setDefaultModelParameters, setThinkingOptions]),
    lb = (0, React.useMemo)(() => t_.pluginSupported && activatePlugins ? lh : [], [t_, activatePlugins, lh]),
    lw = (0, React.useMemo)(() => messages.filter(e => e.tool_calls?.length).map(e => e.tool_calls).flat().map(e => e?.function?.name).filter(Boolean).map(e => allPlugins.find(t => t.id === e)).map(e => Lodash.default.pick(e, ["id", "uuid", "title", "emoji", "iconURL"])), [messages, allPlugins]),
    ly = (0, React.useMemo)(() => ({
      ...modelParameters,
      streaming: streaming3,
      outputTone,
      outputLanguage,
      outputStyle,
      outputFormat,
      outputCustomInstructions,
      showOutputSettings: si,
      systemMessage: systemMessage2,
      thinkingOptions: nZ
    }), [modelParameters, streaming3, outputTone, outputLanguage, outputStyle, outputFormat, outputCustomInstructions, si, systemMessage2, nZ]),
    lk = () => {
      let e = document.querySelectorAll(".dynamic-chat-content-container > *");
      if (0 === e.length) return void aI(1);
      let t = divRef6.current?.offsetHeight || 0,
        s = divRef3.current?.clientHeight || 0,
        a = e[e.length - 1];
      aI(Math.max(1, Math.min(s - t - (a?.offsetHeight || 0) - 100, window.innerHeight)));
    };
  useKeyboardShortcut("/", () => {
    rL();
  }, {
    enableOnFormTags: false,
    preventDefault: true
  }), useKeyboardShortcut(`mod+alt+${rg.togglePlugins}`, () => {
    setActivatePlugins(e => !e);
  }, {
    enabled: !inert && !!rg.togglePlugins,
    enableOnFormTags: true,
    preventDefault: true
  }), useKeyboardShortcut(`mod+alt+${rg.toggleTempChat}`, () => {
    setIsTemporaryChat(e => !e), re();
  }, {
    enabled: !!(ni && !inert && rg.toggleTempChat && !isTemporaryChat && !persisted && !e8),
    enableOnFormTags: true,
    preventDefault: true
  }), useKeyboardShortcut(`mod+alt+${rg.copyLastMessage}`, () => {
    let e = (0, ChatUtilitiesApi.getMessageText)(rE?.content);
    e && navigator.clipboard.writeText(e);
  }, {
    enabled: !!rg.copyLastMessage,
    enableOnFormTags: true,
    preventDefault: true
  }), useKeyboardShortcut(`mod+alt+${rg.openVoiceInput}`, () => {
    iy(true);
  }, {
    enabled: !inert && !!rg.openVoiceInput,
    enableOnFormTags: true,
    preventDefault: true
  }), (0, React.useEffect)(() => {
    rN || !chatID || !persisted || isTemporaryChat || ((0, ChatUtilitiesApi._3)("saveChat"), chatController.saveChat(e => ({
      createdAt: e.createdAt || new Date(),
      model: fallbackModel,
      modelInfo: Lodash.default.pick(t_, ["title", "id", "iconUrl"]),
      character: fallbackCharacter ? {
        id: fallbackCharacter.id,
        title: fallbackCharacter.title,
        avatarURL: fallbackCharacter.avatarURL
      } : null,
      linkedPlugins: lw,
      chatParams: ly,
      selectedMultimodelIDs,
      updatedAt: new Date(),
      syncedAt: null
    })));
  }, [ly, fallbackCharacter, t_, fallbackModel, selectedMultimodelIDs, nZ]);
  let lN = (0, React.useCallback)(() => {
      iP && _ViewlSRef.current?.setVisibleMessagesRange({
        start: Math.max(messages.length - iP, 0),
        end: 1 / 0
      });
    }, [iP, messages]),
    lC = e => !!e && !!installedModels.find(t => t.id === e.id) && (!orgModelSettings || !!orgModelSettings[e.id]),
    l_ = lC(ev = getModelInfo(t_.fastCheapFallback)) ? ev : t_,
    lO = (ew = getModelInfo(metadata?.chatTitleGenerationModel || titleGenerationSettings?.model), rI ? lC(ew) ? ew : l_ : ew || l_),
    lL = (0, ChatUtilitiesApi.isChatFeatureEnabled)("showSideChatModel", chatFeatures) && (0, ChatUtilitiesApi.isChatFeatureEnabled)("modelSettings", chatFeatures),
    lM = (() => {
      if (!lL) return t_;
      let e = getModelInfo(nK?.model);
      return rI ? lC(e) ? e : t_ : e || t_;
    })(),
    lI = async ({
      prompt,
      content: t
    }) => {
      let s;
      if (-1 === edittingIndex) s = messages.concat({
        role: "user",
        content: t
      });else {
        let e = messages[edittingIndex];
        if (!e) return;
        s = messages.slice(0, edittingIndex).concat({
          ...e,
          content: lo(e.content, t)
        });
      }
      return s = s.concat({
        role: "user",
        content: prompt
      }), await lB({
        metadata: {
          type: "GEN_CANVAS_RESPONSE"
        }
      }).getFirstResponseMessage({
        model: t_.id,
        historyMessages: s
      });
    },
    lA = () => [...(fallbackCharacter && fallbackCharacter.welcomeMessage ? [{
      role: "assistant",
      type: "character-welcome-message",
      content: fallbackCharacter.welcomeMessage,
      model: fallbackModel,
      uuid: (0, UuidUtilitiesApi.f)(),
      createdAt: new Date()
    }] : []), ...(firstAssistantMessage ? [{
      role: "assistant",
      type: "org-first-assistant-message",
      content: firstAssistantMessage,
      model: fallbackModel
    }] : [])],
    lP = (0, React.useCallback)(e => [...(to || []), ...(systemCharacters || [])].find(t => t.title === e), [to, systemCharacters]),
    lE = async ({
      tags = []
    } = {}) => {
      let t = JsCookie.f.get("typingmindcloud_token");
      if (!t) return "Knowledge base is not enabled";
      let s = (0, ChatUtilitiesApi.resolveApiOrigin)() || window.location.origin,
        a = await fetch(`${s}/api/cloud/knowledge/context?tags=${encodeURIComponent(tags)}`, {
          headers: {
            Authorization: `Bearer ${t}`
          }
        });
      return await a.text();
    },
    lT = async ({
      query: e,
      tags = []
    } = {}) => {
      let s = JsCookie.f.get("typingmindcloud_token");
      if (!s) return "Error: Knowledge base is not enabled";
      let a = (0, ChatUtilitiesApi.resolveApiOrigin)() || window.location.origin,
        n = await fetch(a + "/api/cloud/knowledge/query", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + s
          },
          body: JSON.stringify({
            query: e,
            tags
          })
        });
      return await n.text();
    },
    lD = async ({
      documentID,
      chunkIndex,
      chunkCount = 1
    } = {}) => {
      let a = JsCookie.f.get("typingmindcloud_token");
      if (!a) return "Error: Knowledge base is not enabled";
      let n = (0, ChatUtilitiesApi.resolveApiOrigin)() || window.location.origin,
        i = await fetch(n + "/api/cloud/knowledge/read", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + a
          },
          body: JSON.stringify({
            documentID,
            chunkIndex,
            chunkCount
          })
        });
      return await i.text();
    },
    lU = (0, React.useCallback)(async ({
      entity,
      entityID
    }) => {
      let s = await getLatestUserMemories();
      return (0, MemoryCommandRuntimeSection3.$)({
        store: s,
        scopes: [{
          scope: entity,
          entityID
        }]
      });
    }, [getLatestUserMemories]),
    lR = (0, React.useCallback)(async e => {
      let t = [],
        s = e.map(e => {
          if (!e.metadata?.base64) return e;
          let {
              base64,
              ...a
            } = e.metadata,
            n = (0, AttachmentContentBuildersApi.F)(base64, a.name);
          return t.push({
            id: e.id,
            blob: n
          }), {
            ...e,
            metadata: {
              ...a,
              localBlobID: e.id,
              size: a.size || n.size
            }
          };
        });
      await chatController.saveAttachments(s);
      try {
        await Promise.all(t.map(e => (0, ChatStorageSection8.y)(e)));
      } catch (error) {
        for (let {
          id: e
        } of t) await chatController.deleteAttachment({
          attachmentID: e,
          localBlobID: e
        });
        throw error;
      }
      return s;
    }, [chatController]),
    lz = !!tC,
    lF = useClientSideModel || lz,
    lB = (0, React.useCallback)(({
      generatorID,
      metadata: s = {},
      customSystemPrompt
    } = {}) => {
      let n,
        i = generatorID || (0, UuidUtilitiesApi.f)(),
        {
          getAttachmentRegistry
        } = chatController;
      return n = lF ? new ModelResponseSection5.f({
        id: i,
        metadata: s,
        getModelByID: e => {
          let t = getModelInfo(e);
          if (!t) return null;
          let s = modelsSettings2[e];
          return s?.useTypingMindProxy ? {
            ...t,
            useTypingMindProxy: true,
            expireTypingMindProxyAt: s.expireTypingMindProxyAt
          } : t;
        },
        getProviderWithSettingsByID: e => getProviderWithSettingsByID(e, {
          chatID
        }),
        getAgentByID: e => tc(e),
        getAgentByName: e => lP(e),
        getPluginByUUID: e => allPlugins.find(t => t.uuid === e),
        getPluginByFunctionName: e => allPlugins.find(t => t.id === e),
        getPluginSettingValuesByUUID: e => {
          let t = allPlugins.find(t => t.uuid === e);
          return t && userPluginSettings[t.id] || {};
        },
        getPluginUserCredentialsByUUID: e => pluginOAuthTokens?.[e],
        getSystemPrompt: () => customSystemPrompt ?? ly.systemMessage,
        getKnowledgeBaseIndex: lE,
        getKnowledgeBaseQueryResult: lT,
        getKnowledgeBaseChunksContent: lD,
        getMemoriesByEntity: lU,
        getContextSummarySettings: async () => ({
          enabled: contextSummarySettings?.enabled ?? true,
          prompt: contextSummarySettings?.prompt || ApplicationConstantsApi.J
        }),
        cacheController: ClientCacheApi.U,
        blobStorageController: {
          getBlobBase64: ChatStorageSection8.v
        },
        loadSkillResource: ModelResponseSection2.b,
        pluginRunner: {
          runPlugin: ModelResponseSection3.f
        },
        pluginExecutionTimeout: 0x3b9ac9ff,
        saveChatAttachments: lR,
        backgroundRequestTimeout: 0x3b9ac9ff,
        getMCPClientWithLock: async (e, s) => {
          let a = mcpConnections.find(t => t.id === e);
          return await getClientSideMCPClient({
            mcpConnection: a,
            key: `chat:${chatID}`,
            fn: s
          });
        },
        createPresignedBlobURLs: async ({
          syncedAttachments
        }) => await (0, SyncBlobPresigningApi.f)(syncedAttachments.map(e => e.sync)),
        getChatAttachmentRegistry: getAttachmentRegistry
      }) : new ModelResponseSection4.f({
        id: i,
        metadata: s,
        getChatAttachmentRegistry: getAttachmentRegistry,
        saveChatAttachments: lR,
        getClientPluginSettings: () => {
          let e = {};
          return Object.entries(userPluginSettings).forEach(([t, s]) => {
            let a = allPlugins.find(e => e.id === t);
            a && (e[a.uuid] = s);
          }), e;
        },
        getClientPluginCredentials: () => pluginOAuthTokens
      }), chatController.addGenerator(n), n;
    }, [getClientSideMCPClient, mcpConnections, chatID, allPlugins, tc, lP, getModelInfo, pluginOAuthTokens, userPluginSettings, lR, chatController, ly.systemMessage, lF, getProviderWithSettingsByID, modelsSettings2, contextSummarySettings, lU]),
    lq = (0, React.useCallback)(({
      modelID
    }) => {
      if ((0, OpenAIChatCompletionsAdapterSection2.f)(fallbackCharacter)) return ly;
      let t = modelsSettings2[modelID];
      if (t?.overrideGlobalParams) {
        let e = t.modelParameters || {};
        return {
          ...ChatUtilitiesApi.defaultModelParameters,
          ...e,
          outputTone: ly.outputTone,
          outputLanguage: ly.outputLanguage,
          outputStyle: ly.outputStyle,
          outputFormat: ly.outputFormat,
          outputCustomInstructions: ly.outputCustomInstructions,
          streaming: e.streaming ?? true,
          systemMessage: e.systemMessage ?? ChatUtilitiesApi.defaultSystemPrompt
        };
      }
      return ly;
    }, [fallbackCharacter, ly, modelsSettings2]),
    lW = (0, React.useCallback)(() => {
      e4(e => {
        let t = e.findLastIndex(e => "user" === e.role || "tool" === e.role);
        return e.slice(0, t + 1);
      });
    }, [e4]),
    lH = (0, React.useCallback)(e => "model_not_found" === e.code ? rI ? Locale.f._({
      id: "U3Uwvd"
    }) : Locale.f._({
      id: "wzJYHg"
    }) : e.message, [rI]),
    lG = (0, React.useCallback)(({
      response: e,
      messageUUID,
      historyMessages,
      queuedMessages
    } = {}) => {
      let i = lq({
          modelID: e.model
        }),
        r = lB({
          metadata: {
            type: "GEN_MULTI_RESPONSE",
            responseID: e.id,
            messageUUID
          },
          customSystemPrompt: i.systemMessage
        });
      chatController.setMultiResponseGenerator({
        generator: r,
        responseID: e.id,
        messageUUID,
        getErrorMessage: lH
      }), r.run({
        model: e.model,
        agentID: fallbackCharacter?.id,
        pluginUUIDs: lb.map(e => e.uuid),
        generationParams: i,
        historyMessages,
        contextVariables: {
          chatID
        },
        project: e8,
        userProfile: st,
        thinkingOptions: nZ,
        runInBackground: enableBackgroundMode,
        queuedMessages: queuedMessages || [],
        queueDelaySeconds,
        enableKnowledgeBase: rA && enableKB,
        memorySettings: i8,
        enableEnhancedRendering: enhancedRendering
      });
    }, [rA, fallbackCharacter, chatID, lB, e8, st, enableKB, lb, lq, lH, nZ, enableBackgroundMode, chatController, queueDelaySeconds, i8, enhancedRendering]),
    lK = (0, React.useCallback)((s, {
      currentMessageCount
    } = {}) => {
      let i = currentMessageCount,
        r = false,
        l = [],
        o = (e, t) => {
          s.on(e, t), l.push(() => {
            s.off(e, t);
          });
        },
        c = () => {
          l.forEach(e => e());
        };
      id.current.add(c), o("closed", () => {
        c(), id.current.delete(c);
      }), o("finished", () => {
        window.document.hidden && (soundMode && import("../NotificationSound.jsx").then(m => m.NotificationSoundApi).then(({
          playDing
        }) => playDing()), onNotification?.(true)), !r && autoSpeech && ot();
      }), o("messagesAdded", e => {
        i += e.length, onMessagesCountChanged && onMessagesCountChanged(i), e.some(e => (0, ChatUtilitiesApi.B5)(e)) && showNextLatestArtifact();
      }), o("playAudioRequested", () => {
        r = true, ot();
      }), o("pluginAuthRequired", e => {
        setPlugin(e);
      }), o("pluginOAuthTokenRefreshed", ({
        pluginUUID,
        refreshedTokenPayload
      }) => {
        setPluginOAuthTokens(s => ({
          ...s,
          [pluginUUID]: {
            ...s[pluginUUID],
            accessToken: refreshedTokenPayload.access_token,
            expiresIn: refreshedTokenPayload.expires_in,
            refreshTokenExpiresIn: refreshedTokenPayload.refresh_token_expires_in,
            createdAtUnixTime: refreshedTokenPayload.createdAtUnixTime
          }
        }));
      }), o("streamTextChunk", e => {
        (0, ChatUtilitiesApi.RW)() && !e ? setTimeout(() => {
          setDeltaMessage({});
        }, 100) : setDeltaMessage({
          ...e
        });
      }), o("contextSkipped", e => {
        setSkippedMessagesCount(e);
      }), o("toolAborted", () => {
        lW();
      }), o("aborted", () => {
        lW();
      }), o("error", e => {
        e.message?.match("type 'reasoning' was provided without its required following item") && SentryBrowser.T("OpenAI reasoning response error", {
          extra: {
            message: e.message,
            chatID
          }
        }), e.message && eE(lH(e)), e.code && eU(e.code), "free_messages_exhausted" === e.code && eR.current?.(), rh();
      }), o("clientFetchFailed", e => {
        i1(e), rh();
      }), o("streamError", e => {
        e.message && eE(e.message), e.code && eU(e.code), rh();
      }), o("maxTokensReached", () => {
        rh();
      }), o("queuedMessagesChanged", e => {
        setInputQueue(e);
      }), o("dynamicContextEndpointsUpdated", e => {
        setResults(e);
      });
    }, [autoSpeech, lW, onMessagesCountChanged, onNotification, setPluginOAuthTokens, showNextLatestArtifact, soundMode, rh, chatID, lH]),
    lY = (0, React.useCallback)(() => chatController.getActiveGenerators()?.filter(e => e.getMetadata()?.type === "GEN_MULTI_RESPONSE").reduce((e, t) => {
      let s = t.getMetadata()?.responseID;
      return s && (e[s] = t), e;
    }, {}), [chatController]),
    lJ = (0, React.useCallback)((e, {
      queuedMessages = []
    } = {}) => {
      let s,
        a = e[e.length - 1];
      "tm_multi_responses" === a.type ? s = a : (s = {
        uuid: (0, UuidUtilitiesApi.f)(),
        type: "tm_multi_responses",
        responses: selectedMultimodelIDs.map(e => ({
          id: (0, UuidUtilitiesApi.f)(),
          model: e,
          messages: []
        })),
        createdAt: new Date()
      }, e4(e => [...e, s]));
      let n = lY(),
        i = [...(inputQueue || []), ...queuedMessages];
      for (let t of (setInputQueue([]), chatController.setLoading(true), s.responses)) n[t.id] || lG({
        response: t,
        messageUUID: s.uuid,
        historyMessages: (0, ChatUtilitiesApi.$W)({
          historyMessages: e,
          responseID: t.id
        }),
        queuedMessages: i
      });
    }, [e4, lG, chatController, lY, selectedMultimodelIDs, inputQueue]),
    lX = (0, React.useCallback)(async (e, {
      queuedMessages = []
    } = {}) => {
      try {
        l2(), chatController.setLoading(true), setPlugin(null);
        let a = lB({
          metadata: {
            type: "GEN_MAIN_CHAT"
          }
        });
        chatController.setMainChatGenerator(a), lK(a, {
          currentMessageCount: e.length
        }), a.run({
          model: t_.id,
          agentID: fallbackCharacter?.id,
          pluginUUIDs: lb.map(e => e.uuid),
          generationParams: ly,
          historyMessages: e,
          contextVariables: {
            chatID
          },
          project: e8,
          userProfile: st,
          thinkingOptions: nZ,
          runInBackground: enableBackgroundMode,
          queuedMessages: [...(inputQueue || []), ...(queuedMessages || [])],
          queueDelaySeconds,
          enableKnowledgeBase: rA && enableKB,
          memorySettings: i8,
          enableEnhancedRendering: enhancedRendering
        });
      } catch (error) {
        "The user aborted a request." === error.message || (window.navigator.onLine ? (console.error(error), eE(i18n._(oy) + Locale.f._({
          id: "bTghXz"
        }) + error.message), SentryBrowser.y(error, {
          extra: {
            source: "model-response-generator-error"
          }
        })) : eE(Locale.f._({
          id: "-Obvhr"
        })), setTimeout(() => {
          rc(void 0, true, "last_message_failed");
        }, 300)), chatController.setLoading(false);
      }
    }, [lK, rA, fallbackCharacter, chatID, ly, lB, e8, st, enableKB, lb, i18n, inputQueue, rc, nZ, enableBackgroundMode, chatController, queueDelaySeconds, t_?.id, i8, enhancedRendering]),
    l0 = (0, React.useMemo)(() => !t_.providerID || checkProviderConfigured(t_.providerID), [t_?.providerID, checkProviderConfigured]),
    l1 = ({
      allowPendingAttachments = false
    } = {}) => {
      if (!aA.size || allowPendingAttachments) return !authenticated && onUnauthorized ? void onUnauthorized() : !!l0 || void (!authenticated && onUnauthorized ? onUnauthorized() : (window.document.getElementById("enter-api-key-btn")?.click(), eE(Locale.f._({
        id: "rvyFY9"
      })), rc(void 0, true, "after_enter_apikey")));
    },
    l2 = () => {
      eE(""), eU("");
    },
    l5 = () => (l2(), aL(false), fallbackCharacter && fallbackCharacter.premium && !s5.userCanUse("premiumCharacters")) ? (eE(Locale.f._({
      id: "QJz_m1"
    })), aL(true), setTimeout(() => {
      rc(void 0, true, "after_premium_character_error");
    }, 300), false) : a_.some(e => "image_url" === e.type) && !s5.userCanUse("vision") ? (eE(Locale.f._({
      id: "tb6hYw"
    })), aL(true), setTimeout(() => {
      rc(void 0, true, "after_vision_error");
    }, 300), false) : !(a_.length > 0) || !!s5.userCanUse("uploadDocuments") || (eE(Locale.f._({
      id: "k39Ghd"
    })), aL(true), setTimeout(() => {
      rc(void 0, true, "after_upload_documents_error");
    }, 300), false),
    l4 = e => {
      if (!e || -1 === e.indexOf("\n----\n")) return {
        content: e,
        queueItems: []
      };
      let t = e.split("\n----\n"),
        s = t.slice(1).filter(e => e.trim()).map(e => ({
          content: e.trim()
        }));
      return {
        content: t[0].trim(),
        queueItems: s
      };
    },
    l3 = async ({
      edittingIndex: e,
      content: t,
      attachmentFiles = [],
      regenerate = false
    }) => {
      let n,
        i = [...messages],
        r = i[e];
      if ("assistant" === r.role && Array.isArray(r.content)) n = lo(r.content, t);else {
        let e = [],
          a = attachmentFiles.map(t => {
            let s = r.content?.find?.(e => e === t || t.id && e.id === t.id);
            if (s) return s.type === AttachmentReferenceResolverApi.U ? s : t;
            let a = (0, ChatStorageSection7.K)({
              block: t,
              source: {
                kind: ChatStorageSection7.z.USER_UPLOAD
              }
            });
            return e.push(a), (0, AttachmentReferenceResolverApi.L)(a);
          });
        await chatController.saveAttachments(e), n = a.length ? [{
          type: "text",
          text: t
        }, ...a] : t;
      }
      regenerate && "user" === r.role ? oc({
        index: e,
        updatedContent: n
      }) : (i[e].content = n, i[e].updatedAt = new Date(), e4(i)), setEdittingIndex(-1), rt(""), aO([]);
    },
    l6 = async () => {
      let e;
      if (az.current || !content && !a_.length || !l1({
        allowPendingAttachments: true
      }) || !l5() || loading && !lF) return;
      if (aA.size || nT.current.pendingAttachmentSet.size) {
        az.current = true, setInert(true), np && rM();
        return;
      }
      if (edittingIndex > -1) return void l3({
        edittingIndex,
        content,
        attachmentFiles: a_,
        regenerate: true
      });
      let t = [],
        s = content,
        a = a_.map(e => (0, ChatStorageSection7.K)({
          block: e,
          source: {
            kind: ChatStorageSection7.z.USER_UPLOAD
          }
        })),
        n = a.map(AttachmentReferenceResolverApi.L),
        i = l4(content);
      a6 && i.queueItems.length ? (t = i.queueItems.map(e => ({
        content: [{
          type: "text",
          text: e.content
        }],
        role: "user"
      })), e = {
        role: "user",
        content: [{
          type: "text",
          text: i.content
        }, ...n]
      }, s = i.content) : e = {
        role: "user",
        content: [{
          type: "text",
          text: content
        }, ...n]
      };
      let r = s.match(/@\[([^\]]+)\]/)?.[1],
        l = r ? lP(r) : character;
      l && (e.inlineCharacterInfo = {
        id: l.id,
        title: l.title
      }), l9(e, {
        queuedMessages: t,
        attachments: a
      }), np && rM(), rt(""), aO([]), setShowFirstMsgTooltip?.(false), (0, AccountSection1.f)("send-message"), l && (0, AccountSection1.f)("inline-agent-message-sent"), enableBackgroundMode && (0, AccountSection1.f)("background_mode_message_sent");
    },
    l7 = (0, React.useEffectEvent)(() => {
      az.current && !nT.current.pendingAttachmentSet.size && (aF(), l6());
    });
  (0, React.useEffect)(() => {
    inert && 0 === aA.size && l7();
  }, [inert, aA.size]);
  let l9 = async (e, {
      queuedMessages,
      attachments
    } = {}) => {
      let n;
      persisted || (setPersisted(true), isTemporaryChat ? await onTemporaryChatStarted(chatID) : (re(), eH(chatID), await onNewChatPersisted({
        id: chatID,
        model: fallbackModel,
        modelInfo: Lodash.default.pick(t_, ["title", "id", "iconUrl"]),
        character: fallbackCharacter ? Lodash.default.pick(fallbackCharacter, ["id", "title", "avatarURL"]) : null,
        chatParams: ly,
        selectedMultimodelIDs,
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        syncedAt: null
      }))), await chatController.saveAttachments(attachments);
      let l = (0, ChatUtilitiesApi.pC)(ly) || {},
        o = e => ({
          ...e,
          outputSettings: l
        }),
        d = o({
          ...("string" == typeof e ? {
            role: "user",
            content: e
          } : e),
          uuid: (0, UuidUtilitiesApi.f)(),
          createdAt: new Date()
        });
      queuedMessages = queuedMessages?.map(o);
      let c = chatController.getMainChatGenerator();
      if (c) {
        c.canQueueDuringGeneration && ([d, ...(queuedMessages || [])].forEach(e => {
          c.addToQueue(e);
        }), (0, AccountSection1.f)("queue-message"));
        return;
      }
      let u = [...(persisted ? [] : lA()), ...messages];
      if (lN(), rT) {
        if (rD) {
          let e = lY();
          for (let t of (n = structuredClone([...u]))[n.length - 1].responses) {
            if (e[t.id]) {
              [d, ...(queuedMessages || [])].forEach(s => {
                e[t.id].addToQueue(s);
              });
              continue;
            }
            t.messages = [...(t.messages || []), {
              ...d,
              uuid: (0, UuidUtilitiesApi.f)()
            }];
          }
        } else n = [...u, d];
        e4(n), lJ(n, {
          queuedMessages
        });
      } else e4(n = [...u, d]), lX(n, {
        queuedMessages
      });
      if (!chatTitle && automaticTitle && oe(n), rD) rh();else {
        var m;
        m = n, setTimeout(() => {
          let e = m[m.length - 1]?.role;
          "user" !== e && streaming3 || ((e = "end", t) => {
            let s = document.querySelectorAll(".response-block"),
              a = s[s.length - 1];
            rc(Math.max(a?.offsetTop - 100 + ("end" === e ? a?.offsetHeight : 0), 0), true, t);
          })("user" === e ? "end" : "beginning", "after_non_streaming_message_" + e), rL();
        }, 200);
      }
    },
    oe = (0, React.useCallback)(async e => {
      let t = (0, LocaleCookieApi.D)() || "en",
        s = SupportedLocaleCatalogApi.default.find(e => e.locale === t),
        a = titleGenerationSettings?.prompt,
        n = !!a && a !== ChatUtilitiesApi.chatTitlePrompt,
        i = metadata?.chatTitleGenerationPrompt || (n ? a : ""),
        r = i || !s ? "" : `Answer in ${s.name}`;
      return chatController.updateCreateGenerator(lB), await chatController.generateChatTitle({
        messages: e,
        modelID: lO.id,
        prompt: [i || ChatUtilitiesApi.chatTitlePrompt, r].join("\n")
      });
    }, [chatController, lO, metadata, titleGenerationSettings, lB]),
    ot = () => {
      setTimeout(() => {
        let e = document.querySelectorAll(".tts-play-button");
        if (!e.length) return;
        let t = e[e.length - 1];
        t && t.click();
      }, 200);
    },
    os = async () => {
      rp(null);
    },
    oa = async () => {
      l1() && 0 !== messages.length && oc({
        index: messages.length - 1
      });
    };
  (0, React.useEffect)(() => {
    setTimeout(() => {
      lk();
    }, 0);
  }, [messages]);
  let on = () => {
      az.current || (rt(""), aO([]), setEdittingIndex(-1));
    },
    oi = async () => {
      try {
        chatController.stopAllGenerators();
      } catch (error) {}
      chatController.setLoading(false);
    },
    or = (0, React.useCallback)(() => {
      chatController.clearContext(), setSkippedMessagesCount(0), rh(), lN(), setTimeout(() => {
        rL();
      }, 200);
    }, [chatController, rL, lN, rh]),
    ol = e => {
      let {
        content: t,
        promptStart,
        promptEnd
      } = function ({
        draft,
        prompt,
        selectionStart,
        selectionEnd
      }) {
        let n = draft || "",
          i = prompt || "",
          r = "/" === n.trim();
        if (!n.trim() || r) return {
          content: i,
          promptStart: 0,
          promptEnd: i.length
        };
        let l = n.length,
          o = e => Number.isInteger(e) && e >= 0 && e <= l,
          d = o(selectionStart) ? selectionStart : l,
          c = o(selectionEnd) && selectionEnd >= d ? selectionEnd : d,
          u = n.slice(0, d),
          m = n.slice(c),
          h = u && !/\s$/.test(u) ? "\n\n" : "",
          x = m && !/^\s/.test(m) ? "\n\n" : "",
          p = u.length + h.length,
          f = p + i.length;
        return {
          content: u + h + i + x + m,
          promptStart: p,
          promptEnd: f
        };
      }({
        draft: content,
        prompt: e.prompt,
        selectionStart: rw.current?.selectionStart,
        selectionEnd: rw.current?.selectionEnd
      });
      rt(t), setTimeout(() => {
        rL(true), oo({
          promptRange: {
            start: promptStart,
            end: promptEnd
          }
        }) || rw.current?.setSelectionRange(promptEnd, promptEnd);
      }, 600);
    },
    oo = ({
      promptRange
    } = {}) => {
      let t = rw.current?.value || "",
        s = promptRange ? promptRange.start : (rw.current?.selectionStart || 0) + 1,
        a = promptRange ? promptRange.end : t.length,
        n = t.indexOf("{{", s),
        i = -1 === n ? -1 : t.indexOf("}}", n);
      return -1 !== n && -1 !== i && i + 2 <= a && (rw.current.setSelectionRange(n, i + 2, "forward"), true);
    },
    od = (0, React.useCallback)(e => {
      chatController.deleteMessageByUUID(e);
    }, [chatController]),
    oc = (0, React.useCallback)(({
      index,
      updatedContent
    }) => {
      if (loading) return void ReactHotToast.c.error(Locale.f._({
        id: "wNB7kz"
      }));
      let s = messages.slice(0, index + 1),
        a = s[index],
        n = !!("tool" === a.role || a.tool_calls?.length),
        i = e => !!("tm_multi_responses" === e.type && e.responses.some(e => e.messages.find(e => "user" === e.role))) || (n ? "user" === e.role || "tool" === e.role : "user" === e.role);
      for (; s.length > 0;) {
        if (!i(s[s.length - 1])) {
          s.pop();
          continue;
        }
        break;
      }
      if (0 === s.length) return void ReactHotToast.c.error(Locale.f._({
        id: "b4ICwD"
      }));
      let r = s.length - 1,
        l = structuredClone(s.pop());
      if ("tm_multi_responses" === l.type) for (let e of l.responses) for (; e.messages.length > 0;) {
        if (!i(e.messages[e.messages.length - 1])) {
          e.messages.pop();
          continue;
        }
        break;
      }
      if ("user" !== l.role && "tool" !== l.role && "tm_multi_responses" !== l.type) return void ReactHotToast.c.error(Locale.f._({
        id: "pYWUg-"
      }));
      let o = messages.slice(r + 1),
        d = [...s, {
          ...l,
          updatedAt: new Date(),
          ...(updatedContent ? {
            content: updatedContent
          } : {}),
          ...(updatedContent && "user" === l.role ? {
            outputSettings: (0, ChatUtilitiesApi.pC)(ly) || {}
          } : {}),
          ...(o.length ? {
            createdAt: new Date(),
            threads: [...(l.threads || []), {
              messages: o,
              createdAt: l.createdAt,
              userMessageContent: l.content,
              userMessageOutputSettings: l.outputSettings ?? null
            }].sort((e, t) => new Date(e.createdAt) - new Date(t.createdAt))
          } : {})
        }];
      e4(d), rT ? lJ(d) : lX(d);
    }, [lX, rT, lJ, messages, loading, e4, ly]),
    ou = (0, React.useCallback)(e => {
      let t = messages.findIndex(t => t.uuid === e.uuid);
      -1 !== t && oc({
        index: t
      });
    }, [oc, messages]),
    om = (0, React.useCallback)(({
      messageUUID,
      exclude
    }) => {
      chatController.excludeMessagesFromContext({
        messageUUIDs: [messageUUID],
        exclude
      });
    }, [chatController]),
    oh = (0, React.useCallback)(({
      message,
      threadIndex
    }) => {
      e4(s => {
        let a = s.findIndex(t => t.uuid === message.uuid),
          n = s[a];
        if (!n?.threads?.length) return s;
        let i = n.threads[threadIndex];
        if (!i) return s;
        let r = s.slice(a + 1),
          l = s.slice(0, a),
          o = "userMessageOutputSettings" in i ? i.userMessageOutputSettings : n.outputSettings;
        return [...l, {
          ...Lodash.default.omit(n, "outputSettings"),
          ...(o ? {
            outputSettings: o
          } : {}),
          updatedAt: new Date(),
          createdAt: i.createdAt,
          content: i.userMessageContent || n.content,
          threads: [...n.threads.filter((e, s) => s !== threadIndex), {
            messages: r,
            createdAt: n.createdAt,
            userMessageContent: n.content,
            userMessageOutputSettings: n.outputSettings ?? null
          }].sort((e, t) => new Date(e.createdAt) - new Date(t.createdAt))
        }, ...i.messages];
      });
    }, [e4]),
    op = (0, React.useCallback)(e => {
      az.current || e4(t => {
        let s = t[e];
        return s && setTimeout(() => {
          az.current || (setEdittingIndex(e), aO([]), "system" === s.role && s.originalContent ? setContent(s.originalContent) : "string" == typeof s.content ? setContent(s.content) : (setContent(s.content?.find?.(e => "text" === e.type)?.text || ""), "assistant" !== s.role && aO((0, AttachmentReferenceResolverApi.I)({
            content: s.content,
            attachments: attachmentRegistry
          })?.filter?.(e => "text" !== e.type) || [])), rL(true), rw.current?.setSelectionRange(rw.current?.value?.length || 0, rw.current?.value?.length || 0));
        }, 200), t;
      });
    }, [attachmentRegistry, rL, e4]),
    dn = (0, React.useCallback)(() => {
      op(messages.findIndex(e => "user" === e.role)), rm();
    }, [messages, op, rm]),
    di = (0, React.useCallback)(e => {
      onOpenPluginsSetings(e);
    }, [onOpenPluginsSetings]),
    dr = (0, React.useCallback)(({
      toolCall,
      message
    }) => {
      is({
        toolCall,
        message
      });
    }, []),
    dl = (0, React.useCallback)(e => {
      setResponse(e);
    }, []),
    dd = (0, React.useMemo)(() => new Map(messages.flatMap(e => "tm_multi_responses" === e.type ? e.responses.flatMap(e => e.messages) : e).filter(e => "tool" === e.role && e.tool_call_id).map(e => [e.tool_call_id, e])), [messages]),
    dc = (0, React.useCallback)(e => dd.get(e?.id), [dd]),
    du = (0, React.useCallback)(e => {
      e4(t => {
        let s = [...t];
        if (t[e].isPinned) {
          let t = {
            ...s[e]
          };
          delete t.isPinned, s[e] = t;
        } else s[e] = {
          ...t[e],
          isPinned: true
        };
        return s.filter(e => e.isPinned).length || ak(false), s;
      });
    }, [e4]),
    dm = (0, React.useCallback)(e => {
      setSelectMode(t => (t ? setSelectedMessageUUIDs(new Set()) : e && setSelectedMessageUUIDs(new Set([e])), !t));
    }, []),
    dh = (0, React.useCallback)(() => {
      setSelectedMessageUUIDs(new Set(messages.map(e => e.uuid).filter(Boolean)));
    }, [messages]),
    dx = (0, React.useCallback)(() => {
      setSelectedMessageUUIDs(new Set());
    }, []),
    dp = (0, React.useCallback)(() => {
      let e = new Set(messages.map(e => e.uuid).filter(Boolean));
      setSelectedMessageUUIDs(t => {
        let s = new Set();
        return e.forEach(e => {
          t.has(e) || s.add(e);
        }), s;
      });
    }, [messages]),
    df = (0, React.useCallback)(() => {
      let e = Array.from(selectedMessageUUIDs);
      0 !== e.length && (chatController.excludeMessagesFromContext({
        messageUUIDs: e,
        exclude: false
      }), setSelectedMessageUUIDs(new Set()), dm());
    }, [selectedMessageUUIDs, chatController, dm]),
    dg = (0, React.useCallback)(() => {
      let e = Array.from(selectedMessageUUIDs);
      0 !== e.length && (chatController.excludeMessagesFromContext({
        messageUUIDs: e,
        exclude: true
      }), setSelectedMessageUUIDs(new Set()), dm());
    }, [selectedMessageUUIDs, chatController, dm]),
    db = (0, React.useCallback)(() => {
      let e = Array.from(selectedMessageUUIDs);
      0 !== e.length && (chatController.deleteMessagesByUUIDs(e), setSelectedMessageUUIDs(new Set()), dm());
    }, [selectedMessageUUIDs, chatController, dm]),
    dj = e => {
      aO([...a_, ...e]), rL();
    },
    dv = () => (exampleChats?.length ? exampleChats : ExampleChatDataApi.default.chats).map(e => e.chatID).includes(chatID),
    dw = (0, React.useCallback)(() => {
      setTimeout(() => {
        l2(), rL();
      }, 500);
    }, [rL]),
    dy = (0, React.useMemo)(() => (0, ChatUtilitiesApi.isChatFeatureEnabled)("textToSpeech", chatFeatures) && fallbackCharacter?.speechSettings?.speechSource !== "disabled", [chatFeatures, fallbackCharacter]),
    dk = async (e, t) => {
      if (e?.type === "model") {
        rf(e.id), setSelectedMultimodelIDs([e.id]), setTimeout(() => {
          rL();
        }, 400);
        return;
      }
      if (e?.action) {
        "/" === content && rt(""), "open-prompt-library" === e.action ? av(true) : "open-ai-characters" === e.action ? sX(true) : "open-output-settings" === e.action ? sr(true) : "upload-files" === e.action ? rr.current?.click() : "voice-input" === e.action ? iy(true) : "open-editor" === e.action && ng();
        return;
      }
      "prompt" === e.type ? ol(e) : "character" === e.type ? onNewChatRequested({
        character: e
      }) : setTimeout(() => {
        onChatSelected(e, {
          search: t
        });
      }, 100);
    },
    dN = (0, React.useCallback)(e => {
      let t = messages[e];
      t && _ViewlSRef.current?.scrollToMessageUUID(t.uuid);
    }, [messages]),
    dC = deltaMessage?.content || deltaMessage?.reasoning_content || deltaMessage?.function_call || deltaMessage?.tool_calls,
    d_ = (ey = rE?.role === "assistant" && "length" === rE.finish && !(0, ChatUtilitiesApi.ON)(rE)?.length, eN = (ek = rE?.usage?.total_tokens) > 0 && t_.contextLength > 0 && ek < t_.contextLength, !loading && !dC && ey && eN),
    dO = (0, React.useMemo)(() => [...allPlugins, ApplicationConstantsApi.V, ApplicationConstantsApi.K, ApplicationConstantsApi.H, ToolboxSection6.f, ChatUtilitiesSection1.d, MemoryCommandRuntimeSection1.N, ...BuiltInPluginCatalogApi.default], [allPlugins]),
    dS = (0, React.useCallback)(e => dO.find(t => Array.isArray(t.mcpDetails?.tools) ? t.mcpDetails.tools.some(t => t === e) : t.id === e || (0, ChatStorageSection1.f)(t).some(t => t.openaiSpec?.name === e)), [dO]),
    dL = (0, React.useCallback)(e => e.pluginUUID ? dO.find(t => t.uuid === e.pluginUUID) : e.function ? dO.find(t => Array.isArray(t.mcpDetails?.tools) ? t.mcpDetails.tools.some(t => t === e.function.name) : !!(0, ChatStorageSection1.f)(t).some(t => t.openaiSpec?.name === e.function.name) || t.id === e.function.name) : void 0, [dO]),
    dM = (0, React.useCallback)(e => <MessageUserAvatarButtonView message={e} fallbackCharacter={fallbackCharacter} fallbackModel={fallbackModel} fallbackAvatarURL={rB} findCharacterByID={tc} getModelInfo={getModelInfo} userProfilePicURL={st?.picURL} lookupPluginByCallParam={dL} onUserProfileClick={onUserProfileClick} onCharacterAvatarClick={aQ} onBotAvatarClick={setModel} onPluginClick={di} />, [fallbackCharacter, fallbackModel, rB, tc, getModelInfo, st?.picURL, dL, onUserProfileClick, aQ, setModel, di]),
    dI = (e, t) => ({
      ...e,
      role: "assistant",
      primaryResponseID: t.id,
      model: t?.model,
      usage: (t?.messages || []).slice(-1)?.[0]?.usage
    }),
    dA = (0, React.useCallback)(({
      messageUUID,
      responseID
    }) => {
      e4(s => s.map(s => {
        if (s.uuid === messageUUID) if (!responseID) return {
          ...s,
          primaryResponseID: null
        };else {
          let e = s.responses.find(e => e.id === responseID);
          return dI(s, e);
        }
        return s;
      }));
    }, [e4]),
    dP = (0, React.useCallback)(({
      messageUUID,
      modelID,
      finalizePrompt
    }) => {
      let n = finalizePrompt?.trim() || ap,
        i = {
          id: (0, UuidUtilitiesApi.f)(),
          model: modelID,
          messages: [],
          combined: true,
          finalizePrompt: n
        };
      chatController.setLoading(true), e4(t => t.map(t => t.uuid === messageUUID ? dI({
        ...t,
        responses: [i, ...(t.responses || [])],
        primaryResponseID: i.id
      }, i) : t));
      let r = lq({
          modelID: i.model
        }),
        l = lB({
          metadata: {
            type: "GEN_MULTI_RESPONSE",
            responseID: i.id,
            messageUUID
          },
          customSystemPrompt: r.systemMessage
        });
      chatController.setMultiResponseGenerator({
        generator: l,
        responseID: i.id,
        messageUUID,
        getErrorMessage: lH
      });
      let o = handleMessagesMessageUUID({
        messages,
        messageUUID,
        finalizePrompt: n
      });
      return l.run({
        model: i.model,
        agentID: fallbackCharacter?.id,
        pluginUUIDs: lb.map(e => e.uuid),
        generationParams: r,
        historyMessages: o,
        contextVariables: {
          chatID
        },
        project: e8,
        userProfile: st,
        memorySettings: i8,
        enableEnhancedRendering: enhancedRendering
      }), i;
    }, [lb, chatController, lB, fallbackCharacter, e8, st, lq, lH, ap, chatID, messages, e4, i8, enhancedRendering]),
    dE = (0, React.useCallback)(({
      messageUUID,
      modelID
    }) => {
      let a = {
        id: (0, UuidUtilitiesApi.f)(),
        model: modelID,
        messages: []
      };
      chatController.setLoading(true), e4(t => t.map(t => t.uuid === messageUUID ? {
        ...t,
        responses: [...(t.responses || []), a]
      } : t));
      let n = lq({
          modelID: a.model
        }),
        i = lB({
          metadata: {
            type: "GEN_MULTI_RESPONSE",
            responseID: a.id,
            messageUUID
          },
          customSystemPrompt: n.systemMessage
        });
      chatController.setMultiResponseGenerator({
        generator: i,
        responseID: a.id,
        messageUUID,
        getErrorMessage: lH
      });
      let r = [];
      for (let t of messages) {
        if (t.uuid === messageUUID) break;
        r.push(t);
      }
      return i.run({
        model: a.model,
        agentID: fallbackCharacter?.id,
        pluginUUIDs: lb.map(e => e.uuid),
        generationParams: n,
        historyMessages: r,
        contextVariables: {
          chatID
        },
        project: e8,
        userProfile: st,
        memorySettings: i8,
        enableEnhancedRendering: enhancedRendering
      }), a;
    }, [lb, chatController, lB, fallbackCharacter, e8, st, lq, lH, chatID, messages, e4, i8, enhancedRendering]),
    dT = (0, React.useCallback)(({
      messageUUID,
      responseID,
      replyContent
    }) => {
      let n = "string" == typeof replyContent ? [{
        type: "text",
        text: replyContent
      }] : Array.isArray(replyContent) ? replyContent : null;
      if (!n) return;
      let i = messages.find(t => t.uuid === messageUUID)?.responses.find(e => e.id === responseID);
      if (!i) return;
      chatController.setLoading(true);
      let r = messages.map(t => t.uuid === messageUUID ? {
        ...t,
        responses: t.responses?.map(e => e.id === responseID ? {
          ...e,
          messages: [...(e.messages || []), {
            role: "user",
            content: n,
            uuid: (0, UuidUtilitiesApi.f)(),
            createdAt: new Date(),
            outputSettings: (0, ChatUtilitiesApi.pC)(ly) || {}
          }]
        } : e)
      } : t);
      e4(r);
      let l = lq({
          modelID: i.model
        }),
        o = lB({
          metadata: {
            type: "GEN_MULTI_RESPONSE",
            responseID,
            messageUUID
          },
          customSystemPrompt: l.systemMessage
        });
      chatController.setMultiResponseGenerator({
        generator: o,
        responseID,
        messageUUID,
        getErrorMessage: lH
      });
      let d = [];
      for (let t of r) {
        if (t.uuid === messageUUID) {
          d.push(...(t.responses?.find(e => e.id === responseID)?.messages || []));
          break;
        }
        d.push(t);
      }
      return o.run({
        model: i.model,
        agentID: fallbackCharacter?.id,
        pluginUUIDs: lb.map(e => e.uuid),
        generationParams: l,
        historyMessages: d,
        contextVariables: {
          chatID
        },
        project: e8,
        userProfile: st,
        memorySettings: i8,
        enableEnhancedRendering: enhancedRendering
      }), i;
    }, [lb, chatController, lB, fallbackCharacter, ly, e8, st, lq, lH, chatID, messages, e4, i8, enhancedRendering]),
    dD = (0, React.useCallback)(({
      messageUUID,
      responseID,
      responseMessageUUID
    }) => {
      let a = messages.find(t => t.uuid === messageUUID)?.responses.find(e => e.id === responseID);
      if (!a) return;
      let n = (a.messages || []).findIndex(e => e.uuid === responseMessageUUID);
      if (-1 === n) return;
      chatController.setLoading(true);
      let i = messages.map(s => s.uuid === messageUUID ? {
        ...s,
        responses: s.responses?.map(e => {
          if (e.id === responseID) {
            let t = (e.messages || []).slice(0, n + 1);
            for (; t.length > 0 && "user" !== t[t.length - 1].role;) t.pop();
            return {
              ...e,
              messages: t,
              error: null
            };
          }
          return e;
        })
      } : s);
      e4(i);
      let r = i.find(t => t.uuid === messageUUID)?.responses.find(e => e.id === responseID)?.messages || [],
        l = a.combined && !r.some(e => "user" === e.role) ? handleMessagesMessageUUID({
          messages: i,
          messageUUID,
          finalizePrompt: a.finalizePrompt?.trim() || ap
        }) : [];
      if (!l.length) for (let s of i) {
        if (s.uuid === messageUUID) {
          l.push(...(s.responses?.find(e => e.id === responseID)?.messages || []));
          break;
        }
        l.push(s);
      }
      return lG({
        response: a,
        messageUUID,
        historyMessages: l
      }), a;
    }, [chatController, lG, ap, messages, e4]),
    dU = (0, React.useCallback)(({
      messageUUID,
      responseID
    }) => {
      chatController.deleteResponseItem({
        messageUUID,
        responseID
      });
    }, [chatController]),
    dR = (0, React.useCallback)(e => chatController.getActiveGenerators().find(t => t.getMetadata()?.responseID === e), [chatController]),
    dz = (0, ChatUtilitiesApi.isChatFeatureEnabled)("pickCharacters", chatFeatures) && !orgForcedCharacter,
    dF = !!(content.length || a_.length),
    dB = (0, React.useMemo)(() => {
      let e = (selectedMultimodelIDs || []).map(e => getModelInfo(e)).filter(Boolean);
      return e.length ? e.map(e => Array.isArray(e.providerTools) ? e.providerTools : []).reduce((e, t) => e.filter(e => t.includes(e))) : [];
    }, [selectedMultimodelIDs, getModelInfo]),
    dq = (0, React.useMemo)(() => (selectedMultimodelIDs || []).map(e => getModelInfo(e)).filter(Boolean), [selectedMultimodelIDs, getModelInfo]),
    dW = (0, React.useCallback)(async (...e) => {
      onForkChat(...e);
    }, [onForkChat]),
    dH = (0, React.useCallback)(({
      sources
    }) => {
      aC({
        open: true,
        sources: sources || []
      });
    }, []),
    dG = (0, React.useCallback)(e => {
      _ViewlSRef.current?.scrollToMessageUUID(e);
    }, []),
    dK = (0, React.useMemo)(() => messages.filter(e => e.isPinned), [messages]),
    dV = (0, React.useCallback)(() => oe(messages), [oe, messages]),
    d$ = (0, React.useCallback)(() => {
      ak(true);
    }, []),
    dY = (0, React.useCallback)(() => {
      onOpenShareChatPopup?.(chatID);
    }, [chatID, onOpenShareChatPopup]),
    dJ = (0, React.useCallback)(({
      source,
      inputParams
    }) => {
      e1({
        source,
        inputParams
      });
    }, []),
    dZ = (0, React.useCallback)(e => {
      setIsTemporaryChat(e), e && re(), setTimeout(() => {
        rL();
      }, 200);
    }, [re, rL, setIsTemporaryChat]),
    dX = (0, React.useCallback)(e => {
      setSnapshotID(e), i5(true);
    }, []),
    dQ = (0, React.useCallback)(() => {
      sI(true);
    }, []);
  function d0(e) {
    JsCookie.f.get("typingmindcloud_token") ? setEnableKB(e) : enableKB ? setEnableKB(false) : setKBWelcomePopup(true);
  }
  let d1 = (0, React.useCallback)(e => {
      let t = (Array.isArray(e) ? e : []).filter(e => getModelInfo(e));
      t.length && (setUserInstalledModelIDs(e => {
        let s = e || [],
          a = t.filter(e => !s.includes(e));
        return a.length ? [...a, ...s] : s;
      }), setSelectedMultimodelIDs(t), rf(t[0]), tt && setDefaultModel(1 === t.length ? t[0] : t), setTimeout(() => {
        rL();
      }, 400));
    }, [rL, getModelInfo, setSelectedMultimodelIDs, setDefaultModel, setUserInstalledModelIDs, tt, rf]),
    d2 = <div className={"resize-container relative @container dark:bg-[--main-dark-color] flex h-full min-h-0 flex-1"} data-element-id={"chat-space-background"} key={chatID}>
        {[<div className={"h-full flex flex-col flex-1 min-w-0"}>
            {[renderChatHeader({
          chatFeatures,
          onSidebarMenuClick,
          sidebarOpen,
          e8,
          i6,
          tc,
          onOpenProjectSettings,
          onCreateNewChatInFolder,
          e3,
          persisted,
          chatTitle,
          eQ,
          onDeleteChat,
          chatID,
          onOpenShareChatPopup,
          onExportChat,
          eX,
          setChatTitle,
          preloadChatData,
          onEditChatTitle,
          e2,
          e5,
          oe,
          messages,
          showBuyButton,
          eS,
          setOpenBuy,
          ag,
          af,
          percentOff,
          endDateShort,
          showNavBar,
          ny,
          nk,
          dV,
          t_,
          allowToShowCostEstimation,
          dK,
          d$,
          estimatedCost,
          dG,
          st,
          selectedMultimodelIDs,
          dY,
          dn,
          or,
          isTemporaryChat,
          dZ,
          ni,
          selectMode,
          iA,
          dm
        }), renderConversationBody({
          divRef3,
          isTemporaryChat,
          fallbackCharacter,
          e3,
          customBrandSection,
          td,
          welcomeMessage,
          showWelcomeMessage,
          contentWidth3,
          chatFeatures,
          orgForcedCharacter,
          systemCharacters,
          persisted,
          onNewChatRequested,
          rp,
          setOpenCharacterList,
          messages,
          allowResetCharacter,
          r_,
          l2,
          allPlugins,
          dq,
          i7,
          setModel,
          fallbackModel,
          initialChatSystemMessage,
          sI,
          results,
          lA,
          dM,
          t_,
          dH,
          dy,
          fontSize2,
          iM,
          _ViewlSRef,
          loading,
          deltaMessage,
          installedModels,
          edittingIndex,
          rz,
          searchTarget,
          showPlayButton,
          pinArtifacts,
          artifactVersions,
          showKnowledgeBaseResults,
          assistantTitle,
          selectMode,
          selectedMessageUUIDs,
          setSelectedMessageUUIDs,
          iA,
          dm,
          dR,
          getModelInfo,
          tc,
          dL,
          od,
          op,
          du,
          dU,
          dP,
          dE,
          dT,
          dW,
          onSpeechSettingClick,
          ou,
          dD,
          oh,
          om,
          dr,
          dc,
          dl,
          iI,
          dA,
          selectArtifact,
          setPinArtifacts,
          ah,
          dJ,
          divRef6,
          plugin,
          setPlugin,
          lX,
          skippedMessagesCount,
          searchEngine,
          dv,
          useClientSideModel,
          dw,
          dC,
          d_,
          l1,
          l5,
          rE,
          l9,
          eP,
          l0,
          aS,
          rI,
          i0,
          eT,
          os,
          oa,
          setOpenBuy,
          aM
        }), requireSelectCharacterBeforeChat && !fallbackCharacter && e3 ? <div className={ow("z-30 w-full transition-all duration-300")}>
                  {<div className={"p-4 text-center text-gray-500 bg-white dark:bg-gray-950"}>
                      {<Translation.O id={"rSHV7E"} />}
                    </div>}
                </div> : null, selectMode ? <BulkChatActions selectedCount={selectedMessageUUIDs.size} contentWidth={contentWidth3} onSelectAll={dh} onDeselectAll={dx} onInvertSelections={dp} onIncludeInContext={df} onExcludeFromContext={dg} onDelete={db} onExit={dm} /> : null, <div ref={divRef5} className={ow("z-30 transition-all duration-300 px-4", dv() || requireSelectCharacterBeforeChat && !fallbackCharacter && e3 ? "hidden" : "", selectMode || np ? "hidden" : "")}>
                {<div className={ow("@container/chat-composer mx-auto w-full hide-when-print transition-all pt-2.5")} style={{
            maxWidth: contentWidth3
          }}>
                    {[e3 && fallbackCharacter && fallbackCharacter.conversationStarters?.length && !dF ? <div className={ow("grid grid-cols-1 sm:grid-cols-2 gap-2 mb-1", fallbackCharacter.conversationStarters.length > 4 || fallbackCharacter.conversationStarters.length > 2 && window.innerWidth < 768 ? "max-h-[148px] overflow-auto custom-scrollbar" : "")}>
                          {[<div className={"col-span-full text-xs font-medium text-slate-500 dark:text-slate-400"}>
                              {<Translation.O id={"eP1iDc"} />}
                            </div>, fallbackCharacter.conversationStarters.map((e, t) => <DelayEnterView style={{
                transitionDelay: `${t / 10}s`
              }} className={"flex"} enter={"ease-out duration-300"} enterFrom={"opacity-0 translate-y-4"} enterTo={"opacity-100 translate-y-0"} leave={"ease-in duration-200"} leaveFrom={"opacity-100 translate-y-0"} leaveTo={"opacity-0 translate-y-4 h-0"} key={e.id}>
                                {<div data-element-id={"chat-conversation-starter-item"} data-element-key={e.id} onClick={() => {
                  l1() && l9(e.text || "");
                }} className={"text-slate-900 dark:text-white bg-slate-900/5 hover:bg-slate-900/10 dark:hover:bg-white/10 dark:bg-white/5 transition-colors w-full rounded-lg line-clamp-2 py-2 px-3 text-sm text-start flex items-center justify-between gap-2 cursor-pointer group"}>
                                    {[<div className={" flex items-center justify-center gap-2"}>
                                        {<span className={"line-clamp-2"}>
                                            {e.text}
                                          </span>}
                                      </div>, <button data-element-id={"chat-conversation-starter-edit-button"} aria-label={Locale.f._({
                    id: "_t9Hiz"
                  })} onClick={t => {
                    t.stopPropagation(), t.preventDefault(), rt(e.text), rL(true);
                  }} data-tooltip-id={"starter-tooltip"} className={"group-hover:opacity-100 opacity-0 ring-1 ring-slate-400 dark:ring-white/20 justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors p-2 md:p-1 rounded-lg md:rounded-md active:bg-slate-900/25 hover:bg-slate-900/20  text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"}>
                                        {<EditPencilIcon className={"w-4 h-4"} />}
                                      </button>]}
                                  </div>}
                              </DelayEnterView>), <ReactTooltip.f id={"starter-tooltip"} place={"top"}>
                              {<Translation.O id={"MMcsI2"} />}
                            </ReactTooltip.f>]}
                        </div> : null, <div inert={inert} className={inert ? "opacity-50" : ""}>
                        {[a_.length ? <div data-element-id={"chat-input-attachment-list"} className={ow("flex items-center justify-start gap-2 flex-wrap mb-2")}>
                              {a_.map((e, t) => <AttachmentAndImageViewerApi.f attachmentFile={e} allowPreview={false} loading={e.id && aA.has(e.id)} showError={aB.has(e.id)} uploadProgress={aE.get(e.id)?.progress} onRemove={() => {
                  nT.current.cancelUpload(e), aO(a_.filter((e, s) => s !== t));
                }} onPasteAsText={async () => {
                  let s = e.text || "";
                  if (!s && e.sync?.url) try {
                    aP(t => {
                      let s = new Set(t);
                      return s.add(e.id), s;
                    }), s = await (0, PresignedResourceFetchApi.E)(e.sync.url);
                  } catch (error) {
                    console.error("error fetching attachment", error), ReactHotToast.c.error(Locale.f._({
                      id: "RR2vNF"
                    }));
                    return;
                  } finally {
                    aP(t => {
                      let s = new Set(t);
                      return s.delete(e.id), s;
                    });
                  }
                  if (rw.current?.selectionStart !== void 0 && rw.current?.selectionEnd !== void 0) {
                    let e = rw.current?.selectionStart,
                      a = rw.current?.selectionEnd;
                    rt(content.slice(0, e) + s + content.slice(a)), aO(a_.filter((e, s) => s !== t)), setTimeout(() => {
                      rL(true), rw.current?.setSelectionRange(e, e + s.length);
                    }, 300);
                    return;
                  }
                  rt(s), aO(a_.filter((e, s) => s !== t)), rw.current && setTimeout(() => {
                    rL(true), rw.current?.setSelectionRange(rw.current.value.length, rw.current.value.length), rw.current?.scrollTo?.(0, rw.current.scrollHeight);
                  }, 300);
                }} onRename={-1 === edittingIndex ? e => {
                  aO(a_.map((s, a) => a === t ? {
                    ...s,
                    metadata: {
                      ...s.metadata,
                      name: e
                    }
                  } : s));
                } : void 0} model={fallbackModel} showEstimatedCost={(0, ChatUtilitiesApi.isChatFeatureEnabled)("showChatInfo", chatFeatures) && allowToShowCostEstimation && showEstimatedCost2} modelInfo={t_} key={e.id || e.metadata?.localBlobID || t} />)}
                            </div> : null, a6 && (content || "").indexOf("\n----") > -1 ? <div className={"w-full antialiased dark:text-white text-slate-900 p-3 mb-2 bg-white dark:bg-[--main-dark-color] rounded-xl ring-inset ring-1 ring-slate-400 dark:ring-slate-600 justify-start inline-flex gap-2"}>
                              {[<InfoCircleIcon className={"w-5 h-5 flex-shrink-0"} />, <div className={"flex flex-col gap-1"}>
                                  {[<div className={"text-sm font-semibold leading-5"}>
                                      {[<Translation.O id={"A8sVYP"} values={{
                      0: l4(content).queueItems?.length + 1 || 0
                    }} />, " ", <button data-element-id={"chat-input-queue-disable-button"} onClick={() => a7(false)} className={"dark:text-red-500 text-red-600 font-semibold hover:underline"}>
                                          {["(", <Translation.O id={"cO9-2L"} />, ")"]}
                                        </button>]}
                                    </div>, <div className={"text-sm font-normal leading-5"}>
                                      {<Translation.O id={"7fH3I5"} />}
                                    </div>]}
                                </div>]}
                            </div> : null]}
                      </div>, <div inert={inert} className={ow("pb-1 flex flex-wrap items-center gap-x-4 gap-y-1 justify-between", inert ? "opacity-50 grayscale" : "")}>
                        {[(0, ChatUtilitiesApi.isChatFeatureEnabled)("modelSettings", chatFeatures) || (0, ChatUtilitiesApi.isChatFeatureEnabled)("usePlugins", chatFeatures) ? <div className={"flex items-center gap-1"}>
                              {[(0, ChatUtilitiesApi.isChatFeatureEnabled)("modelSettings", chatFeatures) ? <ModelPicker onModelSettingsClick={dQ} onGlobalModelSettingsClick={onGlobalModelSettingsClick} fallbackModelIcon={t_?.iconUrl} allowChangeModel={allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel} isNewChat={e3} selectedMultimodelIDs={selectedMultimodelIDs} showMultiModelSelection={(0, ChatUtilitiesApi.isChatFeatureEnabled)("multiModels", chatFeatures)} disabled={loading} onModelsSelected={d1} /> : null, (0, ChatUtilitiesApi.isChatFeatureEnabled)("usePlugins", chatFeatures) ? <EnabledPlugins allowModifyPlugins={!fallbackCharacter?.isEnforceAssignedPlugins} onOpenPluginSettings={e => {
                  onOpenPluginsSetings(e);
                }} hidePluginsOnMobile={showBuyButton} characterAssignedPlugins={fallbackCharacter?.assignedPlugins} availableProviderToolIDs={dB} selectedMultimodelIDs={selectedMultimodelIDs} getModelInfo={getModelInfo} inactive={selectedMultimodelIDs.length <= 1 && !t_.pluginSupported} /> : null]}
                            </div> : null, <div className={ow("transition-all ms-auto shrink-0", dF || loading || -1 !== edittingIndex ? "opacity-0 pointer-events-none" : "opacity-100", selectMode ? "hidden" : "")}>
                            {<ChatPageView21 messages={messages} onRegenerate={oa} onNewChatRequested={onNewChatRequested} appendReplyAndSubmit={l9} />}
                          </div>]}
                      </div>, <div data-element-id={"chat-space-end-part"} className={"pb-safe"}>
                        {[edittingIndex > -1 ? <div data-element-id={"edit-message-label"} className={"text-white text-xs font-normal px-3 py-1 bg-blue-600 rounded-ss-lg rounded-se-lg justify-center items-center gap-1 inline-flex leading-4 w-fit truncate"}>
                              {[<span>{<Translation.O id={"QjH-ZX"} />}</span>, <WidthHeightView17 className={"w-3 h-3 shrink-0"} />]}
                            </div> : null, <div {...getRootProps()} className={ow("transition-colors rounded-xl pt-0 mb-4", inert ? "bg-gray-200 dark:bg-neutral-900" : "bg-slate-100 dark:bg-slate-950", edittingIndex > -1 ? "border border-blue-600 rounded-ss-none" : "", showFirstMsgTooltip ? "outline-2 outline-blue-500 outline" : "")}>
                            {[isDragActive ? <div className={"border-dashed border-2 border-gray-500 rounded-lg p-4 text-center text-gray-500 font-medium flex items-center justify-center gap-2"}>
                                  {[<ReactIconsMediumPackApi.i className={"w-6 h-6 animate-bounce"} />, <span>
                                      {<Translation.O id={"jZbL7w"} />}
                                    </span>]}
                                </div> : null, <div data-element-id={"message-input"} className={"w-full"}>
                                {<div data-element-id={"input-row"} className={ow("relative w-full")}>
                                    {[showFirstMsgTooltip ? <div className={"up-down-animation absolute -top-14 start-1/3 z-[100]"}>
                                          {<div className={"relative rounded-xl bg-blue-600 px-5 py-3 text-white z-50"}>
                                              {[<p className={"text-sm font-medium"}>
                                                  {<Translation.O id={"irQm94"} />}
                                                </p>, <div className={"absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 transform rotate-45 bg-blue-600"} />]}
                                            </div>}
                                        </div> : null, renderComposerTextArea({
                      inert,
                      character,
                      setCharacter,
                      edittingIndex,
                      sY,
                      divRef,
                      sJ,
                      rt,
                      rL,
                      dk,
                      systemCharacters,
                      orgPrompts,
                      systemModels,
                      orgModelSettings,
                      allowChangeModel,
                      fallbackCharacter,
                      chatFeatures,
                      orgForcedCharacter,
                      sC,
                      hiddenInputActions,
                      setHiddenInputActions,
                      rA,
                      lp,
                      t_,
                      enableKB,
                      d0,
                      nZ,
                      lx,
                      lg,
                      enableBackgroundMode,
                      setEnableBackgroundMode,
                      renderShortcut,
                      sZ,
                      divRef2,
                      sX,
                      aj,
                      divRef4,
                      ol,
                      av,
                      iB,
                      iR,
                      rw,
                      aK,
                      onNotification,
                      aH,
                      dj,
                      aO,
                      a_,
                      l6,
                      l3,
                      content,
                      enterToSend,
                      dF,
                      loading,
                      op,
                      messages,
                      on,
                      e3,
                      onNewChatRequested,
                      oi,
                      oo,
                      sidebarOpen,
                      dz,
                      aW,
                      fontSize2,
                      r5
                    }), <div className={ow("flex items-center justify-between gap-2 w-full px-1 py-1")} data-element-id={"chat-input-actions"}>
                                        {[renderComposerActions({
                        inert,
                        edittingIndex,
                        rS,
                        dk,
                        sJ,
                        systemCharacters,
                        orgPrompts,
                        orgModelSettings,
                        systemModels,
                        rf,
                        chatFeatures,
                        orgForcedCharacter,
                        allowChangeModel,
                        fallbackCharacter,
                        hiddenInputActions,
                        buttonRef2,
                        sX,
                        buttonRef,
                        av,
                        sr,
                        sC,
                        rr,
                        dj,
                        messages,
                        az,
                        content,
                        voiceAutoSend,
                        loading,
                        rt,
                        rw,
                        rL,
                        l1,
                        l9,
                        iy,
                        iw,
                        renderShortcut,
                        rA,
                        enableKB,
                        d0,
                        lp,
                        nZ,
                        modelParameters,
                        lx,
                        lg,
                        t_,
                        enableBackgroundMode,
                        setEnableBackgroundMode,
                        aV,
                        ng,
                        setOpenEditorClicked,
                        openEditorClicked,
                        fallbackModel,
                        allowToShowCostEstimation,
                        showEstimatedCost2
                      }), renderSendControls({
                        loading,
                        edittingIndex,
                        dF,
                        oi,
                        inert,
                        aD,
                        aF,
                        rL,
                        lF,
                        l6,
                        messages,
                        enterToSend,
                        setEnterToSend,
                        rt,
                        rw,
                        l3,
                        content,
                        a_,
                        on
                      })]}
                                      </div>]}
                                  </div>}
                              </div>, dF && (e => {
                  let t = "string" == typeof e ? e : Array.isArray(e) ? e.find(e => "text" === e.type)?.text : "";
                  if (!t) return false;
                  let s = t.match(/{{(.*?)}}/g);
                  return !!s && !!(s.length > 1);
                })(content) ? <div className={"text-xs p-2"}>
                                  {["💡", " ", <Translation.O id={"PeRQRx"} />]}
                                </div> : null]}
                          </div>, rq || footerMessage || (0, ChatUtilitiesApi.isChatFeatureEnabled)("showUsageLimitsMessage", chatFeatures) ? <div className={"flex items-center justify-center flex-wrap text-gray-500 gap-2 px-4 pb-2"}>
                              {[dF && rq ? <div className={"text-xs text-center"}>
                                    {["(", content?.length || 0, "/", r5, ")"]}
                                  </div> : null, footerMessage ? <div className={"text-xs text-center"}>
                                    {footerMessage}
                                  </div> : (0, ChatUtilitiesApi.isChatFeatureEnabled)("showUsageLimitsMessage", chatFeatures) && hasUsageLimits ? <span className={"text-xs text-center"}>
                                    {<Translation.O id={"SaOL3y"} components={{
                    0: <button data-element-id={"chat-input-usage-limits-details-button"} onClick={() => {
                      ne(true);
                    }} className={"underline font-bold"} />
                  }} />}
                                  </span> : null]}
                            </div> : null]}
                      </div>]}
                  </div>}
              </div>]}
          </div>, <ChatRightPanelView open={null !== activePanel} maxWidth={activePanel?.maxWidth}>
            {np ? <LazyCanvas value={content} maxLength={r5} onMessageContentUpdate={rt} onGetAIResponse={lI} onClose={rM} key={`draft-${chatID}-${edittingIndex}`} /> : activePanel?.type === "attachment" ? <LazyDocumentPreview attachment={activePanel.attachment} onClose={closePanel} key={activePanel.attachment.id} /> : selectedArtifact ? <Lazymodule215107 onClose={closePanel} toolInfoLookup={dS} selectedArtifact={selectedArtifact} artifactsGroupsMap={artifactsGroupsMap} selectArtifact={selectArtifact} onUnpinArtifacts={() => {
          setPinArtifacts(false), closePanel();
        }} onShareArtifact={ah ? void 0 : dJ} isExampleChat={dv()} /> : ny ? <Lazymodule242288 chatID={chatID} modelInfo={t_} messages={messages} estimatedCost={estimatedCost} promptCachingEnabled={modelParameters.promptCachingEnabled} chatTitle={chatTitle} attachmentRegistry={attachmentRegistry} onDeleteAttachment={chatController.deleteAttachment} selectedMultimodelIDs={selectedMultimodelIDs} isTemporaryChat={isTemporaryChat} onRegenerateTitleClicked={dV} currentFolder={e8} showCostEstimation={allowToShowCostEstimation} onMessageSelected={dG} onRequestCloudLogin={onRequestCloudLogin} onViewSnapshot={dX} onClose={closePanel} key={chatID} /> : null}
          </ChatRightPanelView>, (0, ChatUtilitiesApi.isChatFeatureEnabled)("modelSettings", chatFeatures) && <ModelSettingsDialog showSystemMessage={(0, ChatUtilitiesApi.isChatFeatureEnabled)("systemMessage", chatFeatures)} systemMessage={systemMessage2} setSystemMessage={setSystemMessage2} open={sM} setOpen={sI} modelInfo={t_} setModel={e => {
        rf(e), setSelectedMultimodelIDs([e]), setTimeout(() => {
          rL();
        }, 400);
      }} modelParameters={modelParameters} onUpdateModelParameters={setModelParameters} streaming={streaming3} setStreaming={setStreaming3} allowChangeModel={allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel} allowCustomModel={allowCustomModel} modelEnabledMap={orgModelSettings} systemModels={systemModels} isMultiModelMode={selectedMultimodelIDs.length > 1} />, <DialogApi.f data-element-id={"chat-pinned-messages-dialog"} open={ay} setOpen={ak} wide={true}>
            {[<h3 className={"text-lg font-semibold text-center"}>
                {<Translation.O id={"AURbCJ"} />}
              </h3>, <div className={"mt-6 mb-8 "}>
                {messages.map((e, t) => ({
            ...e,
            index: t
          })).filter(e => e.isPinned).map(e => <div data-element-id={"chat-pinned-message-item"} data-element-key={e.uuid} className={"my-4 relative hover:first:[&>div]:bg-[unset] bg-gray-50 hover:bg-gray-100 rounded-md cursor-pointer\n                    dark:bg-zinc-800 dark:hover:bg-zinc-600\n                  "} onClick={() => {
            ak(false), dN(e.index);
          }} key={e.index}>
                      {[<MessageContentApi.f showActions={false} message={e} onWebSearchSourcesClick={dH} lookupPluginByCallParam={dL} functionInfo={e.function_call || "function" === e.role ? allPlugins.find(t => t.id === e.function_call?.name || t.id === e.name) : null} fontSize={fontSize2} showTimestamp={false} renderAvatar={dM} contentWidth={contentWidth3} showKnowledgeBaseResults={showKnowledgeBaseResults} showOpenInCodePen={iM} />, <ConfirmationButton data-element-id={"chat-pinned-message-unpin-button"} onConfirmed={() => du(e.index)} className={"absolute -top-2 -end-2 z-10"}>
                          {<ReactIconsMediumPackApi.c className={"w-5 h-5 text-gray-400 hover:text-gray-600\n                      dark:text-zinc-100 dark:hover:text-zinc-400\n                    "} />}
                        </ConfirmationButton>]}
                    </div>)}
              </div>]}
          </DialogApi.f>, <WebSearchSourcesDialogView open={aN.open} setOpen={e => aC(t => ({
        ...t,
        open: e
      }))} sources={aN.sources} />, <DialogApi.f data-element-id={"chat-agent-info-dialog"} open={!!aX} setOpen={aQ} wide={true}>
            {aX ? (eC = tc(aX.id), e_ = eC?.isEnforceDefaultModel ? getModelInfo(eC?.defaultModel) : null, <CurrentCharacter character={eC} installedPlugins={allPlugins} responseModels={e_ ? [e_] : dq} allowChange={false} showDetails={true} modelTitle={e_?.title} showPlugins={(0, ChatUtilitiesApi.isChatFeatureEnabled)("usePlugins", chatFeatures)} memories={i9} canUseTemporaryChats={ni} />) : null}
          </DialogApi.f>, <DialogApi.f data-element-id={"chat-model-info-dialog"} open={!!model} setOpen={setModel} wide={!!fallbackCharacter}>
            {model ? (eO = getModelInfo(model), fallbackCharacter ? <CurrentCharacter character={fallbackCharacter} installedPlugins={allPlugins} responseModels={dq} allowChange={false} showDetails={true} modelTitle={getModelInfo(fallbackCharacter.defaultModel)?.title} showPlugins={(0, ChatUtilitiesApi.isChatFeatureEnabled)("usePlugins", chatFeatures)} memories={i7} canUseTemporaryChats={ni} /> : <div>
                    {eO && (0, ChatUtilitiesApi.isChatFeatureEnabled)("modelSettings", chatFeatures) ? <div>
                        {[<div className={"flex items-center justify-center gap-2"}>
                            {[<div>
                                {<ModelAndProviderIconsApi.f size={"medium"} model={model} defaultURL={rB} />}
                              </div>, <div>
                                {[<div className={"text-base font-semibold"}>
                                    {eO.title}
                                  </div>, <div className={"text-gray-500 text-xs"}>
                                    {eO.modelID}
                                  </div>]}
                              </div>]}
                          </div>, <div className={"mt-4"}>{eO?.details}</div>]}
                      </div> : <div>
                        {customBrandSection ? customBrandSection() : <div className={"text-center"}>
                            {<Translation.O id={"INI7x0"} />}
                          </div>}
                      </div>}
                  </div>) : null}
          </DialogApi.f>, (0, ChatUtilitiesApi.isChatFeatureEnabled)("showUsageLimitsMessage", chatFeatures) && <ChatLimitsDialog open={a8} setOpen={ne} modelID={fallbackModel} characterID={fallbackCharacter?.id} pluginUUIDs={lb?.map(e => e.uuid)} />, inputQueue?.length ? <div className={"fixed z-50 bottom-40 sm:end-20 max-w-full sm:max-w-[300px] px-10"}>
              {<InputQueueView inputQueue={inputQueue} />}
            </div> : null, <OutputSettingsDialogView open={si} setOpen={sr} outputFormat={outputFormat} setOutputFormat={setOutputFormat} outputTone={outputTone} setOutputTone={setOutputTone} outputStyle={outputStyle} setOutputStyle={setOutputStyle} outputLanguage={outputLanguage} setOutputLanguage={setOutputLanguage} outputCustomInstructions={outputCustomInstructions} setOutputCustomInstructions={setOutputCustomInstructions} customInstructionsMaxLength={r1 ? rq : void 0} actionButtonClassNames={ds} />, <DialogApi.f data-element-id={"chat-tool-call-detail-dialog"} open={ie} setOpen={is} wide2={true} position={"top"}>
            {ie ? <ToolCallDetails toolCall={ie?.toolCall} lookupPluginByCallParam={dL} getToolResultMessage={dc} /> : null}
          </DialogApi.f>, enableFloatingToolbar2 ? <SelectionPanel cssSelector={'[data-element-id="response-block"]'} onQuote={e => {
        rt(t => {
          let s = t ? t.trim() + "\n\n" : "";
          return `${s}> ${e.replace(/\n/g, "\n> ")}

`;
        }), rL();
      }} onAsk={({
        selectedText,
        position
      }) => {
        im(s => [...s, {
          id: (0, UuidUtilitiesApi.f)(),
          question: selectedText,
          historyMessages: messages,
          modelID: lM?.id,
          position
        }]);
      }} /> : null, iu.map(e => <SideChat question={e.question} position={e.position} historyMessages={e.historyMessages} modelID={e.modelID} showModelPicker={lL} onModelChange={e => {
        nJ(t => ({
          ...t,
          model: e
        }));
        let t = getModelInfo(e)?.title || e;
        ReactHotToast.c.success(Locale.f._({
          id: "v_N3fQ",
          values: {
            newModelTitle: t
          }
        }));
      }} onClose={() => {
        im(t => t.filter(t => t.id !== e.id));
      }} key={e.id} />), <DialogApi.f data-element-id={"chat-prompt-preview-dialog"} open={iE} setOpen={iR} title={iz?.title || Locale.f._({
        id: "mryL0B"
      })} wide2={true} customZ={"z-[80]"} showCloseButton={false}>
            {<div className={"mt-4 space-y-4"}>
                {[<div className={"whitespace-pre-wrap break-words text-sm"}>
                    {iz?.prompt || ""}
                  </div>, <div className={"flex items-center justify-end gap-2"}>
                    {[<button data-element-id={"chat-prompt-preview-use-button"} className={"text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 py-2.5 px-4 rounded-xl antialiased justify-center items-center gap-1.5 inline-flex text-center text-sm sm:text-base font-semibold leading-normal disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors"} onClick={() => {
              av(false), ol(iz), iR(false);
            }}>
                        {<Translation.O id={"v5uSXR"} />}
                      </button>, <button data-element-id={"chat-prompt-preview-close-button"} onClick={() => {
              iR(false);
            }} className={"focus-visible:outline-white bg-white text-slate-800 hover:bg-slate-200 active:bg-slate-300 py-2.5 px-4 rounded-xl antialiased justify-center items-center gap-1.5 inline-flex text-center text-sm sm:text-base font-semibold leading-normal disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors"}>
                        {<Translation.O id={"yz7wBu"} />}
                      </button>]}
                  </div>]}
              </div>}
          </DialogApi.f>, <ChatSnapshotViewerDialogView open={i2} setOpen={i5} chatID={chatID} snapshotID={snapshotID} onRestore={e => {
        onRestoreToNewChat(e);
      }} />, <DialogApi.f data-element-id={"chat-share-artifact-dialog"} open={!!e0} setOpen={e => {
        e || e1(null);
      }} wide={true}>
            {e0 ? <ShareArtifact source={e0.source} inputParams={e0.inputParams} title={chatTitle} onOpenManageSharedLinks={onOpenManageSharedLinks ? e => {
          e1(null), onOpenManageSharedLinks(e);
        } : void 0} showManageSharedLinks={!!onOpenManageSharedLinks} /> : null}
          </DialogApi.f>, <ResponseStatsDialog open={!!response} setOpen={e => {
        e || setResponse(null);
      }} response={response} modelInfo={response ? getModelInfo(response.model) : void 0} showCostEstimation={allowToShowCostEstimation} />, nb ? <AttachmentAndImageViewerSection2.U {...nb} onClose={() => nj(null)} /> : null]}
      </div>;
  return <AttachmentAndImageViewerSection4.U attachmentRegistry={attachmentRegistry} onViewAttachment={nw} onViewImage={nv}>
      {d2}
    </AttachmentAndImageViewerSection4.U>;
}
