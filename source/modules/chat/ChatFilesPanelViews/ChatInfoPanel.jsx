import { ConfigurableToggleSwitch } from "../../ui/ConfigurableToggleSwitch.jsx";
import { AlertCircleIcon } from "../../icons/AlertCircleIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { ChatSnapshotsListView } from "../ChatFilesPanelParts/ChatSnapshotsListView.jsx";
import { ChatFileActions } from "../ChatFilesPanelParts/ChatFileActions.jsx";
export function renderChatInfoPanel({
  LinguiCore,
  TabBarApi,
  el,
  selectedTab,
  setSelectedTab,
  onClose,
  CloseIconApi,
  chatID,
  onRequestCloudLogin,
  onViewSnapshot,
  attachments,
  internalDataSize,
  downloading,
  eu,
  onDeleteAttachment,
  ChatStorageSection6,
  messages,
  AttachmentReferenceResolverApi,
  onMessageSelected,
  ReactHotToast,
  i18n,
  ChatTitleRegenerationApi,
  chatTitle,
  onRegenerateTitleClicked,
  currentFolder,
  LinguiReact,
  ExamplesFolderLocalizationApi,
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
  AlertCircleIconApi,
  isTemporaryChat,
  ec,
  ChatUtilitiesApi,
  showCostEstimation,
  em,
  ModelAndProviderIconsApi,
  ConfigurableToggleSwitchApi,
  setShowContextLengthIndicator,
  showNextMessageContentTokens,
  setShowNextMessageContentTokens,
  enabled,
  setEnabled
}) {
  return <section data-element-id={"chat-info-panel"} aria-label={LinguiCore.f._({
    id: "B8fJxx"
  })} className={"flex h-full min-h-0 flex-col text-slate-900 dark:text-white"}>
        {[<div className={"shrink-0 flex items-center gap-2 px-4 pt-2"}>
            {[<TabBar data-element-id={"chat-info-tab-list"} tabList={el} selectedTab={selectedTab} setSelectedTab={setSelectedTab} className={"min-w-0 flex-1"} />, <button data-element-id={"chat-info-close-button"} type={"button"} onClick={onClose} aria-label={LinguiCore.f._({
        id: "mO95sp"
      })} className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10"}>
                {<CloseIcon className={"h-5 w-5"} />}
              </button>]}
          </div>, <div className={"min-h-0 flex-1 overflow-y-auto custom-scrollbar p-4"}>
            {"history" === selectedTab.id ? <ChatSnapshotsListView chatID={chatID} onRequestCloudLogin={onRequestCloudLogin ? () => {
        onClose(), setTimeout(() => {
          onRequestCloudLogin();
        }, 300);
      } : null} onViewSnapshot={onViewSnapshot} /> : "files" === selectedTab.id ? <ChatFileActions attachments={attachments} internalDataSize={internalDataSize} downloading={downloading} onDownload={eu} onDelete={onDeleteAttachment} onOpenMessage={e => {
        let t,
          a = e.messageUUID || (t = e.attachmentID, (0, ChatStorageSection6.q)({
            messages
          }).find(({
            message
          }) => [message.content, message.pluginResponse?.data?.cards, message.pluginResponse?.files, ...(message.threads || []).map(e => e.userMessageContent)].some(e => Array.isArray(e) && e.some(e => e?.type === AttachmentReferenceResolverApi.U && e.id === t)))?.message.uuid);
        a ? onMessageSelected && (onMessageSelected(a), onClose()) : (0, ReactHotToast.c)(i18n._(LinguiCore.f._({
          id: "I46Frm"
        })));
      }} /> : "about-this-chat" === selectedTab.id ? <div className={"flex items-start justify-center gap-8 flex-col"}>
                {[<div className={"flex flex-col gap-2 text-sm"}>
                    {[<ChatTitleRegenerationApi.f chatTitle={chatTitle} onRegenerateTitleClicked={onRegenerateTitleClicked} containerClassName={"leading-6 text-base font-semibold flex items-center gap-2"} />, currentFolder ? <div className={"text-sm flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400"}>
                          {[<span>{[<LinguiReact.O id={"kNqMMd"} />, ":"]}</span>, <p className={"font-medium text-slate-900 dark:text-white"}>
                              {(0, ExamplesFolderLocalizationApi.b)(currentFolder)}
                            </p>]}
                        </div> : null, U ? <div className={"text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2"}>
                          {[<span>{[<LinguiReact.O id={"YeUQpx"} />, ":"]}</span>, <span className={"font-medium text-slate-900 dark:text-white"}>
                              {new Date(U).toLocaleString()}
                            </span>]}
                        </div> : null, lastAssistantMessage?.createdAt ? <div className={"text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2"}>
                          {[<span className={"min-w-[71px]"}>
                              {[<LinguiReact.O id={"JGvwnU"} />, ":"]}
                            </span>, <span className={"font-medium text-slate-900 dark:text-white"}>
                              {new Date(lastAssistantMessage?.createdAt).toLocaleString()}
                            </span>]}
                        </div> : null, selectedMultimodelIDs.length > 1 ? null : <div className={"text-sm flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400"}>
                          {[<p>{[<LinguiReact.O id={"Xi_nPV"} />, ":"]}</p>, <div className={"text-slate-900 dark:text-white flex items-center gap-1 font-medium"}>
                              {[<div style={showContextLengthIndicator ? {
                backgroundImage: contextLengthImage
              } : void 0} className={"rounded-full p-1 bg-slate-300 w-4 h-4 flex items-center justify-center"} />, <LinguiReact.O id={"BnhXW8"} values={{
                currentContextLength
              }} />, <span className={"text-xs font-normal text-slate-500 dark:text-slate-400"}>
                                  {["(", currentContextLengthPercent, "%)"]}
                                </span>]}
                            </div>]}
                        </div>]}
                  </div>, <div className={"w-full space-y-2"}>
                    {[<h2 className={"tracking-tight font-medium"}>
                        {<LinguiReact.O id={"2NbyY_"} />}
                      </h2>, <div className={"grid grid-cols-2 gap-2"}>
                        {[<div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                            {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                                {<LinguiReact.O id={"X4STYl"} />}
                              </p>, <p className={"text-slate-900 dark:text-white font-semibold text-base"}>
                                {(ex || []).filter(e => "system" !== e.role).length}
                              </p>]}
                          </div>, <div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                            {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                                {<LinguiReact.O id={"vXYLWC"} />}
                              </p>, <p className={"text-slate-900 dark:text-white font-semibold text-base"}>
                                {[es(B), " ", <span className={"text-xs font-normal text-slate-500 dark:text-slate-400"}>
                                    {<LinguiReact.O id={"RMz1kh"} />}
                                  </span>]}
                              </p>]}
                          </div>, <div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                            {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                                {<LinguiReact.O id={"22YcmH"} />}
                              </p>, estimatedCost?.totalCachedTokens ? <p className={"text-slate-900 dark:text-white font-semibold text-base"}>
                                  {es(estimatedCost?.totalCachedTokens)}
                                </p> : modelInfo.promptCachingSupported ? promptCachingEnabled ? <div data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
                id: "V-yWeE"
              })} className={"w-fit cursor-default flex items-center justify-start gap-1 text-slate-500 dark:text-slate-400"}>
                                    {[<LinguiReact.O id={"NoNwIX"} />, <AlertCircleIcon className={"sm:inline-block hidden w-4 h-4 shrink-0"} />]}
                                  </div> : <div data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
                id: "offBHa"
              })} className={"w-fit cursor-default font-semibold text-base flex items-center justify-start gap-1 text-slate-500 dark:text-slate-400"}>
                                    {["0", <AlertCircleIcon className={"sm:inline-block hidden w-4 h-4 shrink-0"} />]}
                                  </div> : <div data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
                id: "WoAd6M"
              })} className={"w-fit cursor-default font-semibold text-base flex items-center justify-start gap-1 text-slate-500 dark:text-slate-400"}>
                                  {["0", <AlertCircleIcon className={"sm:inline-block hidden w-3.5 h-3.5 shrink-0"} />]}
                                </div>]}
                          </div>, estimatedCost?.totalReasoningTokens ? <div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                              {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                                  {<LinguiReact.O id={"uv692r"} />}
                                </p>, <p className={"text-slate-900 dark:text-white font-semibold text-base"}>
                                  {es(estimatedCost?.totalReasoningTokens)}
                                </p>]}
                            </div> : null, isTemporaryChat ? null : <div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                              {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                                  {<LinguiReact.O id={"ytTeWV"} />}
                                </p>, <div className={"font-semibold text-base text-slate-900 dark:text-white"}>
                                  {ec ? (0, ChatUtilitiesApi.formatBytes)(ec) : 0}
                                </div>]}
                            </div>, showCostEstimation && estimatedCost?.totalCostUSD > 0 ? <div className={"gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"}>
                              {[<p className={"text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1"}>
                                  {<LinguiReact.O id={"OPndva"} />}
                                </p>, <div data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
                id: "8MKAc9"
              })} className={"flex items-center gap-1 w-fit cursor-default font-semibold text-base"}>
                                  {[<span className={"text-slate-900 dark:text-white"}>{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</span>, <AlertCircleIcon className={"sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400"} />]}
                                </div>]}
                            </div> : null]}
                      </div>]}
                  </div>, U ? <div className={"w-full space-y-2"}>
                      {[<h2 className={"tracking-tight font-medium"}>
                          {[<LinguiReact.O id={"__nm2_"} />, <span className={"ms-1 text-sm text-slate-500 dark:text-slate-400"}>
                              {["(", em?.length, ")"]}
                            </span>]}
                        </h2>, <div className={"flex flex-col divide-y divide-slate-900/5 dark:divide-white/5"}>
                          {em.map(e => <div className={"p-2 gap-2 flex items-center"} key={e.id}>
                              {[<ModelAndProviderIconsApi.f model={e.id} size={"size6"} defaultURL={e.iconUrl} />, <span className={"flex-1 min-w-0 flex flex-wrap items-baseline gap-1"}>
                                  {[<span className={"break-words min-w-0"}>
                                      {e?.title}
                                    </span>, <span className={"text-sm text-slate-500 dark:text-slate-400 truncate"}>
                                      {["(", e?.modelID || e?.id, ")"]}
                                    </span>]}
                                </span>]}
                            </div>)}
                        </div>]}
                    </div> : null]}
              </div> : <div className={"flex gap-6 flex-col"}>
                {[<div className={"flex flex-col gap-1"}>
                    {[<h1 className={"leading-6 w-full text-base font-semibold flex items-center justify-between gap-2"}>
                        {<LinguiReact.O id={"lLeEP7"} />}
                      </h1>, <p className={"text-sm text-slate-500 dark:text-slate-400"}>
                        {<LinguiReact.O id={"nPWFGn"} />}
                      </p>]}
                  </div>, <div className={"flex flex-col gap-2"}>
                    {[<ConfigurableToggleSwitch data-element-id={"chat-info-context-indicator-toggle"} label={LinguiCore.f._({
            id: "fIMicu"
          })} labelOrder={"last"} enabled={showContextLengthIndicator} setEnabled={setShowContextLengthIndicator} />, <ConfigurableToggleSwitch data-element-id={"chat-info-estimated-tokens-toggle"} label={LinguiCore.f._({
            id: "qsNpLL"
          })} labelOrder={"last"} enabled={showNextMessageContentTokens} setEnabled={setShowNextMessageContentTokens} />, showCostEstimation ? <ConfigurableToggleSwitch data-element-id={"chat-info-estimated-cost-toggle"} label={LinguiCore.f._({
            id: "-D3tJl"
          })} labelOrder={"last"} enabled={enabled} setEnabled={setEnabled} /> : null]}
                  </div>]}
              </div>}
          </div>]}
      </section>;
}
