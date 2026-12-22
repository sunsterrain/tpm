import { ConfigurableToggleSwitch } from "../../ui/ConfigurableToggleSwitch.jsx";
import { AlertCircleIcon } from "../../icons/AlertCircleIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { ChatSnapshotsListView } from "../ChatFilesPanelParts/ChatSnapshotsListView.jsx";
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
import { Text } from "../../components/ui/Text.jsx";
import { DividedColumn } from "../../components/common/DividedColumn.jsx";
export function ChatInfoPanel({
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
  eu: eu2,
  onDeleteAttachment,
  messages,
  onMessageSelected,
  i18n,
  chatTitle,
  onRegenerateTitleClicked,
  currentFolder,
  U: U10,
  lastAssistantMessage,
  selectedMultimodelIDs,
  showContextLengthIndicator,
  contextLengthImage,
  currentContextLength,
  currentContextLengthPercent,
  ex: ex2,
  es: es2,
  B: B10,
  estimatedCost,
  modelInfo,
  promptCachingEnabled,
  isTemporaryChat,
  ec: ec2,
  showCostEstimation,
  em: em2,
  setShowContextLengthIndicator,
  showNextMessageContentTokens,
  setShowNextMessageContentTokens,
  enabled,
  setEnabled,
}) {
  return (
    <section
      data-element-id="chat-info-panel"
      aria-label={CoreI18n._({
        id: "B8fJxx",
      })}
      className="flex h-full min-h-0 flex-col text-slate-900 dark:text-white"
    >
      <Stack noShrink layout="row" align="center" gap="2" px="4" pt="2">
        <TabBar
          data-element-id="chat-info-tab-list"
          tabList={el}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          className="min-w-0 flex-1"
        />
        <button
          data-element-id="chat-info-close-button"
          type="button"
          onClick={onClose}
          aria-label={CoreI18n._({
            id: "mO95sp",
          })}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </Stack>
      <Stack minHeightZero grow overflow="yAuto" scrollbar padding="4">
        {"history" === selectedTab.id ? (
          <ChatSnapshotsListView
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
        ) : "files" === selectedTab.id ? (
          <ChatFileActions
            attachments={attachments}
            internalDataSize={internalDataSize}
            downloading={downloading}
            onDownload={eu2}
            onDelete={onDeleteAttachment}
            onOpenMessage={(event) => {
              let attachmentID,
                messageUUID =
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
                        (item) => item.userMessageContent,
                      ),
                    ].some(
                      (item) =>
                        Array.isArray(item) &&
                        item.some(
                          (item2) =>
                            item2?.type === ATTACHMENT_REF_TYPE &&
                            item2.id === attachmentID,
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
                      id: "I46Frm",
                    }),
                  ),
                );
            }}
          />
        ) : "about-this-chat" === selectedTab.id ? (
          <Stack
            layout="row"
            align="start"
            justify="center"
            gap="8"
            className="flex-col"
          >
            <Stack layout="column" gap="2" textSize="sm">
              <ChatTitleRegeneration
                chatTitle={chatTitle}
                onRegenerateTitleClicked={onRegenerateTitleClicked}
                containerClassName="leading-6 text-base font-semibold flex items-center gap-2"
              />
              {currentFolder ? (
                <Stack
                  textSize="sm"
                  layout="wrap"
                  align="center"
                  gap="2"
                  className="text-slate-500 dark:text-slate-400"
                >
                  <span>
                    <Trans id="kNqMMd" />:
                  </span>
                  <Text as="p" weight="medium" tone="strong">
                    {localizeExamplesFolderTitle(currentFolder)}
                  </Text>
                </Stack>
              ) : null}
              {U10 ? (
                <Stack
                  className="text-slate-500 dark:text-slate-400"
                  layout="wrap"
                  align="center"
                  gap="2"
                >
                  <span>
                    <Trans id="YeUQpx" />:
                  </span>
                  <Text weight="medium" tone="strong">
                    {new Date(U10).toLocaleString()}
                  </Text>
                </Stack>
              ) : null}
              {lastAssistantMessage?.createdAt ? (
                <Stack
                  className="text-slate-500 dark:text-slate-400"
                  layout="wrap"
                  align="center"
                  gap="2"
                >
                  <span className="min-w-[71px]">
                    <Trans id="JGvwnU" />:
                  </span>
                  <Text weight="medium" tone="strong">
                    {new Date(lastAssistantMessage?.createdAt).toLocaleString()}
                  </Text>
                </Stack>
              ) : null}
              {selectedMultimodelIDs.length > 1 ? null : (
                <Stack
                  textSize="sm"
                  layout="wrap"
                  align="center"
                  gap="2"
                  className="text-slate-500 dark:text-slate-400"
                >
                  <p>
                    <Trans id="Xi_nPV" />:
                  </p>
                  <Stack
                    className="text-slate-900 dark:text-white"
                    layout="row"
                    align="center"
                    gap="1"
                    weight="medium"
                  >
                    <Stack
                      style={
                        showContextLengthIndicator
                          ? {
                              backgroundImage: contextLengthImage,
                            }
                          : void 0
                      }
                      rounded="full"
                      padding="1"
                      className="bg-slate-300 w-4 h-4"
                      layout="row"
                      align="center"
                      justify="center"
                    />
                    <Trans
                      id="BnhXW8"
                      values={{
                        currentContextLength,
                      }}
                    />
                    <Text scale="xs" className="font-normal" tone="soft">
                      ({currentContextLengthPercent}%)
                    </Text>
                  </Stack>
                </Stack>
              )}
            </Stack>
            <Stack fullWidth space="2">
              <Text as="h2" className="tracking-tight" weight="medium">
                <Trans id="2NbyY_" />
              </Text>
              <Stack layout="grid" columns="2" gap="2">
                <Stack
                  gap="2"
                  padding="4"
                  className="bg-slate-50 dark:bg-white/10"
                  layout="column"
                  rounded="xl"
                >
                  <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                    <Trans id="X4STYl" />
                  </Text>
                  <Text as="p" tone="strong" weight="semibold" scale="base">
                    {
                      (ex2 || []).filter((item) => "system" !== item.role)
                        .length
                    }
                  </Text>
                </Stack>
                <Stack
                  gap="2"
                  padding="4"
                  className="bg-slate-50 dark:bg-white/10"
                  layout="column"
                  rounded="xl"
                >
                  <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                    <Trans id="vXYLWC" />
                  </Text>
                  <Text as="p" tone="strong" weight="semibold" scale="base">
                    {es2(B10)}{" "}
                    <Text scale="xs" className="font-normal" tone="soft">
                      <Trans id="RMz1kh" />
                    </Text>
                  </Text>
                </Stack>
                <Stack
                  gap="2"
                  padding="4"
                  className="bg-slate-50 dark:bg-white/10"
                  layout="column"
                  rounded="xl"
                >
                  <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                    <Trans id="22YcmH" />
                  </Text>
                  {estimatedCost?.totalCachedTokens ? (
                    <Text as="p" tone="strong" weight="semibold" scale="base">
                      {es2(estimatedCost?.totalCachedTokens)}
                    </Text>
                  ) : modelInfo.promptCachingSupported ? (
                    promptCachingEnabled ? (
                      <Stack
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "V-yWeE",
                        })}
                        fitWidth
                        cursor="default"
                        layout="row"
                        align="center"
                        justify="start"
                        gap="1"
                        className="text-slate-500 dark:text-slate-400"
                      >
                        <Trans id="NoNwIX" />
                        <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0" />
                      </Stack>
                    ) : (
                      <Stack
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "offBHa",
                        })}
                        fitWidth
                        cursor="default"
                        weight="semibold"
                        textSize="base"
                        layout="row"
                        align="center"
                        justify="start"
                        gap="1"
                        className="text-slate-500 dark:text-slate-400"
                      >
                        0
                        <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0" />
                      </Stack>
                    )
                  ) : (
                    <Stack
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "WoAd6M",
                      })}
                      fitWidth
                      cursor="default"
                      weight="semibold"
                      textSize="base"
                      layout="row"
                      align="center"
                      justify="start"
                      gap="1"
                      className="text-slate-500 dark:text-slate-400"
                    >
                      0
                      <AlertCircleIcon className="sm:inline-block hidden w-3.5 h-3.5 shrink-0" />
                    </Stack>
                  )}
                </Stack>
                {estimatedCost?.totalReasoningTokens ? (
                  <Stack
                    gap="2"
                    padding="4"
                    className="bg-slate-50 dark:bg-white/10"
                    layout="column"
                    rounded="xl"
                  >
                    <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                      <Trans id="uv692r" />
                    </Text>
                    <Text as="p" tone="strong" weight="semibold" scale="base">
                      {es2(estimatedCost?.totalReasoningTokens)}
                    </Text>
                  </Stack>
                ) : null}
                {isTemporaryChat ? null : (
                  <Stack
                    gap="2"
                    padding="4"
                    className="bg-slate-50 dark:bg-white/10"
                    layout="column"
                    rounded="xl"
                  >
                    <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                      <Trans id="ytTeWV" />
                    </Text>
                    <div className="font-semibold text-base text-slate-900 dark:text-white">
                      {ec2 ? formatBytes(ec2) : 0}
                    </div>
                  </Stack>
                )}
                {showCostEstimation && estimatedCost?.totalCostUSD > 0 ? (
                  <Stack
                    gap="2"
                    padding="4"
                    className="bg-slate-50 dark:bg-white/10"
                    layout="column"
                    rounded="xl"
                  >
                    <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                      <Trans id="OPndva" />
                    </Text>
                    <Stack
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "8MKAc9",
                      })}
                      layout="row"
                      align="center"
                      gap="1"
                      fitWidth
                      cursor="default"
                      weight="semibold"
                      textSize="base"
                    >
                      <Text tone="strong">{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
                      <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
                    </Stack>
                  </Stack>
                ) : null}
              </Stack>
            </Stack>
            {U10 ? (
              <Stack fullWidth space="2">
                <Text as="h2" className="tracking-tight" weight="medium">
                  <Trans id="__nm2_" />
                  <Text className="ms-1" scale="sm" tone="soft">
                    ({em2?.length})
                  </Text>
                </Text>
                <DividedColumn>
                  {em2.map((item) => (
                    <Stack
                      padding="2"
                      gap="2"
                      layout="row"
                      align="center"
                      key={item.id}
                    >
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
                    </Stack>
                  ))}
                </DividedColumn>
              </Stack>
            ) : null}
          </Stack>
        ) : (
          <Stack layout="row" gap="6" className="flex-col">
            <Stack layout="column" gap="1">
              <h1 className="leading-6 w-full text-base font-semibold flex items-center justify-between gap-2">
                <Trans id="lLeEP7" />
              </h1>
              <Text as="p" scale="sm" tone="soft">
                <Trans id="nPWFGn" />
              </Text>
            </Stack>
            <Stack layout="column" gap="2">
              <ConfigurableToggleSwitch
                data-element-id="chat-info-context-indicator-toggle"
                label={CoreI18n._({
                  id: "fIMicu",
                })}
                labelOrder="last"
                enabled={showContextLengthIndicator}
                setEnabled={setShowContextLengthIndicator}
              />
              <ConfigurableToggleSwitch
                data-element-id="chat-info-estimated-tokens-toggle"
                label={CoreI18n._({
                  id: "qsNpLL",
                })}
                labelOrder="last"
                enabled={showNextMessageContentTokens}
                setEnabled={setShowNextMessageContentTokens}
              />
              {showCostEstimation ? (
                <ConfigurableToggleSwitch
                  data-element-id="chat-info-estimated-cost-toggle"
                  label={CoreI18n._({
                    id: "-D3tJl",
                  })}
                  labelOrder="last"
                  enabled={enabled}
                  setEnabled={setEnabled}
                />
              ) : null}
            </Stack>
          </Stack>
        )}
      </Stack>
    </section>
  );
}
