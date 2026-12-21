import { renderChatInfoPanel } from "./ChatFilesPanelViews/ChatInfoPanel.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  k: HeadlessuiReactPackage["Menu"],
  b: HeadlessuiReactPackage["MenuButton"],
  d: HeadlessuiReactPackage["MenuItem"],
  e: HeadlessuiReactPackage["MenuItems"]
};
import { AttachmentTypeIconApi as AttachmentTypeIconApiImport } from "../attachments/AttachmentTypeIcon.jsx";
import { AttachmentBlobUrlHookApi as AttachmentBlobUrlHookApiImport } from "../attachments/AttachmentBlobUrlHook.jsx";
import { ConfirmationButtonApi as ConfirmationButtonApiImport } from "../ui/ConfirmationButton.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { SessionApi as SessionApiImport } from "../Session.jsx";
import { CloudFilledIconApi as CloudFilledIconApiImport } from "../icons/CloudFilledIcon.jsx";
import { CloudOffAndGridIconsApi as CloudOffAndGridIconsApiImport } from "../icons/CloudOffAndGridIcons.jsx";
import { DatabaseIconApi as DatabaseIconApiImport } from "../icons/DatabaseIcon.jsx";
import { MoreVerticalIconApi as MoreVerticalIconApiImport } from "../icons/MoreVerticalIcon.jsx";
import { DownloadIconApi as DownloadIconApiImport } from "../icons/DownloadIcon.jsx";
import { CloudOffAndGridIconsSection1 as CloudOffAndGridIconsSection1Import } from "../icons/CloudOffAndGridIcons.jsx";
import { ClockSearchAndUtilityIconsSection1 as ClockSearchAndUtilityIconsSection1Import } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { TrashIconApi as TrashIconApiImport } from "../icons/TrashIcon.jsx";
import { ChatStorageSection11 as ChatStorageSection11Import } from "../ChatStorage.jsx";
import { SearchInputApi as SearchInputApiImport } from "../ui/SearchInput.jsx";
import { FileFormatAndMimeUtilitiesApi as FileFormatAndMimeUtilitiesApiImport } from "../attachments/FileFormatAndMimeUtilities.jsx";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { HostedUserProviderApi as HostedUserProviderApiImport } from "../account/HostedUserProvider.jsx";
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import { SnapshotErrorTranslationsApi as SnapshotErrorTranslationsApiImport } from "../i18n/SnapshotErrorTranslations.jsx";
import { ToolboxSection3 as ToolboxSection3Import } from "../Toolbox.jsx";
import { ChatTitleRegenerationApi as ChatTitleRegenerationApiImport } from "./ChatTitleRegeneration.jsx";
import { InstalledModelsHookApi as InstalledModelsHookApiImport } from "../providers/InstalledModelsHook.jsx";
import { AlertCircleIconApi as AlertCircleIconApiImport } from "../icons/AlertCircleIcon.jsx";
import { CloseIconApi as CloseIconApiImport } from "../icons/CloseIcon.jsx";
import { TabBarApi as TabBarApiImport } from "../ui/TabBar.jsx";
import { ConfigurableToggleSwitchApi as ConfigurableToggleSwitchApiImport } from "../ui/ConfigurableToggleSwitch.jsx";
import { ChatStorageSection7 as ChatStorageSection7Import } from "../ChatStorage.jsx";
import { ChatStorageSection8 as ChatStorageSection8Import } from "../ChatStorage.jsx";
import { AttachmentReferenceResolverApi as AttachmentReferenceResolverApiImport } from "./AttachmentReferenceResolver.jsx";
import { ChatStorageSection6 as ChatStorageSection6Import } from "../ChatStorage.jsx";
import { StorageApi as StorageApiImport } from "../Storage.jsx";
import { ContextUsageCalculatorApi as ContextUsageCalculatorApiImport } from "./ContextUsageCalculator.jsx";
import { ModelAndProviderIconsApi as ModelAndProviderIconsApiImport } from "../providers/ModelAndProviderIcons.jsx";
import { ExamplesFolderLocalizationApi as ExamplesFolderLocalizationApiImport } from "./ExamplesFolderLocalization.jsx";
let ChatFilesPanelApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var React = ReactImport;
var ReactHotToast = ReactHotToastImport;
var HeadlessuiReact = HeadlessuiReactImport;
var AttachmentTypeIconApi = AttachmentTypeIconApiImport;
var AttachmentBlobUrlHookApi = AttachmentBlobUrlHookApiImport;
var ConfirmationButtonApi = ConfirmationButtonApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var SessionApi = SessionApiImport;
var CloudFilledIconApi = CloudFilledIconApiImport;
var CloudOffAndGridIconsApi = CloudOffAndGridIconsApiImport;
var DatabaseIconApi = DatabaseIconApiImport;
var MoreVerticalIconApi = MoreVerticalIconApiImport;
var DownloadIconApi = DownloadIconApiImport;
var CloudOffAndGridIconsSection1 = CloudOffAndGridIconsSection1Import;
var ClockSearchAndUtilityIconsSection1 = ClockSearchAndUtilityIconsSection1Import;
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...l
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...l}>
      {<g fill={"currentColor"}>
          {<path d={"M9,1.75C4.996,1.75,1.75,4.996,1.75,9c0,1.319,.358,2.552,.973,3.617,.43,.806-.053,2.712-.973,3.633,1.25,.068,2.897-.497,3.633-.973,.489,.282,1.264,.656,2.279,.848,.433,.082,.881,.125,1.338,.125,4.004,0,7.25-3.246,7.25-7.25S13.004,1.75,9,1.75Z"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />}
        </g>}
    </svg>;
}
var TrashIconApi = TrashIconApiImport;
var ChatStorageSection11 = ChatStorageSection11Import;
var SearchInputApi = SearchInputApiImport;
var FileFormatAndMimeUtilitiesApi = FileFormatAndMimeUtilitiesApiImport;
var LocalStateApi = LocalStateApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let useSyncSettingsEnabledMap = (0, LocalStateApi.f)("useSyncSettingsEnabledMap");
let D = {
  ALL: "all",
  MEDIA: "media",
  DOCUMENTS: "documents"
};
let L = "grid";
let C = "list";
let I = e => e?.startsWith("image/") || e?.startsWith("video/");
let S = e => {
  let t = e ? new Date(e).getTime() : 0 / 0;
  return Number.isNaN(t) ? 0 : t;
};
import { ChatFileActions } from "./ChatFilesPanelParts/ChatFileActions.jsx";
var HostedUserProviderApi = HostedUserProviderApiImport;
var JsCookie = JsCookieImport;
var SnapshotErrorTranslationsApi = SnapshotErrorTranslationsApiImport;
var ToolboxSection3 = ToolboxSection3Import;
let U = {
  id: "fWsBTs"
};
import { ChatSnapshotsListView } from "./ChatFilesPanelParts/ChatSnapshotsListView.jsx";
var ChatTitleRegenerationApi = ChatTitleRegenerationApiImport;
var InstalledModelsHookApi = InstalledModelsHookApiImport;
var AlertCircleIconApi = AlertCircleIconApiImport;
var CloseIconApi = CloseIconApiImport;
var TabBarApi = TabBarApiImport;
var ConfigurableToggleSwitchApi = ConfigurableToggleSwitchApiImport;
var ChatStorageSection7 = ChatStorageSection7Import;
var ChatStorageSection8 = ChatStorageSection8Import;
var AttachmentReferenceResolverApi = AttachmentReferenceResolverApiImport;
var ChatStorageSection6 = ChatStorageSection6Import;
var StorageApi = StorageApiImport;
var ContextUsageCalculatorApi = ContextUsageCalculatorApiImport;
var ModelAndProviderIconsApi = ModelAndProviderIconsApiImport;
var ExamplesFolderLocalizationApi = ExamplesFolderLocalizationApiImport;
let $ = (0, LocalStateApi.f)("useShowEstimatedCost");
let useShowContextLengthIndicator = (0, LocalStateApi.f)("useShowContextLengthIndicator");
let useShowNextMessageContentTokens = (0, LocalStateApi.f)("useShowNextMessageContentTokens");
let ea = {
  id: "fWsBTs"
};
let es = e => null == e ? "0" : e.toLocaleString("en-US");
ChatFilesPanelApi = {
  default: function ({
    chatID,
    modelInfo,
    messages,
    estimatedCost,
    promptCachingEnabled,
    chatTitle,
    attachmentRegistry,
    onDeleteAttachment,
    selectedMultimodelIDs,
    isTemporaryChat,
    onRegenerateTitleClicked,
    currentFolder,
    showCostEstimation,
    onMessageSelected,
    onRequestCloudLogin,
    onViewSnapshot,
    onClose
  }) {
    let {
        i18n
      } = (0, LinguiReact.z)(),
      {
        getModelInfo
      } = (0, InstalledModelsHookApi.f)(),
      [enabled, setEnabled] = $(false),
      [showContextLengthIndicator, setShowContextLengthIndicator] = useShowContextLengthIndicator(true),
      [showNextMessageContentTokens, setShowNextMessageContentTokens] = useShowNextMessageContentTokens(false),
      {
        lastAssistantMessage,
        currentContextLength,
        currentContextLengthPercent,
        contextLengthImage
      } = (0, ContextUsageCalculatorApi.f)({
        messages,
        modelInfo,
        selectedMultimodelIDs
      }),
      B = estimatedCost?.totalTokens || 0,
      U = messages.find(e => "user" === e.role)?.createdAt,
      el = [{
        label: LinguiCore.f._({
          id: "URmyfc"
        }),
        id: "about-this-chat"
      }, {
        label: LinguiCore.f._({
          id: "sER-bs"
        }),
        id: "files"
      }, {
        label: LinguiCore.f._({
          id: "Tz0i8g"
        }),
        id: "settings"
      }, {
        label: LinguiCore.f._({
          id: "0caMy7"
        }),
        id: "history"
      }],
      [selectedTab, setSelectedTab] = (0, React.useState)(el[0]),
      [downloading, setDownloading] = (0, React.useState)(false),
      [ec, eo] = (0, React.useState)(0);
    (0, React.useEffect)(() => {
      chatID && (0, StorageApi.T)().get("CHAT_" + chatID).then(e => {
        e && eo(JSON.stringify(e).length);
      });
    }, [chatID]);
    let ex = (0, React.useMemo)(() => messages.map(e => "tm_multi_responses" === e.type ? e.responses.map(e => e.messages).flat() : e).flat(), [messages]),
      em = (0, React.useMemo)(() => ex.map(e => e.model).filter(Boolean).filter((e, t, a) => a.indexOf(e) === t).map(e => getModelInfo(e)).filter(Boolean), [ex, getModelInfo]),
      {
        attachments,
        internalDataSize
      } = (0, React.useMemo)(() => {
        let e = new Map(),
          t = [],
          a = {
            messages
          };
        Object.entries(attachmentRegistry || {}).forEach(([a, s]) => {
          if (s.source?.kind === ChatStorageSection7.z.INTERNAL) return void t.push(s);
          let l = s.sync?.blobID || s.metadata?.localBlobID;
          l && !e.has(l) && e.set(l, {
            attachmentID: a,
            createdAt: s.createdAt,
            ...(s.sync?.blobID && {
              blobID: s.sync.blobID
            }),
            ...(s.metadata?.localBlobID && {
              localBlobID: s.metadata.localBlobID
            }),
            metadata: s.metadata,
            syncURL: s.sync?.url
          });
        }), (0, ChatStorageSection6.O)(a).forEach(t => {
          let {
            localBlobID,
            metadata,
            messageUUID
          } = t;
          messageUUID && localBlobID && !e.has(localBlobID) && e.set(localBlobID, {
            localBlobID,
            metadata,
            messageUUID
          });
        }), (0, ChatStorageSection6.U)(a).forEach(t => {
          let {
            blobID,
            metadata,
            messageUUID,
            url
          } = t;
          blobID && messageUUID && !e.has(blobID) && e.set(blobID, {
            blobID,
            ...(metadata?.localBlobID && {
              localBlobID: metadata.localBlobID
            }),
            metadata,
            syncURL: url,
            messageUUID
          });
        });
        let s = e => !!(e.metadata?.name?.match(/^thought-signature-.*\.txt$/) || e.metadata?.name?.match(/^reasoning_details_.*\.txt$/) || e.internalBlob),
          l = Array.from(e.values());
        return t.push(...l.filter(s)), {
          attachments: l.filter(e => !s(e)),
          internalDataSize: t.length ? t.reduce((e, t) => e + (t.metadata?.size || 0), 0) : null
        };
      }, [messages, attachmentRegistry]),
      eu = async e => {
        try {
          let t;
          setDownloading(true);
          let a = e.metadata?.name || "attachment";
          if (e?.syncURL) {
            let a;
            try {
              a = await fetch(e.syncURL);
            } catch (error) {
              ReactHotToast.c.error(i18n._(LinguiCore.f._({
                id: "fCIzix"
              })));
              return;
            }
            let l = await a.blob();
            t = URL.createObjectURL(l);
          } else e?.localBlobID && (t = await (0, ChatStorageSection8.E)(e.localBlobID));
          if (!t) return void ReactHotToast.c.error(i18n._(LinguiCore.f._({
            id: "IQJp7q"
          })));
          let l = document.createElement("a");
          l.setAttribute("href", t), l.setAttribute("download", a), document.body.appendChild(l), l.click(), l.remove(), t.startsWith("blob:") && setTimeout(() => URL.revokeObjectURL(t), 100);
        } catch (error) {
          console.error("Failed to download attachment", error), ReactHotToast.c.error(i18n._(ea));
        } finally {
          setDownloading(false);
        }
      };
    return renderChatInfoPanel({
      LinguiCore,
      TabBarApi,
      el,
      selectedTab,
      setSelectedTab,
      onClose,
      CloseIconApi,
      chatID,
      onRequestCloudLogin,
      onViewSnapshot,
      attachments,
      internalDataSize,
      downloading,
      eu,
      onDeleteAttachment,
      ChatStorageSection6,
      messages,
      AttachmentReferenceResolverApi,
      onMessageSelected,
      ReactHotToast,
      i18n,
      ChatTitleRegenerationApi,
      chatTitle,
      onRegenerateTitleClicked,
      currentFolder,
      LinguiReact,
      ExamplesFolderLocalizationApi,
      U,
      lastAssistantMessage,
      selectedMultimodelIDs,
      showContextLengthIndicator,
      contextLengthImage,
      currentContextLength,
      currentContextLengthPercent,
      ex,
      es,
      B,
      estimatedCost,
      modelInfo,
      promptCachingEnabled,
      AlertCircleIconApi,
      isTemporaryChat,
      ec,
      ChatUtilitiesApi,
      showCostEstimation,
      em,
      ModelAndProviderIconsApi,
      ConfigurableToggleSwitchApi,
      setShowContextLengthIndicator,
      showNextMessageContentTokens,
      setShowNextMessageContentTokens,
      enabled,
      setEnabled
    });
  }
};
export { ChatFilesPanelApi };
export { LinguiCore, D, SessionApi, useSyncSettingsEnabledMap, ChatUtilitiesApi, C, I, S, CloudFilledIconApi, LoadingSpinnerApi, CloudOffAndGridIconsApi, HeadlessuiReact, MoreVerticalIconApi, WidthHeightView, LinguiReact, DownloadIconApi, ConfirmationButtonApi, TrashIconApi, DatabaseIconApi, FileFormatAndMimeUtilitiesApi, AttachmentBlobUrlHookApi, AttachmentTypeIconApi, ClockSearchAndUtilityIconsSection1, L, CloudOffAndGridIconsSection1, ChatStorageSection11, SearchInputApi, HostedUserProviderApi, JsCookie, ToolboxSection3, SnapshotErrorTranslationsApi, U };
