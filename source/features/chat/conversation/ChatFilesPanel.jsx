import { ChatInfoPanel } from "./ChatInfoPanel.jsx";
import { useLingui } from "@lingui/react";
import { i18n as sharedI18n } from "@lingui/core";
import { useEffect, useMemo, useState } from "react";
import { useInstalledModels } from "../../models/useInstalledModels.ts";
import { getAppStorage } from "../../../services/storage/Storage.ts";
import { ContextUsageCalculator } from "../generation/ContextUsageCalculator.ts";
import {
  useShowEstimatedCost,
  useShowContextLengthIndicator,
  useShowNextMessageContentTokens,
} from "../chatPreferences.ts";
import { useChatFileList } from "./useChatFileList.ts";
import { createFileDownloader } from "./createFileDownloader.ts";

const getLocaleString = (count) => (count == null ? "0" : count.toLocaleString("en-US"));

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
  const [enabled, setEnabled] = useShowEstimatedCost(false);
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
  const createdAt = messages.find((message) => message.role === "user")?.createdAt;
  const panelTabs = [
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
  const [selectedTab, setSelectedTab] = useState(panelTabs[0]);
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
  const { attachments, internalDataSize } = useChatFileList({ messages, attachmentRegistry });
  const handleDownload = createFileDownloader({ setDownloading, i18n });
  return (
    <ChatInfoPanel
      tabs={panelTabs}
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

export const ChatFilesPanelApi = {
  default: ChatFilesPanel,
};
