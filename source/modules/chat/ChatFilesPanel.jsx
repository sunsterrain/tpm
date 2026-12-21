import { renderChatInfoPanel } from "./ChatFilesPanelViews/ChatInfoPanel.jsx";
import "react/jsx-runtime";
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"],
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"],
};
import * as React from "react";
import { toast } from "react-hot-toast";
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  k: HeadlessuiReactPackage["Menu"],
  b: HeadlessuiReactPackage["MenuButton"],
  d: HeadlessuiReactPackage["MenuItem"],
  e: HeadlessuiReactPackage["MenuItems"],
};
import "../attachments/AttachmentTypeIcon.jsx";
import "../attachments/AttachmentBlobUrlHook.jsx";
import "../ui/ConfirmationButton.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import "../Session.jsx";
import "../icons/CloudFilledIcon.jsx";
import "../icons/DatabaseIcon.jsx";
import "../icons/MoreVerticalIcon.jsx";
import "../icons/DownloadIcon.jsx";
import "../icons/CloudOffAndGridIcons.jsx";
import "../icons/ClockSearchAndUtilityIcons.jsx";
import "../icons/TrashIcon.jsx";
import "../ui/SearchInput.jsx";
import "../attachments/FileFormatAndMimeUtilities.jsx";
import { LocalState } from "../LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import "../account/HostedUserProvider.jsx";
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"],
};
import "../i18n/SnapshotErrorTranslations.jsx";
import { ToolboxSection3 as ToolboxSection3Import } from "../Toolbox.jsx";
import "./ChatTitleRegeneration.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import "../icons/AlertCircleIcon.jsx";
import "../icons/CloseIcon.jsx";
import "../ui/TabBar.jsx";
import "../ui/ConfigurableToggleSwitch.jsx";
import { BLOCK_SOURCE } from "../ChatStorage.jsx";
import { getBlobObjectURL } from "../ChatStorage.jsx";
import "./AttachmentReferenceResolver.jsx";
import {
  collectLocalBlobAttachments,
  collectSyncedBlobs,
} from "../ChatStorage.jsx";
import { getAppStorage } from "../Storage.jsx";
import { ContextUsageCalculator } from "./ContextUsageCalculator.jsx";
import "../providers/ModelAndProviderIcons.jsx";
import "./ExamplesFolderLocalization.jsx";
let ChatFilesPanelApi;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var HeadlessuiReact = HeadlessuiReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
function ChatBubbleIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...l
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...l}
    >
      <g fill="currentColor">
        <path
          d="M9,1.75C4.996,1.75,1.75,4.996,1.75,9c0,1.319,.358,2.552,.973,3.617,.43,.806-.053,2.712-.973,3.633,1.25,.068,2.897-.497,3.633-.973,.489,.282,1.264,.656,2.279,.848,.433,.082,.881,.125,1.338,.125,4.004,0,7.25-3.246,7.25-7.25S13.004,1.75,9,1.75Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let useSyncSettingsEnabledMap = LocalState("useSyncSettingsEnabledMap");
let FILE_FILTER = {
  ALL: "all",
  MEDIA: "media",
  DOCUMENTS: "documents",
};
let VIEW_GRID = "grid";
let VIEW_LIST = "list";
let isMediaMimeType = (e) => e?.startsWith("image/") || e?.startsWith("video/");
let toTimestamp = (e) => {
  let t = e ? new Date(e).getTime() : 0 / 0;
  return Number.isNaN(t) ? 0 : t;
};
import "./ChatFilesPanelParts/ChatFileActions.jsx";
var JsCookie = JsCookieImport;
var ToolboxSection3 = ToolboxSection3Import;
let U = {
  id: "fWsBTs",
};
import "./ChatFilesPanelParts/ChatSnapshotsListView.jsx";
let $ = LocalState("useShowEstimatedCost");
let useShowContextLengthIndicator = LocalState("useShowContextLengthIndicator");
let useShowNextMessageContentTokens = LocalState(
  "useShowNextMessageContentTokens",
);
let ea = {
  id: "fWsBTs",
};
let es = (e) => (null == e ? "0" : e.toLocaleString("en-US"));
function ChatFilesPanel({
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
  onClose,
}) {
  let { i18n } = (0, LinguiReact.z)(),
    { getModelInfo } = InstalledModelsHook(),
    [enabled, setEnabled] = $(false),
    [showContextLengthIndicator, setShowContextLengthIndicator] =
      useShowContextLengthIndicator(true),
    [showNextMessageContentTokens, setShowNextMessageContentTokens] =
      useShowNextMessageContentTokens(false),
    {
      lastAssistantMessage,
      currentContextLength,
      currentContextLengthPercent,
      contextLengthImage,
    } = ContextUsageCalculator({
      messages,
      modelInfo,
      selectedMultimodelIDs,
    }),
    B = estimatedCost?.totalTokens || 0,
    U = messages.find((e) => "user" === e.role)?.createdAt,
    el = [
      {
        label: LinguiCore.f._({
          id: "URmyfc",
        }),
        id: "about-this-chat",
      },
      {
        label: LinguiCore.f._({
          id: "sER-bs",
        }),
        id: "files",
      },
      {
        label: LinguiCore.f._({
          id: "Tz0i8g",
        }),
        id: "settings",
      },
      {
        label: LinguiCore.f._({
          id: "0caMy7",
        }),
        id: "history",
      },
    ],
    [selectedTab, setSelectedTab] = React.useState(el[0]),
    [downloading, setDownloading] = React.useState(false),
    [ec, eo] = React.useState(0);
  React.useEffect(() => {
    chatID &&
      getAppStorage()
        .get("CHAT_" + chatID)
        .then((e) => {
          e && eo(JSON.stringify(e).length);
        });
  }, [chatID]);
  let ex = React.useMemo(
      () =>
        messages
          .map((e) =>
            "tm_multi_responses" === e.type
              ? e.responses.map((e) => e.messages).flat()
              : e,
          )
          .flat(),
      [messages],
    ),
    em = React.useMemo(
      () =>
        ex
          .map((e) => e.model)
          .filter(Boolean)
          .filter((e, t, a) => a.indexOf(e) === t)
          .map((e) => getModelInfo(e))
          .filter(Boolean),
      [ex, getModelInfo],
    ),
    { attachments, internalDataSize } = React.useMemo(() => {
      let e = new Map(),
        t = [],
        a = {
          messages,
        };
      Object.entries(attachmentRegistry || {}).forEach(([a, s]) => {
        if (s.source?.kind === BLOCK_SOURCE.INTERNAL) return void t.push(s);
        let l = s.sync?.blobID || s.metadata?.localBlobID;
        l &&
          !e.has(l) &&
          e.set(l, {
            attachmentID: a,
            createdAt: s.createdAt,
            ...(s.sync?.blobID && {
              blobID: s.sync.blobID,
            }),
            ...(s.metadata?.localBlobID && {
              localBlobID: s.metadata.localBlobID,
            }),
            metadata: s.metadata,
            syncURL: s.sync?.url,
          });
      });
      collectLocalBlobAttachments(a).forEach((t) => {
        let { localBlobID, metadata, messageUUID } = t;
        messageUUID &&
          localBlobID &&
          !e.has(localBlobID) &&
          e.set(localBlobID, {
            localBlobID,
            metadata,
            messageUUID,
          });
      });
      collectSyncedBlobs(a).forEach((t) => {
        let { blobID, metadata, messageUUID, url } = t;
        blobID &&
          messageUUID &&
          !e.has(blobID) &&
          e.set(blobID, {
            blobID,
            ...(metadata?.localBlobID && {
              localBlobID: metadata.localBlobID,
            }),
            metadata,
            syncURL: url,
            messageUUID,
          });
      });
      let s = (e) =>
          !!(
            e.metadata?.name?.match(/^thought-signature-.*\.txt$/) ||
            e.metadata?.name?.match(/^reasoning_details_.*\.txt$/) ||
            e.internalBlob
          ),
        l = Array.from(e.values());
      t.push(...l.filter(s));
      return {
        attachments: l.filter((e) => !s(e)),
        internalDataSize: t.length
          ? t.reduce((e, t) => e + (t.metadata?.size || 0), 0)
          : null,
      };
    }, [messages, attachmentRegistry]),
    eu = async (e) => {
      try {
        let t;
        setDownloading(true);
        let a = e.metadata?.name || "attachment";
        if (e?.syncURL) {
          let a;
          try {
            a = await fetch(e.syncURL);
          } catch (error) {
            toast.error(
              i18n._(
                LinguiCore.f._({
                  id: "fCIzix",
                }),
              ),
            );
            return;
          }
          let l = await a.blob();
          t = URL.createObjectURL(l);
        } else e?.localBlobID && (t = await getBlobObjectURL(e.localBlobID));
        if (!t)
          return void toast.error(
            i18n._(
              LinguiCore.f._({
                id: "IQJp7q",
              }),
            ),
          );
        let l = document.createElement("a");
        l.setAttribute("href", t);
        l.setAttribute("download", a);
        document.body.appendChild(l);
        l.click();
        l.remove();
        t.startsWith("blob:") && setTimeout(() => URL.revokeObjectURL(t), 100);
      } catch (error) {
        console.error("Failed to download attachment", error);
        toast.error(i18n._(ea));
      } finally {
        setDownloading(false);
      }
    };
  return renderChatInfoPanel({
    el,
    selectedTab,
    setSelectedTab,
    onClose,
    chatID,
    onRequestCloudLogin,
    onViewSnapshot,
    attachments,
    internalDataSize,
    downloading,
    eu,
    onDeleteAttachment,
    messages,
    onMessageSelected,
    i18n,
    chatTitle,
    onRegenerateTitleClicked,
    currentFolder,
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
    isTemporaryChat,
    ec,
    showCostEstimation,
    em,
    setShowContextLengthIndicator,
    showNextMessageContentTokens,
    setShowNextMessageContentTokens,
    enabled,
    setEnabled,
  });
}
ChatFilesPanelApi = {
  default: ChatFilesPanel,
};
export { ChatFilesPanelApi };
export {
  LinguiCore,
  FILE_FILTER,
  useSyncSettingsEnabledMap,
  ChatUtilitiesApi,
  VIEW_LIST,
  isMediaMimeType,
  toTimestamp,
  LoadingSpinnerApi,
  HeadlessuiReact,
  ChatBubbleIcon,
  LinguiReact,
  VIEW_GRID,
  JsCookie,
  ToolboxSection3,
  U,
};
