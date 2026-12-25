import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { IndentListIcon, ConversationStart } from "../../ChatPage.jsx";
import { SaleCouponButton } from "../../marketing/SaleCouponButton.jsx";
import { GiftIcon } from "../../Account.jsx";
import { RefreshIcon } from "../../ChatStorage.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { isChatFeatureEnabled, isWideViewport } from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { Trans } from "@lingui/react";
import { ProjectInfo } from "../ProjectInfo.jsx";
import { ChatTitleMenuContainer } from "../ChatTitleMenuContainer.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { IconButton } from "../../components/ui/IconButton.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
export function ChatHeader({
  chatFeatures,
  onSidebarMenuClick,
  sidebarOpen,
  currentFolder: folder,
  isChatFeatureEnabledResult: showMemories,
  findCharacterByID,
  onOpenProjectSettings,
  onCreateNewChatInFolder,
  isNewChat,
  persisted,
  chatTitle,
  setFlag,
  onDeleteChat,
  chatID,
  onOpenShareChatPopup,
  onExportChat,
  isAppDialogOpen,
  setChatTitle,
  preloadChatData,
  onEditChatTitle,
  isHeaderBusy,
  setIsHeaderBusy,
  generateChatTitle,
  messages,
  showBuyButton,
  campaign,
  setOpenBuy,
  setHasSeenPromotion,
  hasSeenPromotion,
  percentOff,
  endDateShort,
  showNavBar,
  isChatInfoOpen,
  handleToggleChatInfo,
  handleRegenerateTitleClicked,
  modelInfo: t_2,
  allowToShowCostEstimation,
  pinnedMessages,
  openPinnedMessages,
  estimatedCost,
  handleMessageSelected,
  currentUserProfile,
  selectedMultimodelIDs,
  handleShareChat,
  handleResetChat,
  handleClearContext,
  isTemporaryChat,
  setIsTemporaryChat,
  canUseTemporaryChats,
  selectMode,
  canSelectMessages,
  handleExit,
}) {
  return (
    <div className="hide-when-print z-50 bg-white/30 dark:bg-[--main-dark-color] relative">
      <div className="absolute z-50 top-0 start-0 bottom-0 flex items-center justify-center ps-2">
        {isChatFeatureEnabled("navBar", chatFeatures) ? (
          <button
            data-element-id="chat-open-sidebar-button"
            aria-label={i18n._({
              id: "OdnLE4" /* Open sidebar */,
            })}
            className={joinClassNames(
              isChatFeatureEnabled("showWorkspaceBar", chatFeatures)
                ? "inline-flex md:hidden"
                : "inline-flex",
              " justify-center items-center focus-visible:outline-blue-600 aspect-square transition-colors p-2.5 rounded-xl cursor-default z-40 w-full dark:text-white text-slate-900 dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/10 active:bg-slate-900/15",
            )}
            onClick={onSidebarMenuClick}
            onTouchEnd={onSidebarMenuClick}
          >
            <IndentListIcon
              className={joinClassNames(
                sidebarOpen ? "" : "rotate-180",
                "w-6 h-6 shrink-0",
              )}
            />
          </button>
        ) : null}
        {folder && isWideViewport() ? (
          <>
            <ProjectInfo
              folder={folder}
              showMemories={showMemories}
              showSettingsAndDetails={isChatFeatureEnabled(
                "useProjectSettings",
                chatFeatures,
              )}
              findCharacterByID={findCharacterByID}
              onEditFolderName={() => {
                if (onOpenProjectSettings) {
                  onOpenProjectSettings(folder.id);
                }
              }}
              onNewChatInFolder={() => {
                onCreateNewChatInFolder(folder);
              }}
            />
            <Text
              px="1"
              scale="base"
              className="text-slate-400 dark:text-slate-600"
            >
              /
            </Text>
          </>
        ) : null}
        {isWideViewport() && (!isNewChat || persisted) ? (
          <>
            <ChatTitleMenuContainer
              chatTitle={chatTitle}
              onEditChatTitle={() => {
                setFlag(true);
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
              open={isAppDialogOpen}
              setOpen={(open) => {
                setFlag(open);
                if (!open) {
                  setChatTitle(
                    (previousChatTitle) =>
                      preloadChatData?.chatTitle || previousChatTitle,
                  );
                }
              }}
              title={i18n._({
                id: "7ttSAw" /* Edit chat title */,
              })}
              showCloseButton={false}
            >
              <Column
                as="form"
                data-element-id="chat-edit-title-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  setFlag(false);
                  onEditChatTitle?.(chatID, chatTitle);
                }}
                mt="4"
                gap="4"
              >
                <Row gap="2">
                  <Field
                    data-element-id="chat-edit-title-input"
                    dir="auto"
                    autoFocus={true}
                    type="text"
                    value={chatTitle}
                    onChange={(event) => setChatTitle(event.target.value)}
                    disabled={isHeaderBusy}
                    variant="insetSelect"
                    rounded="xl"
                    layout="plain"
                    padding="x3"
                    fullWidth
                    text="base"
                    className="dark:disabled:bg-white/5 h-full py-3"
                  />
                  <IconButton
                    data-element-id="chat-edit-title-regenerate-button"
                    type="button"
                    aria-label={i18n._({
                      id: "X6WaFo" /* Regenerate title */,
                    })}
                    onClick={async (event) => {
                      event.preventDefault();
                      setIsHeaderBusy(true);
                      try {
                        const chatTitle = await generateChatTitle(messages);
                        if (chatTitle) {
                          setChatTitle(chatTitle);
                        }
                      } catch (error) {
                        console.error("Error regenerating title:", error);
                        toast.error(
                          i18n._({
                            id: "9mDtZ6" /* Failed to regenerate title. */,
                          }),
                        );
                      } finally {
                        setIsHeaderBusy(false);
                      }
                    }}
                    disabled={isHeaderBusy}
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "X6WaFo" /* Regenerate title */,
                    })}
                    className="disabled:bg-transparent disabled:animate-spin disabled:opacity-50 disabled:cursor-not-allowed"
                    box="square"
                    rounded="lg"
                    extraClassName="hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15"
                    transition="colors"
                    layout="rowCenter"
                    gap="1.5"
                  >
                    <RefreshIcon className="w-5 h-5" />
                  </IconButton>
                </Row>
                <CenteredRow gap="2">
                  <ThemedButton
                    data-element-id="chat-edit-title-save-button"
                    type="submit"
                    disabled={isHeaderBusy}
                  >
                    <Trans id="tfDRzk" /* Save */ />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="chat-edit-title-cancel-button"
                    theme="white"
                    onClick={() => {
                      setFlag(false);
                      setChatTitle(
                        (previousChatTitle) =>
                          preloadChatData?.chatTitle || previousChatTitle,
                      );
                    }}
                    disabled={isHeaderBusy}
                  >
                    <Trans id="dEgA5A" /* Cancel */ />
                  </ThemedButton>
                </CenteredRow>
              </Column>
            </AppDialog>
          </>
        ) : null}
      </div>
      {showBuyButton ? (
        <div className="absolute end-2 top-2 bottom-0 flex items-center justify-center z-40">
          <button
            data-element-id="chat-buy-license-button"
            type="button"
            id="nav-buy-button"
            className={joinClassNames(
              campaign
                ? "border border-pink-300/70 bg-gradient-to-r from-pink-500 to-red-600"
                : "border border-red-300/70 bg-gradient-to-r from-red-600 via-rose-600 to-orange-500",
              "group relative isolate h-11 sm:h-12 overflow-hidden rounded-2xl ps-1.5 pe-2.5 sm:ps-2 sm:pe-3 text-white shadow-lg shadow-red-500/25 transition-all hover:-translate-y-0.5 hover:shadow-red-500/35 active:translate-y-0 active:shadow-red-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 inline-flex items-center justify-center gap-1.5",
            )}
            onClick={() => {
              setOpenBuy(true);
              setHasSeenPromotion(true);
            }}
          >
            <span
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              aria-hidden="true"
            />
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <GiftIcon className="h-5 w-5" aria-hidden="true" />
              {hasSeenPromotion ? null : (
                <span
                  className="absolute inset-0 animate-ping rounded-xl bg-white/35"
                  aria-hidden="true"
                />
              )}
            </span>
            {campaign ? (
              <span className="relative flex flex-col items-start justify-center text-start leading-none">
                <Text
                  nowrap
                  scale="xs"
                  className="sm:text-sm"
                  weight="bold"
                  extraClassName="leading-3 sm:leading-4"
                >
                  <SaleCouponButton campaign={campaign} />
                </Text>
                <Text
                  mt="0.5"
                  hidden
                  nowrap
                  className="text-[11px]"
                  weight="semibold"
                  extraClassName="uppercase text-white/85 sm:block"
                >
                  <Trans
                    id="rhBYAY"
                    /* {percentOff}% off · Ends {endDateShort} */ values={{
                      percentOff,
                      endDateShort,
                    }}
                  />
                </Text>
                <span className="mt-0.5 whitespace-nowrap text-[10px] font-semibold uppercase text-white/85 sm:hidden">
                  <Trans
                    id="Z2PtAw"
                    /* Ends {endDateShort} */ values={{
                      endDateShort,
                    }}
                  />
                </span>
              </span>
            ) : (
              <span className="relative flex flex-col items-start justify-center text-start leading-none">
                <Text
                  hidden
                  className="sm:block"
                  scale="sm"
                  weight="bold"
                  extraClassName="leading-4"
                >
                  <Trans id="kVsn23" /* Buy a license */ />
                </Text>
                <Text scale="xs" weight="bold" className="leading-3 sm:hidden">
                  <Trans id="bKEbYm" /* Buy now */ />
                </Text>
                <span className="mt-0.5 hidden text-[11px] font-semibold uppercase text-white/85 sm:block">
                  <Trans id="PLtu8V" /* 50% OFF this week */ />
                </span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase text-white/85 sm:hidden">
                  <Trans id="m-_qiC" /* 50% OFF */ />
                </span>
              </span>
            )}
          </button>
        </div>
      ) : null}
      {showNavBar ? (
        <ConversationStart
          isChatInfoOpen={isChatInfoOpen}
          onToggleChatInfo={handleToggleChatInfo}
          onRegenerateTitleClicked={handleRegenerateTitleClicked}
          modelInfo={t_2}
          showCostEstimation={allowToShowCostEstimation}
          messages={messages}
          pinnedMessages={pinnedMessages}
          onOpenPinnedMessages={openPinnedMessages}
          showBuyButton={showBuyButton}
          hasSaleBuyButton={!!campaign}
          estimatedCost={estimatedCost}
          onMessageSelected={handleMessageSelected}
          chatTitle={chatTitle}
          userProfilePicURL={currentUserProfile?.picURL}
          selectedMultimodelIDs={selectedMultimodelIDs}
          onShareChat={handleShareChat}
          onResetChat={handleResetChat}
          onClearContext={handleClearContext}
          isTemporaryChat={isTemporaryChat}
          setIsTemporaryChat={setIsTemporaryChat}
          showTemporaryChatToggle={canUseTemporaryChats}
          persisted={persisted}
          currentFolder={folder}
          selectMode={selectMode}
          onToggleSelectMode={canSelectMessages ? handleExit : undefined}
        />
      ) : null}
    </div>
  );
}
