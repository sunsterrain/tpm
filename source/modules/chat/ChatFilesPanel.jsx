import { ChatInfoPanel } from "./ChatFilesPanelViews/ChatInfoPanel.jsx";
import { useLingui } from "@lingui/react";
import { i18n as sharedI18n } from "@lingui/core";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import "@headlessui/react";
import "../attachments/AttachmentTypeIcon.jsx";
import "../attachments/AttachmentBlobUrlHook.jsx";
import "../ui/ConfirmationButton.jsx";
import "../icons/LoadingSpinner.jsx";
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
import { createPersistedState } from "../LocalState.jsx";
import "../ChatUtilities.jsx";
import "../account/HostedUserProvider.jsx";
import "../i18n/SnapshotErrorTranslations.jsx";
import "../Toolbox.jsx";
import "./ChatTitleRegeneration.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import "../icons/AlertCircleIcon.jsx";
import "../icons/CloseIcon.jsx";
import "../ui/TabBar.jsx";
import "../ui/ConfigurableToggleSwitch.jsx";
import {
  BLOCK_SOURCE,
  getBlobObjectURL,
  collectLocalBlobAttachments,
  collectSyncedBlobs,
} from "../ChatStorage.jsx";
import "./AttachmentReferenceResolver.jsx";
import { getAppStorage } from "../Storage.jsx";
import { ContextUsageCalculator } from "./ContextUsageCalculator.jsx";
import "../providers/ModelAndProviderIcons.jsx";
import "./ExamplesFolderLocalization.jsx";
function ChatBubbleIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <StrokePath d="M9,1.75C4.996,1.75,1.75,4.996,1.75,9c0,1.319,.358,2.552,.973,3.617,.43,.806-.053,2.712-.973,3.633,1.25,.068,2.897-.497,3.633-.973,.489,.282,1.264,.656,2.279,.848,.433,.082,.881,.125,1.338,.125,4.004,0,7.25-3.246,7.25-7.25S13.004,1.75,9,1.75Z" />
      </g>
    </SvgIcon>
  );
}
const useSyncSettingsEnabledMap = createPersistedState(
  "useSyncSettingsEnabledMap",
);
const FILE_FILTER = {
  ALL: "all",
  MEDIA: "media",
  DOCUMENTS: "documents",
};
const VIEW_GRID = "grid";
const VIEW_LIST = "list";
const isMediaMimeType = (text) =>
  text?.startsWith("image/") || text?.startsWith("video/");
const toTimestamp = (createdAt) => {
  const amount = createdAt ? new Date(createdAt).getTime() : 0 / 0;
  return Number.isNaN(amount) ? 0 : amount;
};
import "./ChatFilesPanelParts/ChatFileActions.jsx";
const messageFWsBTs = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
import "./ChatFilesPanelParts/ChatSnapshotsList.jsx";
import { StrokePath } from "../components/ui/StrokePath.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
const persistedState = createPersistedState("useShowEstimatedCost");
const useShowContextLengthIndicator = createPersistedState(
  "useShowContextLengthIndicator",
);
const useShowNextMessageContentTokens = createPersistedState(
  "useShowNextMessageContentTokens",
);
const messageFWsBTs2 = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
const getLocaleString = (count) =>
  count == null ? "0" : count.toLocaleString("en-US");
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
  const { i18n } = useLingui();
  const { getModelInfo } = useInstalledModels();
  const [enabled, setEnabled] = persistedState(false);
  const [showContextLengthIndicator, setShowContextLengthIndicator] =
    useShowContextLengthIndicator(true);
  const [showNextMessageContentTokens, setShowNextMessageContentTokens] =
    useShowNextMessageContentTokens(false);
  const {
    lastAssistantMessage,
    currentContextLength,
    currentContextLengthPercent,
    contextLengthImage,
  } = ContextUsageCalculator({
    messages,
    modelInfo,
    selectedMultimodelIDs,
  });
  const totalTokens = estimatedCost?.totalTokens || 0;
  const createdAt = messages.find(
    (message) => message.role === "user",
  )?.createdAt;
  const el = [
    {
      label: sharedI18n._({
        id: "URmyfc" /* Details */,
      }),
      id: "about-this-chat",
    },
    {
      label: sharedI18n._({
        id: "sER-bs" /* Files */,
      }),
      id: "files",
    },
    {
      label: sharedI18n._({
        id: "Tz0i8g" /* Settings */,
      }),
      id: "settings",
    },
    {
      label: sharedI18n._({
        id: "0caMy7" /* History */,
      }),
      id: "history",
    },
  ];
  const [selectedTab, setSelectedTab] = useState(el[0]);
  const [downloading, setDownloading] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (chatID) {
      getAppStorage()
        .get("CHAT_" + chatID)
        .then((result) => {
          if (result) {
            setCount(JSON.stringify(result).length);
          }
        });
    }
  }, [chatID]);
  const allMessages = useMemo(
    () =>
      messages
        .map((message) =>
          message.type === "tm_multi_responses"
            ? message.responses.map((response) => response.messages).flat()
            : message,
        )
        .flat(),
    [messages],
  );
  const usedModels = useMemo(
    () =>
      allMessages
        .map((item) => item.model)
        .filter(Boolean)
        .filter((item, index, list) => list.indexOf(item) === index)
        .map((item) => getModelInfo(item))
        .filter(Boolean),
    [allMessages, getModelInfo],
  );
  const { attachments, internalDataSize } = useMemo(() => {
    const map = new Map();
    const internalFiles = [];
    const chat = {
      messages,
    };
    Object.entries(attachmentRegistry || {}).forEach(
      ([attachmentID, attachmentRegistryEntry]) => {
        if (attachmentRegistryEntry.source?.kind === BLOCK_SOURCE.INTERNAL) {
          internalFiles.push(attachmentRegistryEntry);
          return;
        }
        const blobID =
          attachmentRegistryEntry.sync?.blobID ||
          attachmentRegistryEntry.metadata?.localBlobID;
        if (blobID && !map.has(blobID)) {
          map.set(blobID, {
            attachmentID,
            createdAt: attachmentRegistryEntry.createdAt,
            ...(attachmentRegistryEntry.sync?.blobID && {
              blobID: attachmentRegistryEntry.sync.blobID,
            }),
            ...(attachmentRegistryEntry.metadata?.localBlobID && {
              localBlobID: attachmentRegistryEntry.metadata.localBlobID,
            }),
            metadata: attachmentRegistryEntry.metadata,
            syncURL: attachmentRegistryEntry.sync?.url,
          });
        }
      },
    );
    collectLocalBlobAttachments(chat).forEach((localBlobAttachment) => {
      const { localBlobID, metadata, messageUUID } = localBlobAttachment;
      if (messageUUID && localBlobID && !map.has(localBlobID)) {
        map.set(localBlobID, {
          localBlobID,
          metadata,
          messageUUID,
        });
      }
    });
    collectSyncedBlobs(chat).forEach((syncedBlob) => {
      const { blobID, metadata, messageUUID, url } = syncedBlob;
      if (blobID && messageUUID && !map.has(blobID)) {
        map.set(blobID, {
          blobID,
          ...(metadata?.localBlobID && {
            localBlobID: metadata.localBlobID,
          }),
          metadata,
          syncURL: url,
          messageUUID,
        });
      }
    });
    const hasInternalBlob = (attachmentFile) =>
      !!(
        attachmentFile.metadata?.name?.match(/^thought-signature-.*\.txt$/) ||
        attachmentFile.metadata?.name?.match(/^reasoning_details_.*\.txt$/) ||
        attachmentFile.internalBlob
      );
    const array = Array.from(map.values());
    internalFiles.push(...array.filter(hasInternalBlob));
    return {
      attachments: array.filter((item) => !hasInternalBlob(item)),
      internalDataSize: internalFiles.length
        ? internalFiles.reduce(
            (accumulator, item) => accumulator + (item.metadata?.size || 0),
            0,
          )
        : null,
    };
  }, [messages, attachmentRegistry]);
  const handleDownload = async (attachment) => {
    try {
      let objectURL;
      setDownloading(true);
      const name = attachment.metadata?.name || "attachment";
      if (attachment?.syncURL) {
        let fetchResult;
        try {
          fetchResult = await fetch(attachment.syncURL);
        } catch (error) {
          toast.error(
            i18n._(
              sharedI18n._({
                id: "fCIzix" /* Failed to fetch attachment. Please try again. */,
              }),
            ),
          );
          return;
        }
        const blob = await fetchResult.blob();
        objectURL = URL.createObjectURL(blob);
      } else if (attachment?.localBlobID) {
        objectURL = await getBlobObjectURL(attachment.localBlobID);
      }
      if (!objectURL) {
        toast.error(
          i18n._(
            sharedI18n._({
              id: "IQJp7q" /* No attachment available for download */,
            }),
          ),
        );
        return;
      }
      const element = document.createElement("a");
      element.setAttribute("href", objectURL);
      element.setAttribute("download", name);
      document.body.appendChild(element);
      element.click();
      element.remove();
      if (objectURL.startsWith("blob:")) {
        setTimeout(() => URL.revokeObjectURL(objectURL), 100);
      }
    } catch (error) {
      console.error("Failed to download attachment", error);
      toast.error(i18n._(messageFWsBTs2));
    } finally {
      setDownloading(false);
    }
  };
  return (
    <ChatInfoPanel
      tabs={el}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      onClose={onClose}
      chatID={chatID}
      onRequestCloudLogin={onRequestCloudLogin}
      onViewSnapshot={onViewSnapshot}
      attachments={attachments}
      internalDataSize={internalDataSize}
      downloading={downloading}
      handleDownload={handleDownload}
      onDeleteAttachment={onDeleteAttachment}
      messages={messages}
      onMessageSelected={onMessageSelected}
      i18n={i18n}
      chatTitle={chatTitle}
      onRegenerateTitleClicked={onRegenerateTitleClicked}
      currentFolder={currentFolder}
      createdAt={createdAt}
      lastAssistantMessage={lastAssistantMessage}
      selectedMultimodelIDs={selectedMultimodelIDs}
      showContextLengthIndicator={showContextLengthIndicator}
      contextLengthImage={contextLengthImage}
      currentContextLength={currentContextLength}
      currentContextLengthPercent={currentContextLengthPercent}
      allMessages={allMessages}
      getLocaleString={getLocaleString}
      totalTokens={totalTokens}
      estimatedCost={estimatedCost}
      modelInfo={modelInfo}
      promptCachingEnabled={promptCachingEnabled}
      isTemporaryChat={isTemporaryChat}
      count={count}
      showCostEstimation={showCostEstimation}
      usedModels={usedModels}
      setShowContextLengthIndicator={setShowContextLengthIndicator}
      showNextMessageContentTokens={showNextMessageContentTokens}
      setShowNextMessageContentTokens={setShowNextMessageContentTokens}
      enabled={enabled}
      setEnabled={setEnabled}
    />
  );
}
const ChatFilesPanelApi = {
  default: ChatFilesPanel,
};
export { ChatFilesPanelApi };
export {
  FILE_FILTER,
  useSyncSettingsEnabledMap,
  VIEW_LIST,
  isMediaMimeType,
  toTimestamp,
  ChatBubbleIcon,
  VIEW_GRID,
  messageFWsBTs,
};
