import type { Attachment, Message } from "../../../shared/types";
import { useMemo } from "react";
import {
  BLOCK_SOURCE,
  collectLocalBlobAttachments,
} from "../../../services/storage/chatStorageHelpers.ts";
import { collectSyncedBlobs } from "../../../services/storage/ChatStorage.ts";

/** Every file used in the chat, and the size of the data the AI provider needs to continue it. */
export function useChatFileList({
  messages,
  attachmentRegistry,
}: {
  messages: Message[];
  attachmentRegistry: Record<string, Attachment>;
}) {
  const { attachments, internalDataSize } = useMemo(() => {
    const filesByKey = new Map<any, any>();
    const internalFiles: any[] = [];
    const chat = {
      messages,
    };
    Object.entries(attachmentRegistry || {}).forEach(([attachmentID, attachmentRegistryEntry]) => {
      if (attachmentRegistryEntry.source?.kind === BLOCK_SOURCE.INTERNAL) {
        internalFiles.push(attachmentRegistryEntry);
        return;
      }
      const blobID =
        attachmentRegistryEntry.sync?.blobID || attachmentRegistryEntry.metadata?.localBlobID;
      if (blobID && !filesByKey.has(blobID)) {
        filesByKey.set(blobID, {
          attachmentID,
          createdAt: attachmentRegistryEntry.createdAt,
          ...(attachmentRegistryEntry.sync?.blobID && {
            blobID: attachmentRegistryEntry.sync.blobID,
          }),
          ...(attachmentRegistryEntry.metadata?.localBlobID && {
            localBlobID: attachmentRegistryEntry.metadata.localBlobID,
          }),
          metadata: attachmentRegistryEntry.metadata,
          syncURL: attachmentRegistryEntry.sync?.url,
        });
      }
    });
    collectLocalBlobAttachments(chat).forEach((localBlobAttachment) => {
      const { localBlobID, metadata, messageUUID } = localBlobAttachment;
      if (messageUUID && localBlobID && !filesByKey.has(localBlobID)) {
        filesByKey.set(localBlobID, {
          localBlobID,
          metadata,
          messageUUID,
        });
      }
    });
    collectSyncedBlobs(chat).forEach((syncedBlob) => {
      const { blobID, metadata, messageUUID, url } = syncedBlob;
      if (blobID && messageUUID && !filesByKey.has(blobID)) {
        filesByKey.set(blobID, {
          blobID,
          ...(metadata?.localBlobID && {
            localBlobID: metadata.localBlobID,
          }),
          metadata,
          syncURL: url,
          messageUUID,
        });
      }
    });
    const hasInternalBlob = (attachmentFile: any) =>
      !!(
        attachmentFile.metadata?.name?.match(/^thought-signature-.*\.txt$/) ||
        attachmentFile.metadata?.name?.match(/^reasoning_details_.*\.txt$/) ||
        attachmentFile.internalBlob
      );
    const files = Array.from(filesByKey.values());
    internalFiles.push(...files.filter(hasInternalBlob));
    return {
      attachments: files.filter((item) => !hasInternalBlob(item)),
      internalDataSize: internalFiles.length
        ? internalFiles.reduce((accumulator, item) => accumulator + (item.metadata?.size || 0), 0)
        : null,
    };
  }, [messages, attachmentRegistry]);
  return { attachments, internalDataSize };
}
