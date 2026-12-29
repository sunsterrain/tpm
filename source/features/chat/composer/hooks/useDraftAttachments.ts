import type { Attachment, Message } from "../../../../shared/types";
import { useMemo, useState } from "react";
import { getAttachmentFiles } from "../../generation/mergeIntoMessageField.ts";
import { resolveContentAttachments } from "../../../attachments/AttachmentReferenceResolver.ts";

/** Files attached to the message being written, and how far their uploads have got. */
export function useDraftAttachments({
  attachmentRegistry,
  defaultEditingIndex,
  draftContentEntry,
  messages,
}: {
  attachmentRegistry: Record<string, Attachment>;
  defaultEditingIndex: number;
  draftContentEntry: any;
  messages: Message[];
}) {
  const [draftAttachments, setDraftAttachments] = useState(
    (defaultEditingIndex > -1 &&
      Array.isArray(messages[defaultEditingIndex]?.content) &&
      (
        resolveContentAttachments({
          content: messages[defaultEditingIndex].content,
          attachments: attachmentRegistry,
        })! as any
      ).filter((item: any) => item.type !== "text")) ||
      getAttachmentFiles(draftContentEntry) ||
      [],
  );
  const [pendingUploads, setPendingUploads] = useState(new Set<any>());
  const [uploadProgressByFile, setUploadProgressByFile] = useState(new Map<any, any>());
  const attachmentTotals = useMemo(() => {
    let loadedBytes = 0;
    let totalBytes = 0;
    for (const draftAttachment of draftAttachments) {
      const progress = uploadProgressByFile.get(draftAttachment.id);
      if (progress) {
        loadedBytes += progress.progress * progress.total;
        totalBytes += progress.total;
      }
    }
    return totalBytes ? Math.floor((loadedBytes / totalBytes) * 100) : 0;
  }, [draftAttachments, uploadProgressByFile]);
  return {
    draftAttachments,
    setDraftAttachments,
    pendingUploads,
    setPendingUploads,
    uploadProgressByFile,
    setUploadProgressByFile,
    attachmentTotals,
  };
}
