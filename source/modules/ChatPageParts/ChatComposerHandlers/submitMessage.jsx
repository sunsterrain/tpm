import { createMessageBlock, BLOCK_SOURCE } from "../../ChatStorage.jsx";
import { toAttachmentReference } from "../../chat/AttachmentReferenceResolver.jsx";
import { trackVercelEvent } from "../../Account.jsx";
export async function submitMessage({
  appendReplyAndSubmit,
  findCharacterByTitle,
  callback33,
  callback35,
  callback36,
  callback37,
  character,
  content,
  edittingIndex,
  enableBackgroundMode,
  flag11,
  handleClose,
  handleMessageContentUpdate,
  loading,
  matches4: matches,
  isSendWaitingRef,
  chatUploadsRef,
  setInert,
  setShowFirstMsgTooltip,
  setDraftAttachments: setState,
  draftAttachments,
  pendingUploads,
  value32,
}) {
  let message;
  if (
    isSendWaitingRef.current ||
    (!content && !draftAttachments.length) ||
    !callback33({
      allowPendingAttachments: true,
    }) ||
    !callback35() ||
    (loading && !value32)
  )
    return;
  if (pendingUploads.size || chatUploadsRef.current.pendingAttachmentSet.size) {
    isSendWaitingRef.current = true;
    setInert(true);
    if (matches) {
      handleClose();
    }
    return;
  }
  if (edittingIndex > -1) {
    callback37({
      edittingIndex,
      content,
      attachmentFiles: draftAttachments,
      regenerate: true,
    });
    return;
  }
  let items = [];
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
  const callback36Result = callback36(content);
  if (flag11 && callback36Result.queueItems.length) {
    items = callback36Result.queueItems.map((queueItem) => ({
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
          text: callback36Result.content,
        },
        ...mapped2,
      ],
    };
    callback36ResultContent = callback36Result.content;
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
  const value6 = callback36ResultContent.match(/@\[([^\]]+)\]/)?.[1];
  const callback22Result = value6 ? findCharacterByTitle(value6) : character;
  if (callback22Result) {
    message.inlineCharacterInfo = {
      id: callback22Result.id,
      title: callback22Result.title,
    };
  }
  appendReplyAndSubmit(message, {
    queuedMessages: items,
    attachments: mapped,
  });
  if (matches) {
    handleClose();
  }
  handleMessageContentUpdate("");
  setState([]);
  setShowFirstMsgTooltip?.(false);
  trackVercelEvent("send-message");
  if (callback22Result) {
    trackVercelEvent("inline-agent-message-sent");
  }
  if (enableBackgroundMode) {
    trackVercelEvent("background_mode_message_sent");
  }
}
