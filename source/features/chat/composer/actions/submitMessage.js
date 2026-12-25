import { BLOCK_SOURCE } from "../../../../services/storage/chatStorageHelpers.js";
import { createMessageBlock } from "../../../../services/storage/ChatStorage.js";
import { toAttachmentReference } from "../../../attachments/AttachmentReferenceResolver.js";
import { trackVercelEvent } from "../../../account/accountHelpers.js";

export async function submitMessage({
  appendReplyAndSubmit,
  findCharacterByTitle,
  ensureReadyToSend,
  ensureLicensedFeatures,
  splitQueuedContent,
  saveEditedMessage,
  character,
  content,
  editingIndex,
  enableBackgroundMode,
  isMessageSplitEnabled,
  closePanelAndFocus,
  handleMessageContentUpdate,
  loading,
  isDraftEditorOpen,
  isSendWaitingRef,
  chatUploadsRef,
  setInert,
  setShowFirstMsgTooltip,
  setDraftAttachments,
  draftAttachments,
  pendingUploads,
  clientSideModel,
}) {
  let message;
  if (
    isSendWaitingRef.current ||
    (!content && !draftAttachments.length) ||
    !ensureReadyToSend({
      allowPendingAttachments: true,
    }) ||
    !ensureLicensedFeatures() ||
    (loading && !clientSideModel)
  )
    return;
  if (pendingUploads.size || chatUploadsRef.current.pendingAttachmentSet.size) {
    isSendWaitingRef.current = true;
    setInert(true);
    if (isDraftEditorOpen) {
      closePanelAndFocus();
    }
    return;
  }
  if (editingIndex > -1) {
    saveEditedMessage({
      editingIndex,
      content,
      attachmentFiles: draftAttachments,
      regenerate: true,
    });
    return;
  }
  let queuedMessages = [];
  let callback36ResultContent = content;
  const mapped = draftAttachments.map((block) =>
    createMessageBlock({
      block,
      source: {
        kind: BLOCK_SOURCE.USER_UPLOAD,
      },
    }),
  );
  const mapped2 = mapped.map(toAttachmentReference);
  const splitQueuedContentResult = splitQueuedContent(content);
  if (isMessageSplitEnabled && splitQueuedContentResult.queueItems.length) {
    queuedMessages = splitQueuedContentResult.queueItems.map((queueItem) => ({
      content: [
        {
          type: "text",
          text: queueItem.content,
        },
      ],
      role: "user",
    }));
    message = {
      role: "user",
      content: [
        {
          type: "text",
          text: splitQueuedContentResult.content,
        },
        ...mapped2,
      ],
    };
    callback36ResultContent = splitQueuedContentResult.content;
  } else
    message = {
      role: "user",
      content: [
        {
          type: "text",
          text: content,
        },
        ...mapped2,
      ],
    };
  const mentionedTitle = callback36ResultContent.match(/@\[([^\]]+)\]/)?.[1];
  const callback22Result = mentionedTitle ? findCharacterByTitle(mentionedTitle) : character;
  if (callback22Result) {
    message.inlineCharacterInfo = {
      id: callback22Result.id,
      title: callback22Result.title,
    };
  }
  appendReplyAndSubmit(message, {
    queuedMessages,
    attachments: mapped,
  });
  if (isDraftEditorOpen) {
    closePanelAndFocus();
  }
  handleMessageContentUpdate("");
  setDraftAttachments([]);
  setShowFirstMsgTooltip?.(false);
  trackVercelEvent("send-message");
  if (callback22Result) {
    trackVercelEvent("inline-agent-message-sent");
  }
  if (enableBackgroundMode) {
    trackVercelEvent("background_mode_message_sent");
  }
}
