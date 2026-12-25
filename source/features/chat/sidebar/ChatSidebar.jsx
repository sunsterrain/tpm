import { FolderChatList } from "./FolderChatList.jsx";
import { SidebarBeginningPart } from "./SidebarBeginningPart.jsx";
import { SidebarMiddlePart } from "./SidebarMiddlePart.jsx";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { NavSecuritySection } from "../../account/NavSecuritySection.jsx";
import { SidebarChatItem } from "./SidebarChatItem.jsx";
import { useCompactSidebarLine, useSidebarColorHue } from "../../settings/appearancePreferences.js";
import { useFolderCategoryExpanded } from "../history/chatListPreferences.js";
import { RightToLeftLayoutUtilities } from "../../../i18n/RightToLeftLayoutUtilities.js";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../../shared/utils/colors.js";
import { isWideViewport } from "../../../shared/utils/browser.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.js";
import { Trans } from "@lingui/react";
import { ChatFolder } from "./ChatFolder.jsx";
import { FolderRenderHeader } from "./FolderRenderHeader.jsx";
import { UnsyncedChatsReminder } from "../../backup/UnsyncedChatsReminder.jsx";
import { OnboardingChecklist } from "../../workspace/OnboardingChecklist.jsx";
import { LockedApiKeysNotice } from "../../providers/LockedApiKeysNotice.jsx";
import { UpgradeOfferBadge } from "../../account/UpgradeOfferBadge.jsx";
import * as StyledJsxStyle from "styled-jsx/style";
import { FolderSelectDialog } from "./FolderSelectDialog.jsx";
import { FolderDeleteDialog } from "./FolderDeleteDialog.jsx";
import { ChatTagsDialog } from "./ChatTagsDialog.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { DemoInstanceLabel, SidebarContentColumn } from "./ChatSidebarElements.jsx";
import { useFolderActions } from "./useFolderActions.js";
import { useChatSearch } from "./useChatSearch.js";
import { useVisibleChats } from "./useVisibleChats.js";
import { useChatSelection } from "./useChatSelection.js";

export const ChatSidebar = memo(function ChatSidebar({
  chats,
  syncFailureReasonByChatID,
  searchChats,
  moveChatsToFolder,
  chatsLoaded,
  chatID,
  onArchiveChat,
  onArchiveMultipleChats,
  onUnarchiveChat,
  onUnarchiveMultipleChats,
  onDeleteChats,
  onEditChatTitle,
  onNewChatRequested,
  onCreateNewChatInFolder,
  onChatSelected,
  setSidebarOpen,
  hostConfig,
  onToggleFavorite,
  globalLoading = {},
  onUpdateChatTags,
  onDuplicateChat,
  onProfileClick,
  onExportChats,
  setOpenDecrypt,
  setOpenAPIKeysPopup,
  setOpenCloudLoginPopup,
  licenseVerified,
  setOpenBuy,
  onProjectSettingsClick,
  onOpenShareChatPopup,
  licensePlan,
  viewArchivedChats,
  setViewArchivedChats,
  cloudTokenPayload,
  onReviewUnsyncedChats,
  getAgentByID,
  setOpenSecurityPopup,
}) {
  const [folderCategoryExpanded, setFolderCategoryExpanded] = useFolderCategoryExpanded(true);
  const [isMounted, setIsMounted] = useState(false);
  const [clientX, setClientX] = useState(null);
  const [compactSidebarLine] = useCompactSidebarLine(false);
  const [chat, setChat] = useState(null);
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const [sidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
  const hostSidebarColorHue = Number.isInteger(hostConfig?.sidebarColorHue)
    ? hostConfig.sidebarColorHue
    : sidebarColorHue;
  useEffect(() => {
    setIsMounted(true);
  }, []);
  const listedChats = useMemo(
    () => chats.filter((chat) => (viewArchivedChats ? chat.archivedAt : !chat.archivedAt)),
    [chats, viewArchivedChats],
  );
  const archivedChats = useMemo(() => chats.filter((chat) => chat.archivedAt), [chats]);
  const {
    folderList,
    updateFolderList,
    savedFolderOpenState,
    setSavedFolderOpenState,
    folderPicker,
    setFolderPicker,
    folderDeletion,
    setFolderDeletion,
    newFolderIDs,
    setNewFolderIDs,
    moveToFolder,
    handleMoveToFolder,
    onMoveToFolder,
    handleFolderSelected,
    handleEdit,
    getDeletionCounts,
    handleDeleteFolder,
    addSubfolder,
    forgetNewFolder,
  } = useFolderActions({ moveChatsToFolder, listedChats, onDeleteChats });
  const {
    searchText,
    setSearchText,
    selectedChatSortOption,
    setSelectedChatSortOption,
    tags,
    setTags,
    selectedModelIDs,
    setSelectedModelIDs,
    models,
    filteredChats,
    highlighted,
  } = useChatSearch({ listedChats, searchChats, viewArchivedChats });
  const {
    visibleRangeByFolder,
    setVisibleRangeByFolder,
    visibleChatIDs,
    chatsByFolder,
    folders,
    visibleFolders,
  } = useVisibleChats({
    filteredChats,
    folderList,
    savedFolderOpenState,
    searchText,
    tags,
    selectedModelIDs,
    viewArchivedChats,
    chats,
    chatID,
  });
  const {
    isSelecting,
    setIsSelecting,
    selectedChatIDs,
    setSelectedChatIDs,
    isConfirmingBulkDelete,
    setIsConfirmingBulkDelete,
    stopSelecting,
    onCheck,
  } = useChatSelection(visibleChatIDs);
  const startNewChat = async () => {
    if (!((await onNewChatRequested()) !== chatID && isWideViewport())) {
      setSidebarOpen(false);
    }
    setTimeout(() => {
      const elementById = document.getElementById("chat-input-textbox");
      if (elementById) {
        elementById.focus();
      }
    }, 100);
  };
  const handleDelete = useCallback(
    (targetChatID) => onDeleteChats([targetChatID]),
    [onDeleteChats],
  );
  const handleSelectTag = useCallback((tag) => setTags([tag]), []);
  const handleOpenTagsPopup = useCallback((chat) => {
    setChat(chat);
  }, []);
  const handleExport = useCallback(
    (targetChatID) => onExportChats([targetChatID]),
    [onExportChats],
  );
  const handleSelect = useCallback(
    (listedChat) => {
      onChatSelected(listedChat, {
        search: searchText,
      });
      if (isWideViewport()) {
        if (listedChat.id === chatID) {
          setSidebarOpen(false);
          setTimeout(() => {
            const elementById = document.getElementById("chat-input-textbox");
            if (elementById) {
              elementById.focus();
            }
          }, 200);
        }
      } else setSidebarOpen(false);
    },
    [onChatSelected, searchText, setSidebarOpen, chatID],
  );
  if (!isMounted) return null;
  const isSearchActive = searchText.trim().length >= 2;
  const renderFolderChildren = (folderID, depth) => (
    <FolderChatList
      folderID={folderID}
      depth={depth}
      chats={chatsByFolder[folderID] || []}
      visibleRange={visibleRangeByFolder[folderID]}
      setVisibleRangeByFolder={setVisibleRangeByFolder}
      isSearchActive={isSearchActive}
      isAlwaysDark={resolvedSidebarTheme === "always-dark"}
      compact={compactSidebarLine}
      renderChat={(chat) => (
        <SidebarChatItem
          chat={chat}
          onMoveToFolder={handleMoveToFolder}
          thin={compactSidebarLine}
          onToggleFavorite={onToggleFavorite}
          highlightedTitle={highlighted[chat.id]?.title}
          highlightedPreview={highlighted[chat.id]?.preview}
          onSelect={handleSelect}
          selected={chat.id === chatID}
          syncFailureReason={syncFailureReasonByChatID?.get(chat.id)}
          onDelete={handleDelete}
          onArchive={onArchiveChat}
          onUnarchive={onUnarchiveChat}
          onEditName={onEditChatTitle}
          loading={globalLoading[chat.id]}
          checked={selectedChatIDs?.includes(chat.id)}
          onCheck={onCheck}
          overrideBotAvatarURL={
            hostConfig && hostConfig.useLogoAsChatAvatar ? hostConfig.botAvatarURL : undefined
          }
          fallbackAvatarURL={hostConfig.botAvatarURL}
          onSelectTag={handleSelectTag}
          onExport={handleExport}
          onDuplicate={onDuplicateChat}
          onOpenShareChatPopup={onOpenShareChatPopup}
          onOpenTagsPopup={handleOpenTagsPopup}
          showShareMenu={isChatFeatureEnabled("actionButtons.share", hostConfig.chatFeatures)}
          depth={depth}
        />
      )}
    />
  );
  const renderHeader = (folder, dragHandle) => (
    <ChatFolder
      folder={folder}
      depth={folder.depth}
      onProjectSettingsClick={onProjectSettingsClick}
      onEdit={handleEdit}
      onDeleteFolder={handleDeleteFolder}
      onMoveToFolder={onMoveToFolder}
      dragHandle={dragHandle}
      onAddNewChat={() => onCreateNewChatInFolder(folder)}
      onAddNewFolder={() => addSubfolder(folder.id)}
      getAgentByID={getAgentByID}
      isNewlyCreated={newFolderIDs.has(folder.id)}
      onEditStarted={() => forgetNewFolder(folder.id)}
      open={savedFolderOpenState[folder.id] ?? false}
      setOpen={(open) =>
        setSavedFolderOpenState((previousSavedFolderOpenState) => ({
          ...previousSavedFolderOpenState,
          [folder.id]: open,
        }))
      }
      compactStyle={compactSidebarLine}
    />
  );
  const renderFolder = (folder) => (
    <FolderRenderHeader folder={folder} renderHeader={renderHeader} key={folder.id}>
      {savedFolderOpenState[folder.id] ? (
        <>
          {visibleFolders.filter((item) => item.parentID === folder.id).map(renderFolder)}
          {renderFolderChildren(folder.id, folder.depth + 1)}
        </>
      ) : null}
    </FolderRenderHeader>
  );
  const isWorkspaceBarHidden = !isChatFeatureEnabled("showWorkspaceBar", hostConfig.chatFeatures);
  return (
    <SidebarContentColumn
      onTouchMove={(event) => {
        if (
          clientX &&
          RightToLeftLayoutUtilities(event.touches[0].clientX - clientX) < -100 &&
          window.getSelection()?.toString?.() === ""
        ) {
          setSidebarOpen(false);
        }
      }}
      onTouchStart={(event) => {
        setClientX(event.touches[0].clientX);
      }}
      onTouchEnd={() => {
        setClientX(null);
      }}
    >
      <Column id="navbar" grow className="jsx-7078ffb922cb3c38">
        <nav
          data-element-id="side-bar-background"
          className={
            "jsx-7078ffb922cb3c38 " +
            (joinClassNames(
              resolvedSidebarTheme === "always-dark"
                ? "bg-[color:--sidebar-color]"
                : "text-slate-900 dark:text-white bg-slate-100 dark:bg-[color:--sidebar-color]",
              "flex flex-col h-[calc(100dvh)] md:h-svh md:ps-[--workspace-width] pb-[--workspace-height] md:pb-0",
            ) || "")
          }
        >
          <SidebarBeginningPart
            resolvedSidebarTheme={resolvedSidebarTheme}
            startNewChat={startNewChat}
            hue={hostSidebarColorHue}
            hostConfig={hostConfig}
            onProfileClick={onProfileClick}
            isWorkspaceBarHidden={isWorkspaceBarHidden}
            setSidebarOpen={setSidebarOpen}
            searchText={searchText}
            setSearchText={setSearchText}
            isSelecting={isSelecting}
            stopSelecting={stopSelecting}
            setIsSelecting={setIsSelecting}
            tags={tags}
            setTags={setTags}
            models={models}
            selectedModelIDs={selectedModelIDs}
            setSelectedModelIDs={setSelectedModelIDs}
            selectedChatSortOption={selectedChatSortOption}
            setSelectedChatSortOption={setSelectedChatSortOption}
            selectedChatIDs={selectedChatIDs}
            filteredChats={filteredChats}
            setItems={setSelectedChatIDs}
            moveToFolder={moveToFolder}
            moveChatsToFolder={moveChatsToFolder}
            viewArchivedChats={viewArchivedChats}
            onUnarchiveMultipleChats={onUnarchiveMultipleChats}
            onArchiveMultipleChats={onArchiveMultipleChats}
            onExportChats={onExportChats}
            isConfirmingBulkDelete={isConfirmingBulkDelete}
            onDeleteChats={onDeleteChats}
            setIsConfirmingBulkDelete={setIsConfirmingBulkDelete}
          />
          <SidebarMiddlePart
            chatsLoaded={chatsLoaded}
            searchKeyword={searchText}
            viewArchivedChats={viewArchivedChats}
            setViewArchivedChats={setViewArchivedChats}
            resolvedSidebarTheme={resolvedSidebarTheme}
            getChats={archivedChats}
            visibleFolders={visibleFolders}
            setFolderCategoryExpanded={setFolderCategoryExpanded}
            folderCategoryExpanded={folderCategoryExpanded}
            setFolderList={updateFolderList}
            setNewFolderIDs={setNewFolderIDs}
            folderList={folderList}
            setSavedFolderOpenState={setSavedFolderOpenState}
            filteredChats={filteredChats}
            moveChatsToFolder={moveChatsToFolder}
            renderFolder={renderFolder}
            compactSidebarLine={compactSidebarLine}
            renderFolderChildren={renderFolderChildren}
          />
          <div className="jsx-7078ffb922cb3c38 flex-shrink-0">
            <UnsyncedChatsReminder
              cloudTokenPayload={cloudTokenPayload}
              onReview={onReviewUnsyncedChats}
            />
            {hostConfig.managed ? null : (
              <OnboardingChecklist
                setOpenAPIKeysPopup={setOpenAPIKeysPopup}
                setOpenCloudLoginPopup={setOpenCloudLoginPopup}
                setOpenBuy={setOpenBuy}
                licenseVerified={licenseVerified}
                setSidebarOpen={setSidebarOpen}
              />
            )}
            {hostConfig.metadata?.isDemoInstance ? (
              <DemoInstanceLabel>
                <Trans id="SCsFmd" /* Demo Instance */ />
              </DemoInstanceLabel>
            ) : null}
            <LockedApiKeysNotice setOpenDecrypt={setOpenDecrypt} />
            {isWorkspaceBarHidden && setOpenSecurityPopup ? (
              <NavSecuritySection
                hostConfig={hostConfig}
                isAlwaysDark={resolvedSidebarTheme === "always-dark"}
                onOpen={() => setOpenSecurityPopup(true)}
              />
            ) : null}
            <UpgradeOfferBadge
              hostConfig={hostConfig}
              licenseVerified={licenseVerified}
              licensePlan={licensePlan}
              setOpenBuy={setOpenBuy}
            />
          </div>
        </nav>
      </Column>
      <StyledJsxStyle.default id="7078ffb922cb3c38">
        {
          "#navbar.jsx-7078ffb922cb3c38{--lightningcss-light: ;--lightningcss-dark:initial;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}"
        }
      </StyledJsxStyle.default>
      <FolderSelectDialog
        open={!!folderPicker}
        setOpen={(open) => {
          if (!open) {
            setFolderPicker(null);
          }
        }}
        folders={folders}
        onFolderSelected={handleFolderSelected}
        excludedFolderIDs={folderPicker?.excludedFolderIDs || []}
      />
      <FolderDeleteDialog
        open={!!folderDeletion}
        setOpen={(open) => {
          if (!open) {
            setFolderDeletion(null);
          }
        }}
        folder={folderDeletion?.folder}
        onConfirmed={folderDeletion?.onConfirmed}
        getDeletionCounts={getDeletionCounts}
      />
      <ChatTagsDialog
        chat={chat}
        open={!!chat}
        setOpen={(open) => {
          if (!open) {
            setChat(null);
          }
        }}
        onUpdateTags={onUpdateChatTags}
      />
    </SidebarContentColumn>
  );
});
