import { ChatInfoPanel } from "./ChatFilesPanelViews/ChatInfoPanel.jsx";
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
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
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
let isMediaMimeType = (text) =>
  text?.startsWith("image/") || text?.startsWith("video/");
let toTimestamp = (value) => {
  let amount = value ? new Date(value).getTime() : 0 / 0;
  return Number.isNaN(amount) ? 0 : amount;
};
import "./ChatFilesPanelParts/ChatFileActions.jsx";
var JsCookie = JsCookieImport;
var ToolboxSection3 = ToolboxSection3Import;
let messageFWsBTs = {
  id: "fWsBTs",
};
import "./ChatFilesPanelParts/ChatSnapshotsListView.jsx";
let callback = LocalState("useShowEstimatedCost");
let useShowContextLengthIndicator = LocalState("useShowContextLengthIndicator");
let useShowNextMessageContentTokens = LocalState(
  "useShowNextMessageContentTokens",
);
let messageFWsBTs2 = {
  id: "fWsBTs",
};
let helper = (value) => (null == value ? "0" : value.toLocaleString("en-US"));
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
    [enabled, setEnabled] = callback(false),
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
    totalTokens = estimatedCost?.totalTokens || 0,
    createdAt = messages.find((message) => "user" === message.role)?.createdAt,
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
    [count, setCount] = React.useState(0);
  React.useEffect(() => {
    chatID &&
      getAppStorage()
        .get("CHAT_" + chatID)
        .then((result) => {
          result && setCount(JSON.stringify(result).length);
        });
  }, [chatID]);
  let items = React.useMemo(
      () =>
        messages
          .map((message) =>
            "tm_multi_responses" === message.type
              ? message.responses.map((response) => response.messages).flat()
              : message,
          )
          .flat(),
      [messages],
    ),
    value = React.useMemo(
      () =>
        items
          .map((item) => item.model)
          .filter(Boolean)
          .filter((item, index, list) => list.indexOf(item) === index)
          .map((item) => getModelInfo(item))
          .filter(Boolean),
      [items, getModelInfo],
    ),
    { attachments, internalDataSize } = React.useMemo(() => {
      let map = new Map(),
        items2 = [],
        options = {
          messages,
        };
      Object.entries(attachmentRegistry || {}).forEach(([value2, value3]) => {
        if (value3.source?.kind === BLOCK_SOURCE.INTERNAL)
          return void items2.push(value3);
        let blobID = value3.sync?.blobID || value3.metadata?.localBlobID;
        blobID &&
          !map.has(blobID) &&
          map.set(blobID, {
            attachmentID: value2,
            createdAt: value3.createdAt,
            ...(value3.sync?.blobID && {
              blobID: value3.sync.blobID,
            }),
            ...(value3.metadata?.localBlobID && {
              localBlobID: value3.metadata.localBlobID,
            }),
            metadata: value3.metadata,
            syncURL: value3.sync?.url,
          });
      });
      collectLocalBlobAttachments(options).forEach((item) => {
        let { localBlobID, metadata, messageUUID } = item;
        messageUUID &&
          localBlobID &&
          !map.has(localBlobID) &&
          map.set(localBlobID, {
            localBlobID,
            metadata,
            messageUUID,
          });
      });
      collectSyncedBlobs(options).forEach((item) => {
        let { blobID, metadata, messageUUID, url } = item;
        blobID &&
          messageUUID &&
          !map.has(blobID) &&
          map.set(blobID, {
            blobID,
            ...(metadata?.localBlobID && {
              localBlobID: metadata.localBlobID,
            }),
            metadata,
            syncURL: url,
            messageUUID,
          });
      });
      let callback2 = (value2) =>
          !!(
            value2.metadata?.name?.match(/^thought-signature-.*\.txt$/) ||
            value2.metadata?.name?.match(/^reasoning_details_.*\.txt$/) ||
            value2.internalBlob
          ),
        array = Array.from(map.values());
      items2.push(...array.filter(callback2));
      return {
        attachments: array.filter((item) => !callback2(item)),
        internalDataSize: items2.length
          ? items2.reduce(
              (accumulator, item) => accumulator + (item.metadata?.size || 0),
              0,
            )
          : null,
      };
    }, [messages, attachmentRegistry]),
    helper2 = async (value2) => {
      try {
        let text;
        setDownloading(true);
        let name = value2.metadata?.name || "attachment";
        if (value2?.syncURL) {
          let fetchResult;
          try {
            fetchResult = await fetch(value2.syncURL);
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
          let blob = await fetchResult.blob();
          text = URL.createObjectURL(blob);
        } else
          value2?.localBlobID &&
            (text = await getBlobObjectURL(value2.localBlobID));
        if (!text)
          return void toast.error(
            i18n._(
              LinguiCore.f._({
                id: "IQJp7q",
              }),
            ),
          );
        let element = document.createElement("a");
        element.setAttribute("href", text);
        element.setAttribute("download", name);
        document.body.appendChild(element);
        element.click();
        element.remove();
        text.startsWith("blob:") &&
          setTimeout(() => URL.revokeObjectURL(text), 100);
      } catch (error) {
        console.error("Failed to download attachment", error);
        toast.error(i18n._(messageFWsBTs2));
      } finally {
        setDownloading(false);
      }
    };
  return (
    <ChatInfoPanel
      el={el}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      onClose={onClose}
      chatID={chatID}
      onRequestCloudLogin={onRequestCloudLogin}
      onViewSnapshot={onViewSnapshot}
      attachments={attachments}
      internalDataSize={internalDataSize}
      downloading={downloading}
      eu={helper2}
      onDeleteAttachment={onDeleteAttachment}
      messages={messages}
      onMessageSelected={onMessageSelected}
      i18n={i18n}
      chatTitle={chatTitle}
      onRegenerateTitleClicked={onRegenerateTitleClicked}
      currentFolder={currentFolder}
      U={createdAt}
      lastAssistantMessage={lastAssistantMessage}
      selectedMultimodelIDs={selectedMultimodelIDs}
      showContextLengthIndicator={showContextLengthIndicator}
      contextLengthImage={contextLengthImage}
      currentContextLength={currentContextLength}
      currentContextLengthPercent={currentContextLengthPercent}
      ex={items}
      es={helper}
      B={totalTokens}
      estimatedCost={estimatedCost}
      modelInfo={modelInfo}
      promptCachingEnabled={promptCachingEnabled}
      isTemporaryChat={isTemporaryChat}
      ec={count}
      showCostEstimation={showCostEstimation}
      em={value}
      setShowContextLengthIndicator={setShowContextLengthIndicator}
      showNextMessageContentTokens={showNextMessageContentTokens}
      setShowNextMessageContentTokens={setShowNextMessageContentTokens}
      enabled={enabled}
      setEnabled={setEnabled}
    />
  );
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
  messageFWsBTs,
};
