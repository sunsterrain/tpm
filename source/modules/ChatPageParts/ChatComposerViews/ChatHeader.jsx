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
import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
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
    <Box
      position="relative"
      layer="50"
      noPrint
      className="bg-white/30 dark:bg-[--main-dark-color]"
    >
      <Stack
        edges="topStart"
        layout="row"
        align="center"
        justify="center"
        position="absolute"
        layer="50"
        ps="2"
        insetTo="bottom"
      >
        {isChatFeatureEnabled("navBar", chatFeatures) ? (
          <Button
            data-element-id="chat-open-sidebar-button"
            aria-label={i18n._({
              id: "OdnLE4" /* Open sidebar */,
            })}
            variant="toolbarLight"
            layout="inlineCenter"
            tone="strong"
            rounded="xl"
            fullWidth
            transition="colors"
            box="square"
            cursor="default"
            layer="40"
            outlineColor="blue"
            className={joinClassNames(
              "p-2.5",
              isChatFeatureEnabled("showWorkspaceBar", chatFeatures)
                ? "md:hidden"
                : "",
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
          </Button>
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
                    py="3"
                    fullHeight
                    className="dark:disabled:bg-white/5"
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
                    fadedWhenDisabled
                    blockedWhenDisabled
                    disabledFill="clear"
                    className="disabled:animate-spin"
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
      </Stack>
      {showBuyButton ? (
        <Stack
          layout="row"
          align="center"
          justify="center"
          position="absolute"
          layer="40"
          insetTo="bottom"
          edge="top2"
          className="end-2"
        >
          <Button
            data-element-id="chat-buy-license-button"
            type="button"
            id="nav-buy-button"
            layout="inlineCenter"
            rounded="2xl"
            gap="1.5"
            transition="all"
            position="relative"
            border
            overflowHidden
            outlineOffset
            ring
            tone="white"
            shadow="lg"
            group
            ps="1.5"
            pe="2.5"
            h="11"
            outlineColor="red"
            outlineWidth="2"
            className={joinClassNames(
              "bg-gradient-to-r isolate sm:h-12 sm:ps-2 sm:pe-3 shadow-red-500/25 hover:-translate-y-0.5 hover:shadow-red-500/35 active:translate-y-0 active:shadow-red-500/20",
              campaign
                ? "border-pink-300/70 from-pink-500 to-red-600"
                : "border-red-300/70 from-red-600 via-rose-600 to-orange-500",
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
            <Text
              layout="row"
              box="8"
              noShrink
              rounded="xl"
              position="relative"
              justify="center"
              className="bg-white/15 ring-1 ring-white/25"
            >
              <GiftIcon className="h-5 w-5" aria-hidden="true" />
              {hasSeenPromotion ? null : (
                <Text
                  rounded="xl"
                  position="absolute"
                  edges="all"
                  ping
                  className="bg-white/35"
                  aria-hidden="true"
                />
              )}
            </Text>
            {campaign ? (
              <Text
                layout="column"
                position="relative"
                leading="none"
                align="start"
                justify="center"
                alignItems="start"
              >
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
                  scale="fine"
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
                <Text
                  tone="whiteStrong"
                  scale="tiny"
                  weight="semibold"
                  nowrap
                  mt="0.5"
                  from="onlyPhone"
                  uppercase
                >
                  <Trans
                    id="Z2PtAw"
                    /* Ends {endDateShort} */ values={{
                      endDateShort,
                    }}
                  />
                </Text>
              </Text>
            ) : (
              <Text
                layout="column"
                position="relative"
                leading="none"
                align="start"
                justify="center"
                alignItems="start"
              >
                <Text
                  hidden
                  from="small"
                  scale="sm"
                  weight="bold"
                  extraClassName="leading-4"
                >
                  <Trans id="kVsn23" /* Buy a license */ />
                </Text>
                <Text
                  scale="xs"
                  weight="bold"
                  from="onlyPhone"
                  className="leading-3"
                >
                  <Trans id="bKEbYm" /* Buy now */ />
                </Text>
                <Text
                  tone="whiteStrong"
                  scale="fine"
                  weight="semibold"
                  mt="0.5"
                  hidden
                  from="small"
                  uppercase
                >
                  <Trans id="PLtu8V" /* 50% OFF this week */ />
                </Text>
                <Text
                  tone="whiteStrong"
                  scale="tiny"
                  weight="semibold"
                  mt="0.5"
                  from="onlyPhone"
                  uppercase
                >
                  <Trans id="m-_qiC" /* 50% OFF */ />
                </Text>
              </Text>
            )}
          </Button>
        </Stack>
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
    </Box>
  );
}
