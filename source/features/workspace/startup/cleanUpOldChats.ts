import type { Chat, DateValue } from "../../../shared/types";
const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;

const isOlderThan = (date: any, hours: string | number) =>
  new Date().getTime() - new Date(date).getTime() > MILLISECONDS_PER_HOUR * Number(hours);

/** Archive chats that weren't used for a while and delete chats that were archived long ago. */
export async function cleanUpOldChats({
  autoArchiveOldChats,
  autoDeleteArchivedChats,
  chatStoreRef,
  archiveChats,
  deleteChats,
}: {
  autoArchiveOldChats: string | number;
  autoDeleteArchivedChats: string | number;
  chatStoreRef: { current: any };
  archiveChats: (chatIDs: string[]) => void;
  deleteChats: (items: string[]) => void;
}) {
  if (!autoArchiveOldChats && !autoDeleteArchivedChats) return;
  const allChats = await chatStoreRef.current.getAllChats({
    withArchived: true,
  });
  if (autoArchiveOldChats) {
    archiveChats(
      allChats
        .filter(
          (chat: Chat) =>
            !!chat.createdAt &&
            !chat.archivedAt &&
            !chat.favoritedAt &&
            !chat.folderID &&
            !chat.tags?.length &&
            isOlderThan(chat.updatedAt, autoArchiveOldChats),
        )
        .map((chat: Chat) => chat.id),
    );
  }
  if (autoDeleteArchivedChats) {
    deleteChats(
      allChats
        .filter(
          (chat: Chat) =>
            !!chat.archivedAt && isOlderThan(chat.archivedAt, autoDeleteArchivedChats),
        )
        .map((chat: Chat) => chat.id),
    );
  }
}
