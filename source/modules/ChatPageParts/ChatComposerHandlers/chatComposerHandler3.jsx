import { createMessageBlock, BLOCK_SOURCE } from "../../ChatStorage.jsx";
import { toAttachmentReference } from "../../chat/AttachmentReferenceResolver.jsx";
import { trackVercelEvent } from "../../Account.jsx";
export async function chatComposerHandler3({
  appendReplyAndSubmit,
  callback22,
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
  matches4,
  ref2,
  ref4,
  setInert,
  setShowFirstMsgTooltip,
  setState3,
  state3,
  state4,
  value32,
}) {
  let options2;
  if (
    ref2.current ||
    (!content && !state3.length) ||
    !callback33({
      allowPendingAttachments: true,
    }) ||
    !callback35() ||
    (loading && !value32)
  )
    return;
  if (state4.size || ref4.current.pendingAttachmentSet.size) {
    ref2.current = true;
    setInert(true);
    matches4 && handleClose();
    return;
  }
  if (edittingIndex > -1)
    return void callback37({
      edittingIndex,
      content,
      attachmentFiles: state3,
      regenerate: true,
    });
  let items = [],
    text5 = content,
    mapped = state3.map((item) =>
      createMessageBlock({
        block: item,
        source: {
          kind: BLOCK_SOURCE.USER_UPLOAD,
        },
      }),
    ),
    mapped2 = mapped.map(toAttachmentReference),
    callback36Result = callback36(content);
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
    options2 = {
      role: "user",
      content: [
        {
          type: "text",
          text: callback36Result.content,
        },
        ...mapped2,
      ],
    };
    text5 = callback36Result.content;
  } else
    options2 = {
      role: "user",
      content: [
        {
          type: "text",
          text: content,
        },
        ...mapped2,
      ],
    };
  let value6 = text5.match(/@\[([^\]]+)\]/)?.[1],
    callback22Result = value6 ? callback22(value6) : character;
  callback22Result &&
    (options2.inlineCharacterInfo = {
      id: callback22Result.id,
      title: callback22Result.title,
    });
  appendReplyAndSubmit(options2, {
    queuedMessages: items,
    attachments: mapped,
  });
  matches4 && handleClose();
  handleMessageContentUpdate("");
  setState3([]);
  setShowFirstMsgTooltip?.(false);
  trackVercelEvent("send-message");
  callback22Result && trackVercelEvent("inline-agent-message-sent");
  enableBackgroundMode && trackVercelEvent("background_mode_message_sent");
}
