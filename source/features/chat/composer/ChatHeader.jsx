import { EditChatTitleDialog } from "./EditChatTitleDialog.jsx";
import { PromotionButton } from "./PromotionButton.jsx";
import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useChatHeaderActions,
  useMessageSelection,
  useChatPanels,
} from "./context/composerContexts.js";

import { IndentListIcon } from "../../../shared/icons/IndentListIcon.jsx";
import { ConversationStart } from "../conversation/ConversationStart.jsx";

import { isWideViewport } from "../../../shared/utils/browser.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { i18n } from "@lingui/core";

import { ProjectInfo } from "../sidebar/ProjectInfo.jsx";
import { ChatTitleMenuContainer } from "../conversation/ChatTitleMenuContainer.jsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

import {
  BreadcrumbSlash,
  ChatOpenSidebar,
  OpenSidebarCard,
  OpenSidebarSection,
} from "./ChatHeaderElements.jsx";

export function ChatHeader() {
  const {
    allowToShowCostEstimation,
    chatFeatures,
    activePromotion,
    endDateShort,
    percentOff,
    hasSeenPromotion,
    setHasSeenPromotion,
    currentUserProfile,
    showBuyButton,
    canUseMemory,
  } = useWorkspaceOptions();
  const {
    onCreateNewChatInFolder,
    onDeleteChat,
    onEditChatTitle,
    onExportChat,
    onOpenProjectSettings,
    onOpenShareChatPopup,
    onSidebarMenuClick,
    setOpenBuy,
    preloadChatData,
    sidebarOpen,
    showNavBar,
  } = useChatPageActions();
  const {
    chatID,
    chatTitle,
    setChatTitle,
    currentFolder,
    messages,
    isNewChat,
    persisted,
    isTemporaryChat,
    canUseTemporaryChats,
    estimatedCost,
  } = useChatSession();
  const { findCharacterByID, modelInfo, selectedMultimodelIDs } = useComposerModel();
  const {
    createChatTitle,
    clearChatContext,
    resetChat,
    handleRegenerateTitleClicked,
    pinnedChatMessages,
    openPinnedMessages,
    openShareChatPopup,
    changeIsTemporaryChat,
    toggleChatInfo,
    isHeaderBusy,
    setIsHeaderBusy,
  } = useChatHeaderActions();
  const { selectMode, canSelectMessages, toggleSelectMode } = useMessageSelection();
  const { dialogs, isChatInfoOpen, handleMessageSelected } = useChatPanels();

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
              isChatFeatureEnabled("showWorkspaceBar", chatFeatures) ? "md:hidden" : "",
            )}
            onClick={onSidebarMenuClick}
            onTouchEnd={onSidebarMenuClick}
          >
            <IndentListIcon
              className={joinClassNames(sidebarOpen ? "" : "rotate-180", "w-6 h-6 shrink-0")}
            />
          </ChatOpenSidebar>
        ) : null}
        {currentFolder && isWideViewport() ? (
          <>
            <ProjectInfo
              folder={currentFolder}
              showMemories={canUseMemory}
              showSettingsAndDetails={isChatFeatureEnabled("useProjectSettings", chatFeatures)}
              findCharacterByID={findCharacterByID}
              onEditFolderName={() => {
                if (onOpenProjectSettings) {
                  onOpenProjectSettings(currentFolder.id);
                }
              }}
              onNewChatInFolder={() => {
                onCreateNewChatInFolder(currentFolder);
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
                dialogs.editTitle.setOpen(true);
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
            <EditChatTitleDialog
              dialogs={dialogs}
              setChatTitle={setChatTitle}
              preloadChatData={preloadChatData}
              onEditChatTitle={onEditChatTitle}
              chatID={chatID}
              chatTitle={chatTitle}
              isHeaderBusy={isHeaderBusy}
              setIsHeaderBusy={setIsHeaderBusy}
              createChatTitle={createChatTitle}
              messages={messages}
            />
          </>
        ) : null}
      </OpenSidebarSection>
      {showBuyButton ? (
        <PromotionButton
          activePromotion={activePromotion}
          setOpenBuy={setOpenBuy}
          setHasSeenPromotion={setHasSeenPromotion}
          hasSeenPromotion={hasSeenPromotion}
          percentOff={percentOff}
          endDateShort={endDateShort}
        />
      ) : null}
      {showNavBar ? (
        <ConversationStart
          isChatInfoOpen={isChatInfoOpen}
          onToggleChatInfo={toggleChatInfo}
          onRegenerateTitleClicked={handleRegenerateTitleClicked}
          modelInfo={modelInfo}
          showCostEstimation={allowToShowCostEstimation}
          messages={messages}
          pinnedMessages={pinnedChatMessages}
          onOpenPinnedMessages={openPinnedMessages}
          showBuyButton={showBuyButton}
          hasSaleBuyButton={!!activePromotion}
          estimatedCost={estimatedCost}
          onMessageSelected={handleMessageSelected}
          chatTitle={chatTitle}
          userProfilePicURL={currentUserProfile?.picURL}
          selectedMultimodelIDs={selectedMultimodelIDs}
          onShareChat={openShareChatPopup}
          onResetChat={resetChat}
          onClearContext={clearChatContext}
          isTemporaryChat={isTemporaryChat}
          setIsTemporaryChat={changeIsTemporaryChat}
          showTemporaryChatToggle={canUseTemporaryChats}
          persisted={persisted}
          currentFolder={currentFolder}
          selectMode={selectMode}
          onToggleSelectMode={canSelectMessages ? toggleSelectMode : undefined}
        />
      ) : null}
    </OpenSidebarCard>
  );
}
