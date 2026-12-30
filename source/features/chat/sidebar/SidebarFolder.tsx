import { useDraggable, useDroppable } from "@dnd-kit/core";

import { FolderChatList } from "./FolderChatList.tsx";
import { SidebarChatItem } from "./SidebarChatItem.tsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { ChatFolder } from "./ChatFolder.tsx";
import type { Folder, HostConfig } from "../../../shared/types";
import type { ChatSelection, SidebarChatActions, WorkspaceChatActions } from "./sidebarTypes.ts";
import type { useFolderActions } from "./useFolderActions.ts";
import type { useVisibleChats } from "./useVisibleChats.ts";

/** What every folder in the sidebar needs to draw itself and the chats inside it. */
export interface SidebarFolderListProps {
  searchText: string;
  resolvedSidebarTheme: string;
  compactSidebarLine: boolean;
  highlighted: Record<string, any>;
  chatID: string;
  syncFailureReasonByChatID: any;
  globalLoading: any;
  hostConfig: HostConfig;
  folderActions: ReturnType<typeof useFolderActions>;
  visibleChats: ReturnType<typeof useVisibleChats>;
  chatActions: WorkspaceChatActions;
  sidebarActions: SidebarChatActions;
  selection: ChatSelection;
}

interface SidebarFolderChatsProps extends SidebarFolderListProps {
  folderID: string;
  depth: number;
}

/** The chats inside one folder, or the ones outside any folder ("ROOT"). */
export function SidebarFolderChats({
  folderID,
  depth,
  searchText,
  resolvedSidebarTheme,
  compactSidebarLine,
  highlighted,
  chatID,
  syncFailureReasonByChatID,
  globalLoading,
  hostConfig,
  folderActions,
  visibleChats,
  chatActions,
  sidebarActions,
  selection,
}: SidebarFolderChatsProps) {
  return (
    <FolderChatList
      folderID={folderID}
      depth={depth}
      chats={visibleChats.chatsByFolder[folderID] || []}
      visibleRange={visibleChats.visibleRangeByFolder[folderID]}
      setVisibleRangeByFolder={visibleChats.setVisibleRangeByFolder}
      isSearchActive={searchText.trim().length >= 2}
      isAlwaysDark={resolvedSidebarTheme === "always-dark"}
      compact={compactSidebarLine}
      renderChat={(chat) => (
        <SidebarChatItem
          chat={chat}
          onMoveToFolder={folderActions.handleMoveToFolder}
          thin={compactSidebarLine}
          onToggleFavorite={chatActions.onToggleFavorite}
          highlightedTitle={highlighted[chat.id]?.title}
          highlightedPreview={highlighted[chat.id]?.preview}
          onSelect={sidebarActions.handleSelect}
          selected={chat.id === chatID}
          syncFailureReason={syncFailureReasonByChatID?.get(chat.id)}
          onDelete={sidebarActions.handleDelete}
          onArchive={chatActions.onArchiveChat}
          onUnarchive={chatActions.onUnarchiveChat}
          onEditName={chatActions.onEditChatTitle}
          loading={globalLoading[chat.id]}
          checked={selection.selectedChatIDs?.includes(chat.id)}
          onCheck={selection.onCheck}
          overrideBotAvatarURL={
            hostConfig && hostConfig.useLogoAsChatAvatar ? hostConfig.botAvatarURL : undefined
          }
          fallbackAvatarURL={hostConfig.botAvatarURL}
          onSelectTag={sidebarActions.handleSelectTag}
          onExport={sidebarActions.handleExport}
          onDuplicate={chatActions.onDuplicateChat}
          onOpenShareChatPopup={chatActions.onOpenShareChatPopup}
          onOpenTagsPopup={sidebarActions.handleOpenTagsPopup}
          showShareMenu={isChatFeatureEnabled("actionButtons.share", hostConfig.chatFeatures)}
          depth={depth}
        />
      )}
    />
  );
}

interface SidebarFolderProps extends SidebarFolderListProps {
  folder: Folder;
}

/** One folder: it can be dragged, takes drops, and shows its subfolders and chats when open. */
export function SidebarFolder({ folder, ...list }: SidebarFolderProps) {
  const { compactSidebarLine, visibleChats, chatActions, folderActions } = list;
  const isOpen = folderActions.savedFolderOpenState[folder.id] ?? false;
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: folder.id,
    data: {
      folder,
      type: "FOLDER",
    },
  });
  const dropTarget = {
    folderID: folder.id,
    depth: folder.depth!,
  };
  const droppable = useDroppable({
    id: folder.id,
    data: {
      ...dropTarget,
      position: "inside",
    },
  });
  const beforeDroppable = useDroppable({
    id: `${folder.id}:before`,
    data: {
      ...dropTarget,
      position: "before",
    },
  });
  const afterDroppable = useDroppable({
    id: `${folder.id}:after`,
    data: {
      ...dropTarget,
      position: "after",
    },
  });
  const afterContentDroppable = useDroppable({
    id: `${folder.id}:after-content`,
    data: {
      ...dropTarget,
      position: "after",
    },
  });
  return (
    <div
      ref={droppable.setNodeRef}
      className={`relative ${droppable.isOver ? "rounded-lg" : ""} ${droppable.isOver ? "bg-blue-500/30" : ""}`}
      style={{
        opacity: isDragging ? 0.3 : undefined,
      }}
    >
      <div ref={setNodeRef} className="relative">
        <ChatFolder
          folder={folder}
          depth={folder.depth!}
          onProjectSettingsClick={chatActions.onProjectSettingsClick}
          onEdit={folderActions.handleEdit}
          onDeleteFolder={folderActions.handleDeleteFolder}
          onMoveToFolder={folderActions.onMoveToFolder}
          dragHandle={{ listeners, attributes }}
          onAddNewChat={() => chatActions.onCreateNewChatInFolder(folder)}
          onAddNewFolder={() => folderActions.addSubfolder(folder.id)}
          getAgentByID={chatActions.getAgentByID}
          isNewlyCreated={folderActions.newFolderIDs.has(folder.id)}
          onEditStarted={() => folderActions.forgetNewFolder(folder.id)}
          open={isOpen}
          setOpen={(open) =>
            folderActions.setSavedFolderOpenState((previousSavedFolderOpenState) => ({
              ...previousSavedFolderOpenState,
              [folder.id]: open,
            }))
          }
          compactStyle={compactSidebarLine}
        />
        <div
          className="absolute pointer-events-none top-0 inset-x-0 h-1/4"
          ref={beforeDroppable.setNodeRef}
          aria-hidden="true"
        />
        <div
          className="absolute pointer-events-none bottom-0 inset-x-0 h-1/4"
          ref={afterDroppable.setNodeRef}
          aria-hidden="true"
        />
      </div>
      {isOpen ? (
        <>
          {visibleChats.visibleFolders
            .filter((visibleFolder) => visibleFolder.parentID === folder.id)
            .map((subfolder) => (
              <SidebarFolder key={subfolder.id} folder={subfolder} {...list} />
            ))}
          <SidebarFolderChats folderID={folder.id} depth={folder.depth! + 1} {...list} />
        </>
      ) : null}
      <div
        className="absolute pointer-events-none bottom-0 inset-x-0 h-3"
        ref={afterContentDroppable.setNodeRef}
        aria-hidden="true"
      />
      {beforeDroppable.isOver || afterDroppable.isOver || afterContentDroppable.isOver ? (
        <div
          className={`absolute bg-blue-500 pointer-events-none inset-x-0 h-0.5 ${beforeDroppable.isOver ? "top-0" : ""} ${beforeDroppable.isOver ? "" : "bottom-0"}`}
          style={{
            marginInlineStart: 16 * folder.depth!,
          }}
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
