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
  eu,
  onDeleteAttachment,
  messages,
  onMessageSelected,
  i18n,
  chatTitle,
  onRegenerateTitleClicked,
  currentFolder,
  U,
  lastAssistantMessage,
  selectedMultimodelIDs,
  showContextLengthIndicator,
  contextLengthImage,
  currentContextLength,
  currentContextLengthPercent,
  ex,
  es,
  B,
  estimatedCost,
  modelInfo,
  promptCachingEnabled,
  isTemporaryChat,
  ec,
  showCostEstimation,
  em,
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
      <div className="shrink-0 flex items-center gap-2 px-4 pt-2">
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
            onDownload={eu}
            onDelete={onDeleteAttachment}
            onOpenMessage={(e) => {
              let t,
                a =
                  e.messageUUID ||
                  ((t = e.attachmentID),
                  listMessageEntries({
                    messages,
                  }).find(({ message }) =>
                    [
                      message.content,
                      message.pluginResponse?.data?.cards,
                      message.pluginResponse?.files,
                      ...(message.threads || []).map(
                        (e) => e.userMessageContent,
                      ),
                    ].some(
                      (e) =>
                        Array.isArray(e) &&
                        e.some(
                          (e) => e?.type === ATTACHMENT_REF_TYPE && e.id === t,
                        ),
                    ),
                  )?.message.uuid);
              if (a) {
                if (onMessageSelected) {
                  onMessageSelected(a);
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
              {U ? (
                <div className="text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                  <span>
                    <Trans id="YeUQpx" />:
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {new Date(U).toLocaleString()}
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
                <div className="gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl">
                  <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Trans id="X4STYl" />
                  </p>
                  <p className="text-slate-900 dark:text-white font-semibold text-base">
                    {(ex || []).filter((e) => "system" !== e.role).length}
                  </p>
                </div>
                <div className="gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl">
                  <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Trans id="vXYLWC" />
                  </p>
                  <p className="text-slate-900 dark:text-white font-semibold text-base">
                    {es(B)}{" "}
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      <Trans id="RMz1kh" />
                    </span>
                  </p>
                </div>
                <div className="gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl">
                  <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Trans id="22YcmH" />
                  </p>
                  {estimatedCost?.totalCachedTokens ? (
                    <p className="text-slate-900 dark:text-white font-semibold text-base">
                      {es(estimatedCost?.totalCachedTokens)}
                    </p>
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
                </div>
                {estimatedCost?.totalReasoningTokens ? (
                  <div className="gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl">
                    <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Trans id="uv692r" />
                    </p>
                    <p className="text-slate-900 dark:text-white font-semibold text-base">
                      {es(estimatedCost?.totalReasoningTokens)}
                    </p>
                  </div>
                ) : null}
                {isTemporaryChat ? null : (
                  <div className="gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl">
                    <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Trans id="ytTeWV" />
                    </p>
                    <div className="font-semibold text-base text-slate-900 dark:text-white">
                      {ec ? formatBytes(ec) : 0}
                    </div>
                  </div>
                )}
                {showCostEstimation && estimatedCost?.totalCostUSD > 0 ? (
                  <div className="gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl">
                    <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Trans id="OPndva" />
                    </p>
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
                  </div>
                ) : null}
              </div>
            </div>
            {U ? (
              <div className="w-full space-y-2">
                <h2 className="tracking-tight font-medium">
                  <Trans id="__nm2_" />
                  <span className="ms-1 text-sm text-slate-500 dark:text-slate-400">
                    ({em?.length})
                  </span>
                </h2>
                <div className="flex flex-col divide-y divide-slate-900/5 dark:divide-white/5">
                  {em.map((e) => (
                    <div className="p-2 gap-2 flex items-center" key={e.id}>
                      <ModelAndProviderIcons
                        model={e.id}
                        size="size6"
                        defaultURL={e.iconUrl}
                      />
                      <span className="flex-1 min-w-0 flex flex-wrap items-baseline gap-1">
                        <span className="break-words min-w-0">{e?.title}</span>
                        <span className="text-sm text-slate-500 dark:text-slate-400 truncate">
                          ({e?.modelID || e?.id})
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex gap-6 flex-col">
            <div className="flex flex-col gap-1">
              <h1 className="leading-6 w-full text-base font-semibold flex items-center justify-between gap-2">
                <Trans id="lLeEP7" />
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                <Trans id="nPWFGn" />
              </p>
            </div>
            <div className="flex flex-col gap-2">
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
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
