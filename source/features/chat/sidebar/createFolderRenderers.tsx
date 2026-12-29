import { FolderChatList } from "./FolderChatList.tsx";
import { SidebarChatItem } from "./SidebarChatItem.tsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { ChatFolder } from "./ChatFolder.tsx";
import { FolderRenderHeader } from "./FolderRenderHeader.tsx";
import type { Chat, ChatListItem, Folder, HostConfig } from "../../../shared/types";
import type { useFolderActions } from "./useFolderActions.ts";
import type { useVisibleChats } from "./useVisibleChats.ts";

interface CreateFolderRenderersInput {
  searchText: string;
  resolvedSidebarTheme: string;
  compactSidebarLine: boolean;
  onToggleFavorite: (chat: any) => void;
  highlighted: Record<string, any>;
  handleSelect: (listedChat: ChatListItem) => void;
  chatID: string;
  syncFailureReasonByChatID: any;
  handleDelete: (targetChatID: string) => void;
  onArchiveChat: (chatID: string) => void;
  onUnarchiveChat: (chatID: string) => void;
  onEditChatTitle: string;
  globalLoading: any;
  selectedChatIDs: string[];
  onCheck: ((listedChat: any, event: any) => void) | null;
  hostConfig: HostConfig;
  handleSelectTag: (tag: string) => void;
  handleExport: (targetChatID: string) => void;
  onDuplicateChat: (chatID: string) => void;
  onOpenShareChatPopup: (chatID: string) => void;
  handleOpenTagsPopup: (chat: Chat) => void;
  onProjectSettingsClick: (id: string) => void;
  onCreateNewChatInFolder: (folder: Folder) => void;
  getAgentByID: (assignedAgentID: string) => void;
  folderActions: ReturnType<typeof useFolderActions>;
  visibleChats: ReturnType<typeof useVisibleChats>;
}

/** How the sidebar draws a folder, its heading and the chats inside it. */
export function createFolderRenderers({
  searchText,
  resolvedSidebarTheme,
  compactSidebarLine,
  onToggleFavorite,
  highlighted,
  handleSelect,
  chatID,
  syncFailureReasonByChatID,
  handleDelete,
  onArchiveChat,
  onUnarchiveChat,
  onEditChatTitle,
  globalLoading,
  selectedChatIDs,
  onCheck,
  hostConfig,
  handleSelectTag,
  handleExport,
  onDuplicateChat,
  onOpenShareChatPopup,
  handleOpenTagsPopup,
  onProjectSettingsClick,
  onCreateNewChatInFolder,
  getAgentByID,
  folderActions,
  visibleChats,
}: CreateFolderRenderersInput) {
  const {
    handleMoveToFolder,
    handleEdit,
    handleDeleteFolder,
    onMoveToFolder,
    addSubfolder,
    newFolderIDs,
    forgetNewFolder,
    savedFolderOpenState,
    setSavedFolderOpenState,
  } = folderActions;
  const { chatsByFolder, visibleRangeByFolder, setVisibleRangeByFolder, visibleFolders } =
    visibleChats;
  const isSearchActive = searchText.trim().length >= 2;
  const renderFolderChildren = (folderID: string, depth: number) => (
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
  const renderHeader = (
    folder: Folder,
    dragHandle: { listeners: Record<string, Function> | undefined; attributes: any },
  ) => (
    <ChatFolder
      folder={folder}
      depth={folder.depth!}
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
  const renderFolder = (folder: Folder) => (
    <FolderRenderHeader folder={folder} renderHeader={renderHeader} key={folder.id}>
      {savedFolderOpenState[folder.id] ? (
        <>
          {visibleFolders.filter((item) => item.parentID === folder.id).map(renderFolder)}
          {renderFolderChildren(folder.id, folder.depth! + 1)}
        </>
      ) : null}
    </FolderRenderHeader>
  );
  return { renderFolderChildren, renderFolder };
}
