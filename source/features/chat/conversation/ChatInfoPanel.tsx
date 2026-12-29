import { ChatInfoDetails } from "./ChatInfoDetails.tsx";
import { ChatStatistics } from "./ChatStatistics.tsx";
import { ConfigurableToggleSwitch } from "../../../shared/ui/ConfigurableToggleSwitch.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { TabBar } from "../../../shared/ui/TabBar.tsx";
import { ChatSnapshotsList } from "./ChatSnapshotsList.tsx";
import { ChatFileActions } from "./ChatFileActions.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { listMessageEntries } from "../../../services/storage/chatStorageHelpers.ts";
import { ATTACHMENT_REF_TYPE } from "../../attachments/AttachmentReferenceResolver.ts";
import { toast } from "react-hot-toast";

import { Trans } from "@lingui/react";

import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Column } from "../../../shared/ui/Column.tsx";

import { Row } from "../../../shared/ui/Row.tsx";

import { Text } from "../../../shared/ui/Text.tsx";
import { Heading } from "../../../shared/ui/Heading.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";

import { DividedColumn } from "../../../shared/ui/common/DividedColumn.tsx";

import { ScrollingPane } from "../../../shared/ui/layout/ScrollingPane.tsx";

import {
  ChatFileCount,
  ChatInfoCloseButton,
  ClosePanelRow,
  DisplaySettingsTitle,
} from "./ChatInfoPanelElements.tsx";
import type { Attachment, Folder, Message, Model } from "../../../shared/types";
import type { I18n } from "@lingui/core";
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
    <Column
      as="section"
      data-element-id="chat-info-panel"
      aria-label={CoreI18n._({
        id: "B8fJxx" /* About this chat */,
      })}
      fullHeight
      minHeightZero
      tone="strong"
    >
      <ClosePanelRow>
        <TabBar
          data-element-id="chat-info-tab-list"
          tabList={tabs}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          className="min-w-0 flex-1"
        />
        <ChatInfoCloseButton
          data-element-id="chat-info-close-button"
          type="button"
          onClick={onClose}
          aria-label={CoreI18n._({
            id: "mO95sp" /* Close panel */,
          })}
        >
          <CloseIcon size="5" />
        </ChatInfoCloseButton>
      </ClosePanelRow>
      <ScrollingPane padding="4">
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
                toast(
                  i18n._(
                    CoreI18n._({
                      id: "I46Frm" /* This file is not attached to any message in this chat. */,
                    }),
                  ),
                );
            }}
          />
        ) : selectedTab.id === "about-this-chat" ? (
          <Column align="start" justify="center" gap="8">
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
              <Stack fullWidth space="2">
                <Heading tracking="tight" weight="medium">
                  <Trans id="__nm2_" /* Models */ />
                  <Text ms="1" scale="sm" tone="soft">
                    ({usedModels?.length})
                  </Text>
                </Heading>
                <DividedColumn>
                  {usedModels.map((usedModel) => (
                    <Row padding="2" gap="2" key={usedModel.id}>
                      <ModelAndProviderIcons
                        model={usedModel.id}
                        size="size6"
                        defaultURL={usedModel.iconUrl}
                      />
                      <ChatFileCount>
                        <Text breakWords minZero>
                          {usedModel?.title}
                        </Text>
                        <Text scale="sm" tone="soft" truncate>
                          ({usedModel?.modelID || usedModel?.id})
                        </Text>
                      </ChatFileCount>
                    </Row>
                  ))}
                </DividedColumn>
              </Stack>
            ) : null}
          </Column>
        ) : (
          <Column gap="6">
            <Column gap="1">
              <DisplaySettingsTitle>
                <Trans id="lLeEP7" /* Display settings */ />
              </DisplaySettingsTitle>
              <Paragraph scale="sm" tone="soft">
                <Trans id="nPWFGn" /* These settings apply to all chats */ />
              </Paragraph>
            </Column>
            <Column gap="2">
              <ConfigurableToggleSwitch
                data-element-id="chat-info-context-indicator-toggle"
                label={CoreI18n._({
                  id: "fIMicu" /* Show context length indicator on header */,
                })}
                labelOrder="last"
                enabled={showContextLengthIndicator}
                setEnabled={setShowContextLengthIndicator}
              />
              <ConfigurableToggleSwitch
                data-element-id="chat-info-estimated-tokens-toggle"
                label={CoreI18n._({
                  id: "qsNpLL" /* Show estimated tokens while typing */,
                })}
                labelOrder="last"
                enabled={showNextMessageContentTokens}
                setEnabled={setShowNextMessageContentTokens}
              />
              {showCostEstimation ? (
                <ConfigurableToggleSwitch
                  data-element-id="chat-info-estimated-cost-toggle"
                  label={CoreI18n._({
                    id: "-D3tJl" /* Show estimated cost on header and while typing */,
                  })}
                  labelOrder="last"
                  enabled={enabled}
                  setEnabled={setEnabled}
                />
              ) : null}
            </Column>
          </Column>
        )}
      </ScrollingPane>
    </Column>
  );
}
