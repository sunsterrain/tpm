import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { ComponentProps } from "react";

import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import { EditChatTitleDialog } from "./EditChatTitleDialog.tsx";
import { PromotionButton } from "./PromotionButton.tsx";
import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useChatHeaderActions,
  useMessageSelection,
  useChatPanels,
} from "./context/composerContexts.ts";

import { IndentListIcon } from "../../../shared/icons/IndentListIcon.tsx";
import { ConversationStart } from "../conversation/ConversationStart.tsx";

import { isWideViewport } from "../../../shared/utils/browser.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { i18n } from "@lingui/core";

import { ProjectInfo } from "../sidebar/ProjectInfo.tsx";
import { ChatTitleMenuContainer } from "../conversation/ChatTitleMenuContainer.tsx";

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
    <div className="relative z-50 hide-when-print bg-white/30 dark:bg-[--main-dark-color]">
      <OpenSidebarSection>
        {isChatFeatureEnabled("navBar", chatFeatures) ? (
          <ChatOpenSidebar
            data-element-id="chat-open-sidebar-button"
            aria-label={i18n._("Open sidebar")}
            className={`p-2.5 ${isChatFeatureEnabled("showWorkspaceBar", chatFeatures) ? "md:hidden" : ""}`}
            onClick={onSidebarMenuClick}
            onTouchEnd={onSidebarMenuClick}
          >
            <IndentListIcon className={`w-6 h-6 shrink-0 ${sidebarOpen ? "" : "rotate-180"}`} />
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
            <span className="px-1 text-base text-slate-400 dark:text-slate-600">/</span>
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
    </div>
  );
}

function OpenSidebarSection(props: ComponentProps<"div">) {
  return (
    <div
      className="top-0 start-0 flex items-center justify-center absolute z-50 ps-2 bottom-0"
      {...props}
    />
  );
}

function ChatOpenSidebar(props: ButtonProps) {
  return (
    <Button
      variant="toolbarLight"
      {...props}
      className={joinClassNames(
        "inline-flex items-center justify-center text-slate-900 dark:text-white rounded-xl w-full transition-colors aspect-square cursor-default z-40 focus-visible:outline-blue-600",
        props.className,
      )}
    />
  );
}
