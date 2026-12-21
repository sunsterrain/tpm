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
import { Button } from "../../components/ui/Button.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { DividedColumn } from "../../components/common/DividedColumn.jsx";
export function renderChatInfoPanel({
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
      <Stack layout="row" align="center" gap="2" noShrink className="px-4 pt-2">
        <TabBar
          data-element-id="chat-info-tab-list"
          tabList={el}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          className="min-w-0 flex-1"
        />
        <Button
          data-element-id="chat-info-close-button"
          type="button"
          onClick={onClose}
          aria-label={CoreI18n._({
            id: "mO95sp",
          })}
          rounded="lg"
          layout="rowCenter"
          box="9"
          noShrink
          className="hover:bg-slate-900/10 dark:hover:bg-white/10"
        >
          <CloseIcon className="h-5 w-5" />
        </Button>
      </Stack>
      <div className="min-h-0 flex-1 overflow-y-auto custom-scrollbar p-4">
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
            layout="column"
            align="start"
            justify="center"
            className="gap-8"
          >
            <Stack layout="column" gap="2" textSize="sm">
              <ChatTitleRegeneration
                chatTitle={chatTitle}
                onRegenerateTitleClicked={onRegenerateTitleClicked}
                containerClassName="leading-6 text-base font-semibold flex items-center gap-2"
              />
              {currentFolder ? (
                <Stack
                  layout="wrap"
                  align="center"
                  gap="2"
                  textSize="sm"
                  className="text-slate-500 dark:text-slate-400"
                >
                  <span>
                    <Trans id="kNqMMd" />:
                  </span>
                  <Text as="p" tone="strong" weight="medium">
                    {localizeExamplesFolderTitle(currentFolder)}
                  </Text>
                </Stack>
              ) : null}
              {U10 ? (
                <Stack
                  layout="wrap"
                  align="center"
                  gap="2"
                  className="text-slate-500 dark:text-slate-400"
                >
                  <span>
                    <Trans id="YeUQpx" />:
                  </span>
                  <Text as="span" tone="strong" weight="medium">
                    {new Date(U10).toLocaleString()}
                  </Text>
                </Stack>
              ) : null}
              {lastAssistantMessage?.createdAt ? (
                <Stack
                  layout="wrap"
                  align="center"
                  gap="2"
                  className="text-slate-500 dark:text-slate-400"
                >
                  <span className="min-w-[71px]">
                    <Trans id="JGvwnU" />:
                  </span>
                  <Text as="span" tone="strong" weight="medium">
                    {new Date(lastAssistantMessage?.createdAt).toLocaleString()}
                  </Text>
                </Stack>
              ) : null}
              {selectedMultimodelIDs.length > 1 ? null : (
                <Stack
                  layout="wrap"
                  align="center"
                  gap="2"
                  textSize="sm"
                  className="text-slate-500 dark:text-slate-400"
                >
                  <p>
                    <Trans id="Xi_nPV" />:
                  </p>
                  <div className="text-slate-900 dark:text-white flex items-center gap-1 font-medium">
                    <div
                      style={
                        showContextLengthIndicator
                          ? {
                              backgroundImage: contextLengthImage,
                            }
                          : void 0
                      }
                      className="rounded-full p-1 bg-slate-300 w-4 h-4 flex items-center justify-center"
                    />
                    <Trans
                      id="BnhXW8"
                      values={{
                        currentContextLength,
                      }}
                    />
                    <Text
                      as="span"
                      tone="soft"
                      scale="xs"
                      className="font-normal"
                    >
                      ({currentContextLengthPercent}%)
                    </Text>
                  </div>
                </Stack>
              )}
            </Stack>
            <Stack space="2" fullWidth>
              <Text as="h2" weight="medium" className="tracking-tight">
                <Trans id="2NbyY_" />
              </Text>
              <Stack layout="grid" gap="2" className="grid-cols-2">
                <Stack surface="panel" layout="column" gap="2">
                  <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                    <Trans id="X4STYl" />
                  </Text>
                  <Text as="p" tone="strong" scale="base" weight="semibold">
                    {
                      (ex2 || []).filter((item) => "system" !== item.role)
                        .length
                    }
                  </Text>
                </Stack>
                <Stack surface="panel" layout="column" gap="2">
                  <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                    <Trans id="vXYLWC" />
                  </Text>
                  <Text as="p" tone="strong" scale="base" weight="semibold">
                    {es2(B10)}{" "}
                    <Text
                      as="span"
                      tone="soft"
                      scale="xs"
                      className="font-normal"
                    >
                      <Trans id="RMz1kh" />
                    </Text>
                  </Text>
                </Stack>
                <Stack surface="panel" layout="column" gap="2">
                  <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                    <Trans id="22YcmH" />
                  </Text>
                  {estimatedCost?.totalCachedTokens ? (
                    <Text as="p" tone="strong" scale="base" weight="semibold">
                      {es2(estimatedCost?.totalCachedTokens)}
                    </Text>
                  ) : modelInfo.promptCachingSupported ? (
                    promptCachingEnabled ? (
                      <div
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "V-yWeE",
                        })}
                        className="w-fit cursor-default flex items-center justify-start gap-1 text-slate-500 dark:text-slate-400"
                      >
                        <Trans id="NoNwIX" />
                        <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0" />
                      </div>
                    ) : (
                      <div
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "offBHa",
                        })}
                        className="w-fit cursor-default font-semibold text-base flex items-center justify-start gap-1 text-slate-500 dark:text-slate-400"
                      >
                        0
                        <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0" />
                      </div>
                    )
                  ) : (
                    <div
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "WoAd6M",
                      })}
                      className="w-fit cursor-default font-semibold text-base flex items-center justify-start gap-1 text-slate-500 dark:text-slate-400"
                    >
                      0
                      <AlertCircleIcon className="sm:inline-block hidden w-3.5 h-3.5 shrink-0" />
                    </div>
                  )}
                </Stack>
                {estimatedCost?.totalReasoningTokens ? (
                  <Stack surface="panel" layout="column" gap="2">
                    <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                      <Trans id="uv692r" />
                    </Text>
                    <Text as="p" tone="strong" scale="base" weight="semibold">
                      {es2(estimatedCost?.totalReasoningTokens)}
                    </Text>
                  </Stack>
                ) : null}
                {isTemporaryChat ? null : (
                  <Stack surface="panel" layout="column" gap="2">
                    <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                      <Trans id="ytTeWV" />
                    </Text>
                    <div className="font-semibold text-base text-slate-900 dark:text-white">
                      {ec2 ? formatBytes(ec2) : 0}
                    </div>
                  </Stack>
                )}
                {showCostEstimation && estimatedCost?.totalCostUSD > 0 ? (
                  <Stack surface="panel" layout="column" gap="2">
                    <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                      <Trans id="OPndva" />
                    </Text>
                    <div
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "8MKAc9",
                      })}
                      className="flex items-center gap-1 w-fit cursor-default font-semibold text-base"
                    >
                      <Text
                        as="span"
                        tone="strong"
                      >{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
                      <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
                    </div>
                  </Stack>
                ) : null}
              </Stack>
            </Stack>
            {U10 ? (
              <Stack space="2" fullWidth>
                <Text as="h2" weight="medium" className="tracking-tight">
                  <Trans id="__nm2_" />
                  <Text as="span" tone="soft" scale="sm" className="ms-1">
                    ({em2?.length})
                  </Text>
                </Text>
                <DividedColumn>
                  {em2.map((item) => (
                    <Stack
                      layout="row"
                      align="center"
                      gap="2"
                      padding="2"
                      key={item.id}
                    >
                      <ModelAndProviderIcons
                        model={item.id}
                        size="size6"
                        defaultURL={item.iconUrl}
                      />
                      <span className="flex-1 min-w-0 flex flex-wrap items-baseline gap-1">
                        <span className="break-words min-w-0">
                          {item?.title}
                        </span>
                        <Text as="span" tone="soft" scale="sm" truncate>
                          ({item?.modelID || item?.id})
                        </Text>
                      </span>
                    </Stack>
                  ))}
                </DividedColumn>
              </Stack>
            ) : null}
          </Stack>
        ) : (
          <Stack layout="column" className="gap-6">
            <Stack layout="column" gap="1">
              <h1 className="leading-6 w-full text-base font-semibold flex items-center justify-between gap-2">
                <Trans id="lLeEP7" />
              </h1>
              <Text as="p" tone="soft" scale="sm">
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
      </div>
    </section>
  );
}
