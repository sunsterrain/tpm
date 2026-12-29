import { Button } from "../../../shared/ui/Button.tsx";
import { ChatInfoDetails } from "./ChatInfoDetails.tsx";
import { ChatStatistics } from "./ChatStatistics.tsx";
import { ConfigurableToggleSwitch } from "../../../shared/ui/ConfigurableToggleSwitch.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { TabBar } from "../../../shared/ui/TabBar.tsx";
import { ChatSnapshotsList } from "./ChatSnapshotsList.tsx";
import { ChatFileActions } from "./ChatFileActions.tsx";
import { i18n as CoreI18n, type I18n } from "@lingui/core";
import { listMessageEntries } from "../../../services/storage/chatStorageHelpers.ts";
import { ATTACHMENT_REF_TYPE } from "../../attachments/AttachmentReferenceResolver.ts";
import { toast } from "react-hot-toast";

import { Trans } from "@lingui/react";

import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";

import { DividedColumn } from "../../../shared/ui/common/DividedColumn.tsx";

import { ScrollingPane } from "../../../shared/ui/layout/ScrollingPane.tsx";

import type { Attachment, Folder, Message, Model } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface ChatInfoPanelProps {
  tabs: { label: string; id: string }[];
  selectedTab: { label: string; id: string };
  setSelectedTab: Dispatch<SetStateAction<{ label: string; id: string }>>;
  onClose?: () => void;
  chatID: string | undefined;
  onRequestCloudLogin?: () => void;
  onViewSnapshot?: ((snapshotID: string) => void) | undefined;
  attachments: Attachment[];
  internalDataSize: any;
  downloading: boolean;
  handleDownload: (attachment: Attachment) => void;
  onDeleteAttachment: (attachment: Attachment) => void;
  messages: Message[] | undefined;
  onMessageSelected?: (messageUUID: string) => void;
  i18n: I18n;
  chatTitle: string | undefined;
  onRegenerateTitleClicked: () => void;
  currentFolder: Folder | undefined;
  createdAt: string | number | Date | undefined;
  lastAssistantMessage: Message | undefined;
  selectedMultimodelIDs: string[] | undefined;
  showContextLengthIndicator: boolean;
  contextLengthImage: string;
  currentContextLength: any;
  currentContextLengthPercent: number;
  allMessages: Message[];
  getLocaleString: (count: number | null | undefined) => void;
  totalTokens: any;
  estimatedCost: number;
  modelInfo: Model | undefined;
  promptCachingEnabled: boolean | undefined;
  isTemporaryChat: boolean | undefined;
  count: number;
  showCostEstimation: boolean | undefined;
  usedModels: any[];
  setShowContextLengthIndicator: Dispatch<SetStateAction<boolean>>;
  showNextMessageContentTokens: boolean;
  setShowNextMessageContentTokens: Dispatch<SetStateAction<boolean>>;
  enabled: boolean;
  setEnabled: Dispatch<SetStateAction<boolean>>;
}

export function ChatInfoPanel({
  tabs,
  selectedTab,
  setSelectedTab,
  onClose,
  chatID,
  onRequestCloudLogin,
  onViewSnapshot,
  attachments,
  internalDataSize,
  downloading,
  handleDownload,
  onDeleteAttachment,
  messages,
  onMessageSelected,
  i18n,
  chatTitle,
  onRegenerateTitleClicked,
  currentFolder,
  createdAt,
  lastAssistantMessage,
  selectedMultimodelIDs,
  showContextLengthIndicator,
  contextLengthImage,
  currentContextLength,
  currentContextLengthPercent,
  allMessages,
  getLocaleString,
  totalTokens,
  estimatedCost,
  modelInfo,
  promptCachingEnabled,
  isTemporaryChat,
  count,
  showCostEstimation,
  usedModels,
  setShowContextLengthIndicator,
  showNextMessageContentTokens,
  setShowNextMessageContentTokens,
  enabled,
  setEnabled,
}: ChatInfoPanelProps) {
  return (
    <section
      data-element-id="chat-info-panel"
      aria-label={CoreI18n._("About this chat")}
      className="flex flex-col h-full min-h-0 text-slate-900 dark:text-white"
    >
      <div className="flex items-center shrink-0 gap-2 px-4 pt-2">
        <TabBar
          data-element-id="chat-info-tab-list"
          tabList={tabs}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          className="min-w-0 flex-1"
        />
        <Button
          className="rounded-lg flex items-center justify-center h-9 w-9 shrink-0 hover:bg-slate-900/10 dark:hover:bg-white/10"
          data-element-id="chat-info-close-button"
          type="button"
          onClick={onClose}
          aria-label={CoreI18n._("Close panel")}
        >
          <CloseIcon className="w-5 h-5" />
        </Button>
      </div>
      <ScrollingPane className="p-4">
        {selectedTab.id === "history" ? (
          <ChatSnapshotsList
            chatID={chatID}
            onRequestCloudLogin={
              onRequestCloudLogin
                ? () => {
                    onClose!();
                    setTimeout(() => {
                      onRequestCloudLogin();
                    }, 300);
                  }
                : null
            }
            onViewSnapshot={onViewSnapshot!}
          />
        ) : selectedTab.id === "files" ? (
          <ChatFileActions
            attachments={attachments}
            internalDataSize={internalDataSize}
            downloading={downloading}
            onDownload={handleDownload}
            onDelete={onDeleteAttachment}
            onOpenMessage={(event) => {
              const messageUUID =
                event.messageUUID ||
                listMessageEntries({
                  messages,
                }).find(({ message }) =>
                  [
                    message.content,
                    message.pluginResponse?.data?.cards,
                    message.pluginResponse?.files,
                    ...(message.threads || []).map((thread: any) => thread.userMessageContent),
                  ].some(
                    (item) =>
                      Array.isArray(item) &&
                      item.some(
                        (contentPart) =>
                          contentPart?.type === ATTACHMENT_REF_TYPE &&
                          contentPart.id === event.attachmentID,
                      ),
                  ),
                )?.message.uuid;
              if (messageUUID) {
                if (onMessageSelected) {
                  onMessageSelected(messageUUID);
                  onClose!();
                }
              } else
                toast(i18n._(CoreI18n._("This file is not attached to any message in this chat.")));
            }}
          />
        ) : selectedTab.id === "about-this-chat" ? (
          <div className="flex flex-col items-start justify-center gap-8">
            <ChatInfoDetails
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
            />
            <ChatStatistics
              allMessages={allMessages}
              getLocaleString={getLocaleString}
              totalTokens={totalTokens}
              estimatedCost={estimatedCost}
              modelInfo={modelInfo}
              promptCachingEnabled={promptCachingEnabled!}
              isTemporaryChat={isTemporaryChat}
              count={count}
              showCostEstimation={showCostEstimation}
            />
            {createdAt ? (
              <div className="w-full space-y-2">
                <h2 className="tracking-tight font-medium">
                  <Trans id="Models" />
                  <span className="ms-1 text-sm text-slate-500 dark:text-slate-400">
                    ({usedModels?.length})
                  </span>
                </h2>
                <DividedColumn>
                  {usedModels.map((usedModel) => (
                    <div className="flex items-center p-2 gap-2" key={usedModel.id}>
                      <ModelAndProviderIcons
                        model={usedModel.id}
                        size="size6"
                        defaultURL={usedModel.iconUrl}
                      />
                      <span className="flex-1 min-w-0 flex flex-wrap items-baseline gap-1">
                        <span className="break-words min-w-0">{usedModel?.title}</span>
                        <span className="text-sm text-slate-500 dark:text-slate-400 truncate">
                          ({usedModel?.modelID || usedModel?.id})
                        </span>
                      </span>
                    </div>
                  ))}
                </DividedColumn>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="leading-6 w-full text-base font-semibold flex items-center justify-between gap-2">
                <Trans id="Display settings" />
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                <Trans id="These settings apply to all chats" />
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <ConfigurableToggleSwitch
                data-element-id="chat-info-context-indicator-toggle"
                label={CoreI18n._("Show context length indicator on header")}
                labelOrder="last"
                enabled={showContextLengthIndicator}
                setEnabled={setShowContextLengthIndicator}
              />
              <ConfigurableToggleSwitch
                data-element-id="chat-info-estimated-tokens-toggle"
                label={CoreI18n._("Show estimated tokens while typing")}
                labelOrder="last"
                enabled={showNextMessageContentTokens}
                setEnabled={setShowNextMessageContentTokens}
              />
              {showCostEstimation ? (
                <ConfigurableToggleSwitch
                  data-element-id="chat-info-estimated-cost-toggle"
                  label={CoreI18n._("Show estimated cost on header and while typing")}
                  labelOrder="last"
                  enabled={enabled}
                  setEnabled={setEnabled}
                />
              ) : null}
            </div>
          </div>
        )}
      </ScrollingPane>
    </section>
  );
}
