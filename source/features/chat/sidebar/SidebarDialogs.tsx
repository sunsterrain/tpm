import { FolderSelectDialog } from "./FolderSelectDialog.tsx";
import { FolderDeleteDialog } from "./FolderDeleteDialog.tsx";
import { ChatTagsDialog } from "./ChatTagsDialog.tsx";
import type { Chat, Folder } from "../../../shared/types";

interface SidebarDialogsProps {
  folderPicker: ({ onFolderSelected: (targetFolderID: string) => Promise<void>; excludedFolderIDs: string[]; }) | null;
  setFolderPicker: (value: null) => void;
  folders: Folder[];
  handleFolderSelected: (folderID: string) => void;
  folderDeletion: any;
  setFolderDeletion: (value: null) => void;
  getDeletionCounts: (id: string) => void;
  chat: Chat;
  setChat: (value: null) => void;
  onUpdateChatTags: (id: string, tags: (string | { name: string; id: string })[]) => void;
}

/** The dialogs of the sidebar: pick a folder, delete a folder, edit the tags of a chat. */
export function SidebarDialogs({
  folderPicker,
  setFolderPicker,
  folders,
  handleFolderSelected,
  folderDeletion,
  setFolderDeletion,
  getDeletionCounts,
  chat,
  setChat,
  onUpdateChatTags,
}: SidebarDialogsProps) {
  return (
    <>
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
    </>
  );
}
