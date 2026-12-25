import { ConfigurableToggleSwitch } from "../../ui/ConfigurableToggleSwitch.jsx";
import { AlertCircleIcon } from "../../icons/AlertCircleIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { ChatSnapshotsList } from "../ChatFilesPanelParts/ChatSnapshotsList.jsx";
import { ChatFileActions } from "../ChatFilesPanelParts/ChatFileActions.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { listMessageEntries } from "../../ChatStorage.jsx";
import { ATTACHMENT_REF_TYPE } from "../AttachmentReferenceResolver.jsx";
import { toast } from "react-hot-toast";
import { ChatTitleRegeneration } from "../ChatTitleRegeneration.jsx";
import { Trans } from "@lingui/react";
import { localizeExamplesFolderTitle } from "../ExamplesFolderLocalization.jsx";
import { formatBytes } from "../../ChatUtilities.jsx";
import { ModelAndProviderIcons } from "../../providers/ModelAndProviderIcons.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Panel } from "../../components/ui/Panel.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { DividedColumn } from "../../components/common/DividedColumn.jsx";
import { StatPanel } from "../../components/blocks/StatPanel.jsx";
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
      className="text-slate-900 dark:text-white"
    >
      <Row noShrink gap="2" px="4" pt="2">
        <TabBar
          data-element-id="chat-info-tab-list"
          tabList={tabs}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          className="min-w-0 flex-1"
        />
        <Button
          data-element-id="chat-info-close-button"
          type="button"
          onClick={onClose}
          aria-label={CoreI18n._({
            id: "mO95sp" /* Close panel */,
          })}
          rounded="lg"
          layout="rowCenter"
          box="9"
          noShrink
          className="hover:bg-slate-900/10 dark:hover:bg-white/10"
        >
          <CloseIcon className="h-5 w-5" />
        </Button>
      </Row>
      <Stack minHeightZero grow overflow="yAuto" scrollbar padding="4">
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
              let attachmentID;
              const messageUUID =
                event.messageUUID ||
                ((attachmentID = event.attachmentID),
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
                          contentPart.id === attachmentID,
                      ),
                  ),
                )?.message.uuid);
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
                <WrappingRow
                  textSize="sm"
                  align="center"
                  gap="2"
                  className="text-slate-500 dark:text-slate-400"
                >
                  <span>
                    <Trans id="kNqMMd" /* Folder */ />:
                  </span>
                  <Paragraph weight="medium" tone="strong">
                    {localizeExamplesFolderTitle(currentFolder)}
                  </Paragraph>
                </WrappingRow>
              ) : null}
              {createdAt ? (
                <WrappingRow
                  className="text-slate-500 dark:text-slate-400"
                  align="center"
                  gap="2"
                >
                  <span>
                    <Trans id="YeUQpx" /* Created at */ />:
                  </span>
                  <Text weight="medium" tone="strong">
                    {new Date(createdAt).toLocaleString()}
                  </Text>
                </WrappingRow>
              ) : null}
              {lastAssistantMessage?.createdAt ? (
                <WrappingRow
                  className="text-slate-500 dark:text-slate-400"
                  align="center"
                  gap="2"
                >
                  <span className="min-w-[71px]">
                    <Trans id="JGvwnU" /* Last used */ />:
                  </span>
                  <Text weight="medium" tone="strong">
                    {new Date(lastAssistantMessage?.createdAt).toLocaleString()}
                  </Text>
                </WrappingRow>
              ) : null}
              {selectedMultimodelIDs.length > 1 ? null : (
                <WrappingRow
                  textSize="sm"
                  align="center"
                  gap="2"
                  className="text-slate-500 dark:text-slate-400"
                >
                  <p>
                    <Trans id="Xi_nPV" /* Current context length */ />:
                  </p>
                  <Row
                    className="text-slate-900 dark:text-white"
                    gap="1"
                    weight="medium"
                  >
                    <CenteredRow
                      style={
                        showContextLengthIndicator
                          ? {
                              backgroundImage: contextLengthImage,
                            }
                          : undefined
                      }
                      rounded="full"
                      padding="1"
                      className="bg-slate-300 w-4 h-4"
                    />
                    <Trans
                      id="BnhXW8"
                      /* {currentContextLength} tokens */ values={{
                        currentContextLength,
                      }}
                    />
                    <Text scale="xs" className="font-normal" tone="soft">
                      ({currentContextLengthPercent}%)
                    </Text>
                  </Row>
                </WrappingRow>
              )}
            </Column>
            <Stack fullWidth space="2">
              <Heading className="tracking-tight" weight="medium">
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
                  <Text scale="xs" className="font-normal" tone="soft">
                    <Trans id="RMz1kh" /* (estimated) */ />
                  </Text>
                </StatPanel>
                <Panel layout="column" gap="2">
                  <Paragraph scale="sm" tone="soft" layout="row" gap="1">
                    <Trans id="22YcmH" /* Total tokens cached */ />
                  </Paragraph>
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
                        className="text-slate-500 dark:text-slate-400"
                      >
                        <Trans id="NoNwIX" /* Inactive */ />
                        <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0" />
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
                        className="text-slate-500 dark:text-slate-400"
                      >
                        0
                        <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0" />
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
                      className="text-slate-500 dark:text-slate-400"
                    >
                      0
                      <AlertCircleIcon className="sm:inline-block hidden w-3.5 h-3.5 shrink-0" />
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
                    <Paragraph scale="sm" tone="soft" layout="row" gap="1">
                      <Trans id="ytTeWV" /* Estimated size */ />
                    </Paragraph>
                    <div className="font-semibold text-base text-slate-900 dark:text-white">
                      {count ? formatBytes(count) : 0}
                    </div>
                  </Panel>
                )}
                {showCostEstimation && estimatedCost?.totalCostUSD > 0 ? (
                  <Panel layout="column" gap="2">
                    <Paragraph scale="sm" tone="soft" layout="row" gap="1">
                      <Trans id="OPndva" /* Estimated cost */ />
                    </Paragraph>
                    <Row
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "8MKAc9" /* Cost are estimated and will not be 100% accurate. Please refer to the billing section of y... */,
                      })}
                      gap="1"
                      fitWidth
                      cursor="default"
                      weight="semibold"
                      textSize="base"
                    >
                      <Text tone="strong">{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
                      <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
                    </Row>
                  </Panel>
                ) : null}
              </ResponsiveGrid>
            </Stack>
            {createdAt ? (
              <Stack fullWidth space="2">
                <Heading className="tracking-tight" weight="medium">
                  <Trans id="__nm2_" /* Models */ />
                  <Text className="ms-1" scale="sm" tone="soft">
                    ({usedModels?.length})
                  </Text>
                </Heading>
                <DividedColumn>
                  {usedModels.map((item) => (
                    <Row padding="2" gap="2" key={item.id}>
                      <ModelAndProviderIcons
                        model={item.id}
                        size="size6"
                        defaultURL={item.iconUrl}
                      />
                      <Text
                        grow
                        minZero
                        flex
                        className="flex-wrap items-baseline"
                        gap="1"
                      >
                        <Text className="break-words" minZero>
                          {item?.title}
                        </Text>
                        <Text scale="sm" tone="soft" truncate>
                          ({item?.modelID || item?.id})
                        </Text>
                      </Text>
                    </Row>
                  ))}
                </DividedColumn>
              </Stack>
            ) : null}
          </Column>
        ) : (
          <Column gap="6">
            <Column gap="1">
              <h1 className="leading-6 w-full text-base font-semibold flex items-center justify-between gap-2">
                <Trans id="lLeEP7" /* Display settings */ />
              </h1>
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
      </Stack>
    </Column>
  );
}
