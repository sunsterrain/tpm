import { FolderSelectDialog } from "./FolderSelectDialog.jsx";
import { FolderDeleteDialog } from "./FolderDeleteDialog.jsx";
import { ChatTagsDialog } from "./ChatTagsDialog.jsx";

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
}) {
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
