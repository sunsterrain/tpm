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
import type { Attachment, Folder, Message, Model } from "../../../shared/types";

export const getLocaleString = (count: number | null | undefined) =>
  count == null ? "0" : count.toLocaleString("en-US");

export interface ChatFilesPanelProps {
  chatID?: string;
  modelInfo?: Model;
  messages?: Message[];
  estimatedCost?: any;
  promptCachingEnabled?: boolean;
  chatTitle?: string;
  attachmentRegistry?: Record<string, Attachment>;
  onDeleteAttachment?: (attachment: any) => void;
  selectedMultimodelIDs?: string[];
  isTemporaryChat?: boolean;
  onRegenerateTitleClicked?: () => void;
  currentFolder?: Folder | null;
  showCostEstimation?: boolean;
  onMessageSelected?: (messageUUID: string) => void;
  onRequestCloudLogin?: () => void;
  onViewSnapshot?: (snapshotID: string) => void;
  onClose?: () => void;
}

export function useChatInfo({
  chatID,
  modelInfo,
  messages,
  estimatedCost,
  attachmentRegistry,
  selectedMultimodelIDs,
}: ChatFilesPanelProps) {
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
    messages: messages as any,
    modelInfo: modelInfo as any,
    selectedMultimodelIDs: selectedMultimodelIDs as any,
  });
  const totalTokens = estimatedCost?.totalTokens || 0;
  const createdAt = messages!.find((message) => message.role === "user")?.createdAt;
  const panelTabs = [
    {
      label: sharedI18n._("Details"),
      id: "about-this-chat",
    },
    {
      label: sharedI18n._("Files"),
      id: "files",
    },
    {
      label: sharedI18n._("Settings"),
      id: "settings",
    },
    {
      label: sharedI18n._("History"),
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
      messages!
        .map((message) =>
          message.type === "tm_multi_responses"
            ? message.responses!.map((response) => response.messages).flat()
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
  const { attachments, internalDataSize } = (useChatFileList as any)({
    messages,
    attachmentRegistry,
  });
  const handleDownload = createFileDownloader({ setDownloading, i18n });
  return {
    tabs: panelTabs,
    selectedTab,
    setSelectedTab,
    attachments,
    internalDataSize,
    downloading,
    handleDownload,
    i18n,
    createdAt,
    lastAssistantMessage,
    showContextLengthIndicator,
    contextLengthImage,
    currentContextLength,
    currentContextLengthPercent,
    allMessages,
    getLocaleString,
    totalTokens,
    count,
    usedModels,
    setShowContextLengthIndicator,
    showNextMessageContentTokens,
    setShowNextMessageContentTokens,
    enabled,
    setEnabled,
  };
}
