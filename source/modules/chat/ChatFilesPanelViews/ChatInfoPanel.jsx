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
import { ChatInfoPanel } from "../../components/layout/ChatInfoPanel.jsx";
import { ChatInfoCloseButton } from "../../components/buttons/ChatInfoCloseButton.jsx";
import { InfoCard } from "../../components/surfaces/Cards.jsx";
import {
  MutedInlineParagraph,
  MutedSmallParagraph,
} from "../../components/text/Muted.jsx";
import { StrongParagraph } from "../../components/text/Headings.jsx";
import { DividedColumn } from "../../components/surfaces/Divider.jsx";
import { Column1, Column2 } from "../../components/layout/Column.jsx";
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
    <ChatInfoPanel
      aria-label={CoreI18n._({
        id: "B8fJxx",
      })}
    >
      <div className="shrink-0 flex items-center gap-2 px-4 pt-2">
        <TabBar
          data-element-id="chat-info-tab-list"
          tabList={el}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          className="min-w-0 flex-1"
        />
        <ChatInfoCloseButton
          type="button"
          onClick={onClose}
          aria-label={CoreI18n._({
            id: "mO95sp",
          })}
        >
          <CloseIcon className="h-5 w-5" />
        </ChatInfoCloseButton>
      </div>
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
          <div className="flex items-start justify-center gap-8 flex-col">
            <div className="flex flex-col gap-2 text-sm">
              <ChatTitleRegeneration
                chatTitle={chatTitle}
                onRegenerateTitleClicked={onRegenerateTitleClicked}
                containerClassName="leading-6 text-base font-semibold flex items-center gap-2"
              />
              {currentFolder ? (
                <div className="text-sm flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
                  <span>
                    <Trans id="kNqMMd" />:
                  </span>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {localizeExamplesFolderTitle(currentFolder)}
                  </p>
                </div>
              ) : null}
              {U10 ? (
                <div className="text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                  <span>
                    <Trans id="YeUQpx" />:
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {new Date(U10).toLocaleString()}
                  </span>
                </div>
              ) : null}
              {lastAssistantMessage?.createdAt ? (
                <div className="text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                  <span className="min-w-[71px]">
                    <Trans id="JGvwnU" />:
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {new Date(lastAssistantMessage?.createdAt).toLocaleString()}
                  </span>
                </div>
              ) : null}
              {selectedMultimodelIDs.length > 1 ? null : (
                <div className="text-sm flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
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
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      ({currentContextLengthPercent}%)
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="w-full space-y-2">
              <h2 className="tracking-tight font-medium">
                <Trans id="2NbyY_" />
              </h2>
              <div className="grid grid-cols-2 gap-2">
                <InfoCard>
                  <MutedInlineParagraph>
                    <Trans id="X4STYl" />
                  </MutedInlineParagraph>
                  <StrongParagraph>
                    {
                      (ex2 || []).filter((item) => "system" !== item.role)
                        .length
                    }
                  </StrongParagraph>
                </InfoCard>
                <InfoCard>
                  <MutedInlineParagraph>
                    <Trans id="vXYLWC" />
                  </MutedInlineParagraph>
                  <StrongParagraph>
                    {es2(B10)}{" "}
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      <Trans id="RMz1kh" />
                    </span>
                  </StrongParagraph>
                </InfoCard>
                <InfoCard>
                  <MutedInlineParagraph>
                    <Trans id="22YcmH" />
                  </MutedInlineParagraph>
                  {estimatedCost?.totalCachedTokens ? (
                    <StrongParagraph>
                      {es2(estimatedCost?.totalCachedTokens)}
                    </StrongParagraph>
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
                </InfoCard>
                {estimatedCost?.totalReasoningTokens ? (
                  <InfoCard>
                    <MutedInlineParagraph>
                      <Trans id="uv692r" />
                    </MutedInlineParagraph>
                    <StrongParagraph>
                      {es2(estimatedCost?.totalReasoningTokens)}
                    </StrongParagraph>
                  </InfoCard>
                ) : null}
                {isTemporaryChat ? null : (
                  <InfoCard>
                    <MutedInlineParagraph>
                      <Trans id="ytTeWV" />
                    </MutedInlineParagraph>
                    <div className="font-semibold text-base text-slate-900 dark:text-white">
                      {ec2 ? formatBytes(ec2) : 0}
                    </div>
                  </InfoCard>
                )}
                {showCostEstimation && estimatedCost?.totalCostUSD > 0 ? (
                  <InfoCard>
                    <MutedInlineParagraph>
                      <Trans id="OPndva" />
                    </MutedInlineParagraph>
                    <div
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "8MKAc9",
                      })}
                      className="flex items-center gap-1 w-fit cursor-default font-semibold text-base"
                    >
                      <span className="text-slate-900 dark:text-white">{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</span>
                      <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
                    </div>
                  </InfoCard>
                ) : null}
              </div>
            </div>
            {U10 ? (
              <div className="w-full space-y-2">
                <h2 className="tracking-tight font-medium">
                  <Trans id="__nm2_" />
                  <span className="ms-1 text-sm text-slate-500 dark:text-slate-400">
                    ({em2?.length})
                  </span>
                </h2>
                <DividedColumn>
                  {em2.map((item) => (
                    <div className="p-2 gap-2 flex items-center" key={item.id}>
                      <ModelAndProviderIcons
                        model={item.id}
                        size="size6"
                        defaultURL={item.iconUrl}
                      />
                      <span className="flex-1 min-w-0 flex flex-wrap items-baseline gap-1">
                        <span className="break-words min-w-0">
                          {item?.title}
                        </span>
                        <span className="text-sm text-slate-500 dark:text-slate-400 truncate">
                          ({item?.modelID || item?.id})
                        </span>
                      </span>
                    </div>
                  ))}
                </DividedColumn>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex gap-6 flex-col">
            <Column1>
              <h1 className="leading-6 w-full text-base font-semibold flex items-center justify-between gap-2">
                <Trans id="lLeEP7" />
              </h1>
              <MutedSmallParagraph>
                <Trans id="nPWFGn" />
              </MutedSmallParagraph>
            </Column1>
            <Column2>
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
            </Column2>
          </div>
        )}
      </div>
    </ChatInfoPanel>
  );
}
