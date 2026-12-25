import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { IndentListIcon } from "../../../shared/icons/IndentListIcon.jsx";
import { ConversationStart } from "../conversation/ConversationStart.jsx";
import { SaleCouponButton } from "../../marketing/SaleCouponButton.jsx";
import { GiftIcon } from "../../account/AccountIconsAndCards.jsx";
import { RefreshIcon } from "../../../services/storage/ChatStorage.jsx";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { isWideViewport } from "../../../shared/utils/browser.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { Trans } from "@lingui/react";
import { ProjectInfo } from "../sidebar/ProjectInfo.jsx";
import { ChatTitleMenuContainer } from "../conversation/ChatTitleMenuContainer.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { HeaderOfferText } from "../../../shared/ui/text/HeaderOfferText.jsx";
import { OfferIconBadge } from "../../../shared/ui/text/OfferIconBadge.jsx";
import { PhoneOfferCaption } from "../../../shared/ui/text/PhoneOfferCaption.jsx";
import { RegenerateTitleButton } from "../../../shared/ui/icons/RegenerateTitleButton.jsx";
import {
  BreadcrumbSlash,
  BuyALicenseText,
  BuyNowText,
  ChatBuyLicenseButton,
  ChatEditTitle,
  ChatOpenSidebar,
  OffEndsEndDateSSection,
  OffEndsEndDateSText,
  OffThisWeekText,
  OfferCouponText,
  OfferPingRing,
  OfferShimmer,
  OpenSidebarCard,
  OpenSidebarSection,
} from "./ChatHeaderElements.jsx";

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
  setIsAppDialogOpen,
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
  modelInfo,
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
    <OpenSidebarCard>
      <OpenSidebarSection>
        {isChatFeatureEnabled("navBar", chatFeatures) ? (
          <ChatOpenSidebar
            data-element-id="chat-open-sidebar-button"
            aria-label={i18n._({
              id: "OdnLE4" /* Open sidebar */,
            })}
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
          </ChatOpenSidebar>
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
            <BreadcrumbSlash>/</BreadcrumbSlash>
          </>
        ) : null}
        {isWideViewport() && (!isNewChat || persisted) ? (
          <>
            <ChatTitleMenuContainer
              chatTitle={chatTitle}
              onEditChatTitle={() => {
                setIsAppDialogOpen(true);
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
                setIsAppDialogOpen(open);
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
                  setIsAppDialogOpen(false);
                  onEditChatTitle?.(chatID, chatTitle);
                }}
                mt="4"
                gap="4"
              >
                <Row gap="2">
                  <ChatEditTitle
                    data-element-id="chat-edit-title-input"
                    dir="auto"
                    autoFocus={true}
                    type="text"
                    value={chatTitle}
                    onChange={(event) => setChatTitle(event.target.value)}
                    disabled={isHeaderBusy}
                  />
                  <RegenerateTitleButton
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
                    className="disabled:animate-spin"
                  >
                    <RefreshIcon className="w-5 h-5" />
                  </RegenerateTitleButton>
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
                      setIsAppDialogOpen(false);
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
      </OpenSidebarSection>
      {showBuyButton ? (
        <OffEndsEndDateSSection>
          <ChatBuyLicenseButton
            data-element-id="chat-buy-license-button"
            type="button"
            id="nav-buy-button"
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
            <OfferShimmer aria-hidden="true" />
            <OfferIconBadge rounded="xl" position="relative">
              <GiftIcon className="h-5 w-5" aria-hidden="true" />
              {hasSeenPromotion ? null : <OfferPingRing aria-hidden="true" />}
            </OfferIconBadge>
            {campaign ? (
              <HeaderOfferText>
                <OfferCouponText>
                  <SaleCouponButton campaign={campaign} />
                </OfferCouponText>
                <OffEndsEndDateSText>
                  <Trans
                    id="rhBYAY"
                    /* {percentOff}% off · Ends {endDateShort} */ values={{
                      percentOff,
                      endDateShort,
                    }}
                  />
                </OffEndsEndDateSText>
                <PhoneOfferCaption nowrap>
                  <Trans
                    id="Z2PtAw"
                    /* Ends {endDateShort} */ values={{
                      endDateShort,
                    }}
                  />
                </PhoneOfferCaption>
              </HeaderOfferText>
            ) : (
              <HeaderOfferText>
                <BuyALicenseText>
                  <Trans id="kVsn23" /* Buy a license */ />
                </BuyALicenseText>
                <BuyNowText>
                  <Trans id="bKEbYm" /* Buy now */ />
                </BuyNowText>
                <OffThisWeekText>
                  <Trans id="PLtu8V" /* 50% OFF this week */ />
                </OffThisWeekText>
                <PhoneOfferCaption>
                  <Trans id="m-_qiC" /* 50% OFF */ />
                </PhoneOfferCaption>
              </HeaderOfferText>
            )}
          </ChatBuyLicenseButton>
        </OffEndsEndDateSSection>
      ) : null}
      {showNavBar ? (
        <ConversationStart
          isChatInfoOpen={isChatInfoOpen}
          onToggleChatInfo={handleToggleChatInfo}
          onRegenerateTitleClicked={handleRegenerateTitleClicked}
          modelInfo={modelInfo}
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
    </OpenSidebarCard>
  );
}
