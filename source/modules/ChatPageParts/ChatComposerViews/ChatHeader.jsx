import { ThemedButton } from "../../ui/ThemedButton.jsx";
import {
  joinClassNames4,
  MirrorInRtlWidthView,
  ConversationStart,
} from "../../ChatPage.jsx";
import { SaleCouponButton } from "../../marketing/SaleCouponButton.jsx";
import { GiftIcon } from "../../Account.jsx";
import { RefreshIcon } from "../../ChatStorage.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { isChatFeatureEnabled, isWideViewport } from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ProjectInfo } from "../ProjectInfo.jsx";
import { ChatTitleMenuContainerView } from "../ChatTitleMenuContainerView.jsx";
export function renderChatHeader({
  chatFeatures,
  onSidebarMenuClick,
  sidebarOpen,
  e8,
  i6,
  tc,
  onOpenProjectSettings,
  onCreateNewChatInFolder,
  e3,
  persisted,
  chatTitle,
  eQ,
  onDeleteChat,
  chatID,
  onOpenShareChatPopup,
  onExportChat,
  eX,
  setChatTitle,
  preloadChatData,
  onEditChatTitle,
  e2,
  e5,
  oe,
  messages,
  showBuyButton,
  eS,
  setOpenBuy,
  ag,
  af,
  percentOff,
  endDateShort,
  showNavBar,
  ny,
  nk,
  dV,
  t_,
  allowToShowCostEstimation,
  dK,
  d$,
  estimatedCost,
  dG,
  st,
  selectedMultimodelIDs,
  dY,
  dn,
  or,
  isTemporaryChat,
  dZ,
  ni,
  selectMode,
  iA,
  dm,
}) {
  return (
    <div className="hide-when-print z-50 bg-white/30 dark:bg-[--main-dark-color] relative">
      <div className="absolute z-50 top-0 start-0 bottom-0 flex items-center justify-center ps-2">
        {isChatFeatureEnabled("navBar", chatFeatures) ? (
          <button
            data-element-id="chat-open-sidebar-button"
            aria-label={i18n._({
              id: "OdnLE4",
            })}
            className={joinClassNames4(
              isChatFeatureEnabled("showWorkspaceBar", chatFeatures)
                ? "inline-flex md:hidden"
                : "inline-flex",
              " justify-center items-center focus-visible:outline-blue-600 aspect-square transition-colors p-2.5 rounded-xl cursor-default z-40 w-full dark:text-white text-slate-900 dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/10 active:bg-slate-900/15",
            )}
            onClick={onSidebarMenuClick}
            onTouchEnd={onSidebarMenuClick}
          >
            <MirrorInRtlWidthView
              className={joinClassNames4(
                sidebarOpen ? "" : "rotate-180",
                "w-6 h-6 shrink-0",
              )}
            />
          </button>
        ) : null}
        {e8 && isWideViewport() ? (
          <ReactJsxRuntime.Fragment>
            <ProjectInfo
              folder={e8}
              showMemories={i6}
              showSettingsAndDetails={isChatFeatureEnabled(
                "useProjectSettings",
                chatFeatures,
              )}
              findCharacterByID={tc}
              onEditFolderName={() => {
                onOpenProjectSettings && onOpenProjectSettings(e8.id);
              }}
              onNewChatInFolder={() => {
                onCreateNewChatInFolder(e8);
              }}
            />
            <span className="px-1 text-base text-slate-400 dark:text-slate-600">
              /
            </span>
          </ReactJsxRuntime.Fragment>
        ) : null}
        {isWideViewport() && (!e3 || persisted) ? (
          <ReactJsxRuntime.Fragment>
            <ChatTitleMenuContainerView
              chatTitle={chatTitle}
              onEditChatTitle={() => {
                eQ(true);
              }}
              onDeleteChat={() => {
                onDeleteChat?.([chatID]);
              }}
              onShareChat={() => {
                onOpenShareChatPopup?.(chatID);
              }}
              onExportChat={() => {
                onExportChat?.(chatID);
              }}
            />
            <AppDialog
              data-element-id="chat-edit-title-dialog"
              wide={true}
              open={eX}
              setOpen={(e) => {
                eQ(e);
                e || setChatTitle((e) => preloadChatData?.chatTitle || e);
              }}
              title={i18n._({
                id: "7ttSAw",
              })}
              showCloseButton={false}
            >
              <form
                data-element-id="chat-edit-title-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  eQ(false);
                  onEditChatTitle?.(chatID, chatTitle);
                }}
                className="mt-4 flex flex-col gap-4"
              >
                <div className="flex items-center gap-2">
                  <input
                    data-element-id="chat-edit-title-input"
                    dir="auto"
                    autoFocus={true}
                    type="text"
                    value={chatTitle}
                    onChange={(e) => setChatTitle(e.target.value)}
                    disabled={e2}
                    className="disabled:cursor-default disabled:bg-gray-200 dark:disabled:bg-white/5 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl py-3"
                  />
                  <button
                    data-element-id="chat-edit-title-regenerate-button"
                    type="button"
                    aria-label={i18n._({
                      id: "X6WaFo",
                    })}
                    onClick={async (e) => {
                      e.preventDefault();
                      e5(true);
                      try {
                        let e = await oe(messages);
                        e && setChatTitle(e);
                      } catch (error) {
                        console.error("Error regenerating title:", error);
                        toast.error(
                          i18n._({
                            id: "9mDtZ6",
                          }),
                        );
                      } finally {
                        e5(false);
                      }
                    }}
                    disabled={e2}
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "X6WaFo",
                    })}
                    className="disabled:bg-transparent disabled:animate-spin disabled:opacity-50 disabled:cursor-not-allowed p-2 aspect-square rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <RefreshIcon className="w-5 h-5" />
                  </button>
                </div>
                <div className="gap-2 flex items-center justify-center">
                  <ThemedButton
                    data-element-id="chat-edit-title-save-button"
                    type="submit"
                    disabled={e2}
                  >
                    <Trans id="tfDRzk" />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="chat-edit-title-cancel-button"
                    theme="white"
                    onClick={() => {
                      eQ(false);
                      setChatTitle((e) => preloadChatData?.chatTitle || e);
                    }}
                    disabled={e2}
                  >
                    <Trans id="dEgA5A" />
                  </ThemedButton>
                </div>
              </form>
            </AppDialog>
          </ReactJsxRuntime.Fragment>
        ) : null}
      </div>
      {showBuyButton ? (
        <div className="absolute end-2 top-2 bottom-0 flex items-center justify-center z-40">
          <button
            data-element-id="chat-buy-license-button"
            type="button"
            id="nav-buy-button"
            className={joinClassNames4(
              eS
                ? "border border-pink-300/70 bg-gradient-to-r from-pink-500 to-red-600"
                : "border border-red-300/70 bg-gradient-to-r from-red-600 via-rose-600 to-orange-500",
              "group relative isolate h-11 sm:h-12 overflow-hidden rounded-2xl ps-1.5 pe-2.5 sm:ps-2 sm:pe-3 text-white shadow-lg shadow-red-500/25 transition-all hover:-translate-y-0.5 hover:shadow-red-500/35 active:translate-y-0 active:shadow-red-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 inline-flex items-center justify-center gap-1.5",
            )}
            onClick={() => {
              setOpenBuy(true);
              ag(true);
            }}
          >
            <span
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              aria-hidden="true"
            />
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <GiftIcon className="h-5 w-5" aria-hidden="true" />
              {af ? null : (
                <span
                  className="absolute inset-0 animate-ping rounded-xl bg-white/35"
                  aria-hidden="true"
                />
              )}
            </span>
            {eS ? (
              <span className="relative flex flex-col items-start justify-center text-start leading-none">
                <span className="whitespace-nowrap text-xs sm:text-sm font-bold leading-3 sm:leading-4">
                  <SaleCouponButton campaign={eS} />
                </span>
                <span className="mt-0.5 hidden whitespace-nowrap text-[11px] font-semibold uppercase text-white/85 sm:block">
                  <Trans
                    id="rhBYAY"
                    values={{
                      percentOff,
                      endDateShort,
                    }}
                  />
                </span>
                <span className="mt-0.5 whitespace-nowrap text-[10px] font-semibold uppercase text-white/85 sm:hidden">
                  <Trans
                    id="Z2PtAw"
                    values={{
                      endDateShort,
                    }}
                  />
                </span>
              </span>
            ) : (
              <span className="relative flex flex-col items-start justify-center text-start leading-none">
                <span className="hidden sm:block text-sm font-bold leading-4">
                  <Trans id="kVsn23" />
                </span>
                <span className="text-xs font-bold leading-3 sm:hidden">
                  <Trans id="bKEbYm" />
                </span>
                <span className="mt-0.5 hidden text-[11px] font-semibold uppercase text-white/85 sm:block">
                  <Trans id="PLtu8V" />
                </span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase text-white/85 sm:hidden">
                  <Trans id="m-_qiC" />
                </span>
              </span>
            )}
          </button>
        </div>
      ) : null}
      {showNavBar ? (
        <ConversationStart
          isChatInfoOpen={ny}
          onToggleChatInfo={nk}
          onRegenerateTitleClicked={dV}
          modelInfo={t_}
          showCostEstimation={allowToShowCostEstimation}
          messages={messages}
          pinnedMessages={dK}
          onOpenPinnedMessages={d$}
          showBuyButton={showBuyButton}
          hasSaleBuyButton={!!eS}
          estimatedCost={estimatedCost}
          onMessageSelected={dG}
          chatTitle={chatTitle}
          userProfilePicURL={st?.picURL}
          selectedMultimodelIDs={selectedMultimodelIDs}
          onShareChat={dY}
          onResetChat={dn}
          onClearContext={or}
          isTemporaryChat={isTemporaryChat}
          setIsTemporaryChat={dZ}
          showTemporaryChatToggle={ni}
          persisted={persisted}
          currentFolder={e8}
          selectMode={selectMode}
          onToggleSelectMode={iA ? dm : void 0}
        />
      ) : null}
    </div>
  );
}
