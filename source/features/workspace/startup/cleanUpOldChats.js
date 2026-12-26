const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;

const isOlderThan = (date, hours) =>
  new Date().getTime() - new Date(date).getTime() > MILLISECONDS_PER_HOUR * Number(hours);

/** Archive chats that weren't used for a while and delete chats that were archived long ago. */
export async function cleanUpOldChats({
  autoArchiveOldChats,
  autoDeleteArchivedChats,
  chatStoreRef,
  archiveChats,
  deleteChats,
}) {
  if (!autoArchiveOldChats && !autoDeleteArchivedChats) return;
  const allChats = await chatStoreRef.current.getAllChats({
    withArchived: true,
  });
  if (autoArchiveOldChats) {
    archiveChats(
      allChats
        .filter(
          (chat) =>
            !!chat.createdAt &&
            !chat.archivedAt &&
            !chat.favoritedAt &&
            !chat.folderID &&
            !chat.tags?.length &&
            isOlderThan(chat.updatedAt, autoArchiveOldChats),
        )
        .map((chat) => chat.id),
    );
  }
  if (autoDeleteArchivedChats) {
    deleteChats(
      allChats
        .filter(
          (chat) => !!chat.archivedAt && isOlderThan(chat.archivedAt, autoDeleteArchivedChats),
        )
        .map((chat) => chat.id),
    );
  }
}
