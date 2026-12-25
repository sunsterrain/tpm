import { ConfigurableToggleSwitch } from "../../../shared/ui/ConfigurableToggleSwitch.jsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { TabBar } from "../../../shared/ui/TabBar.jsx";
import { ChatSnapshotsList } from "./ChatSnapshotsList.jsx";
import { ChatFileActions } from "./ChatFileActions.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { listMessageEntries } from "../../../services/storage/chatStorageHelpers.js";
import { ATTACHMENT_REF_TYPE } from "../../attachments/AttachmentReferenceResolver.js";
import { toast } from "react-hot-toast";
import { ChatTitleRegeneration } from "../history/ChatTitleRegeneration.jsx";
import { Trans } from "@lingui/react";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.js";
import { formatBytes } from "../../../shared/utils/text.js";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Panel } from "../../../shared/ui/Panel.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Heading } from "../../../shared/ui/Heading.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";
import { DividedColumn } from "../../../shared/ui/common/DividedColumn.jsx";
import { StatPanel } from "../../../shared/ui/blocks/StatPanel.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { ChatInfoRow } from "../../../shared/ui/layout/ChatInfoRow.jsx";
import { HintIcon } from "../../../shared/ui/icons/HintIcon.jsx";
import { MutedHintIcon } from "../../../shared/ui/icons/MutedHintIcon.jsx";
import { ScrollingPane } from "../../../shared/ui/layout/ScrollingPane.jsx";
import { StatHeadingRow } from "../../../shared/ui/layout/StatHeadingRow.jsx";
import { StatLabel } from "../../../shared/ui/text/StatLabel.jsx";
import {
  ChatFileCount,
  ChatInfoCloseButton,
  ClosePanelRow,
  DisplaySettingsTitle,
  InfoCountBullet,
  InfoHintIcon,
} from "./ChatInfoPanelElements.jsx";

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
}) {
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
          <CloseIcon className="h-5 w-5" />
        </ChatInfoCloseButton>
      </ClosePanelRow>
      <ScrollingPane padding="4">
        {selectedTab.id === "history" ? (
          <ChatSnapshotsList
            chatID={chatID}
            onRequestCloudLogin={
              onRequestCloudLogin
                ? () => {
                    onClose();
                    setTimeout(() => {
                      onRequestCloudLogin();
                    }, 300);
                  }
                : null
            }
            onViewSnapshot={onViewSnapshot}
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
                    ...(message.threads || []).map(
                      (thread) => thread.userMessageContent,
                    ),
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
                  onClose();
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
            <Column gap="2" textSize="sm">
              <ChatTitleRegeneration
                chatTitle={chatTitle}
                onRegenerateTitleClicked={onRegenerateTitleClicked}
                containerClassName="leading-6 text-base font-semibold flex items-center gap-2"
              />
              {currentFolder ? (
                <ChatInfoRow>
                  <span>
                    <Trans id="kNqMMd" /* Folder */ />:
                  </span>
                  <Paragraph weight="medium" tone="strong">
                    {localizeExamplesFolderTitle(currentFolder)}
                  </Paragraph>
                </ChatInfoRow>
              ) : null}
              {createdAt ? (
                <WrappingRow tone="soft" align="center" gap="2">
                  <span>
                    <Trans id="YeUQpx" /* Created at */ />:
                  </span>
                  <Text weight="medium" tone="strong">
                    {new Date(createdAt).toLocaleString()}
                  </Text>
                </WrappingRow>
              ) : null}
              {lastAssistantMessage?.createdAt ? (
                <WrappingRow tone="soft" align="center" gap="2">
                  <span className="min-w-[71px]">
                    <Trans id="JGvwnU" /* Last used */ />:
                  </span>
                  <Text weight="medium" tone="strong">
                    {new Date(lastAssistantMessage?.createdAt).toLocaleString()}
                  </Text>
                </WrappingRow>
              ) : null}
              {selectedMultimodelIDs.length > 1 ? null : (
                <ChatInfoRow>
                  <p>
                    <Trans id="Xi_nPV" /* Current context length */ />:
                  </p>
                  <Row tone="strong" gap="1" weight="medium">
                    <InfoCountBullet
                      style={
                        showContextLengthIndicator
                          ? {
                              backgroundImage: contextLengthImage,
                            }
                          : undefined
                      }
                    />
                    <Trans
                      id="BnhXW8"
                      /* {currentContextLength} tokens */ values={{
                        currentContextLength,
                      }}
                    />
                    <Text scale="xs" weight="normal" tone="soft">
                      ({currentContextLengthPercent}%)
                    </Text>
                  </Row>
                </ChatInfoRow>
              )}
            </Column>
            <Stack fullWidth space="2">
              <Heading tracking="tight" weight="medium">
                <Trans id="2NbyY_" /* Statistics */ />
              </Heading>
              <ResponsiveGrid columns={2} gap={2}>
                <StatPanel title={<Trans id="X4STYl" /* Total messages */ />}>
                  {
                    (allMessages || []).filter((item) => item.role !== "system")
                      .length
                  }
                </StatPanel>
                <StatPanel
                  title={<Trans id="vXYLWC" /* Total tokens spent */ />}
                >
                  {getLocaleString(totalTokens)}{" "}
                  <Text scale="xs" weight="normal" tone="soft">
                    <Trans id="RMz1kh" /* (estimated) */ />
                  </Text>
                </StatPanel>
                <Panel layout="column" gap="2">
                  <StatLabel>
                    <Trans id="22YcmH" /* Total tokens cached */ />
                  </StatLabel>
                  {estimatedCost?.totalCachedTokens ? (
                    <Paragraph tone="strong" weight="semibold" scale="base">
                      {getLocaleString(estimatedCost?.totalCachedTokens)}
                    </Paragraph>
                  ) : modelInfo.promptCachingSupported ? (
                    promptCachingEnabled ? (
                      <Row
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "V-yWeE" /* Caching is supported but not yet activated for this chat. Some models requires a minimum n... */,
                        })}
                        fitWidth
                        cursor="default"
                        justify="start"
                        gap="1"
                        tone="soft"
                      >
                        <Trans id="NoNwIX" /* Inactive */ />
                        <HintIcon />
                      </Row>
                    ) : (
                      <Row
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "offBHa" /* Caching not enabled for this chat. */,
                        })}
                        fitWidth
                        cursor="default"
                        weight="semibold"
                        textSize="base"
                        justify="start"
                        gap="1"
                        tone="soft"
                      >
                        0
                        <HintIcon />
                      </Row>
                    )
                  ) : (
                    <Row
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "WoAd6M" /* Model does not support prompt caching. */,
                      })}
                      fitWidth
                      cursor="default"
                      weight="semibold"
                      textSize="base"
                      justify="start"
                      gap="1"
                      tone="soft"
                    >
                      0
                      <InfoHintIcon />
                    </Row>
                  )}
                </Panel>
                {estimatedCost?.totalReasoningTokens ? (
                  <StatPanel
                    title={<Trans id="uv692r" /* Reasoning tokens */ />}
                  >
                    {getLocaleString(estimatedCost?.totalReasoningTokens)}
                  </StatPanel>
                ) : null}
                {isTemporaryChat ? null : (
                  <Panel layout="column" gap="2">
                    <StatLabel>
                      <Trans id="ytTeWV" /* Estimated size */ />
                    </StatLabel>
                    <Box tone="strong" textSize="base" weight="semibold">
                      {count ? formatBytes(count) : 0}
                    </Box>
                  </Panel>
                )}
                {showCostEstimation && estimatedCost?.totalCostUSD > 0 ? (
                  <Panel layout="column" gap="2">
                    <StatLabel>
                      <Trans id="OPndva" /* Estimated cost */ />
                    </StatLabel>
                    <StatHeadingRow
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "8MKAc9" /* Cost are estimated and will not be 100% accurate. Please refer to the billing section of y... */,
                      })}
                    >
                      <Text tone="strong">{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
                      <MutedHintIcon />
                    </StatHeadingRow>
                  </Panel>
                ) : null}
              </ResponsiveGrid>
            </Stack>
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
