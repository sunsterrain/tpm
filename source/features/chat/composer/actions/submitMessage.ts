import type { Agent } from "../../../../shared/types";
import { BLOCK_SOURCE } from "../../../../services/storage/chatStorageHelpers.ts";
import { createMessageBlock } from "../../../../services/storage/ChatStorage.ts";
import { toAttachmentReference } from "../../../attachments/AttachmentReferenceResolver.ts";
import { trackVercelEvent } from "../../../account/accountHelpers.ts";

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
}: {
  appendReplyAndSubmit: any;
  findCharacterByTitle: (...args: any[]) => any;
  ensureReadyToSend: any;
  ensureLicensedFeatures: any;
  splitQueuedContent: any;
  saveEditedMessage: (...args: any[]) => any;
  character: Agent;
  content: any;
  editingIndex: number;
  enableBackgroundMode: boolean;
  isMessageSplitEnabled: boolean;
  closePanelAndFocus: (...args: any[]) => any;
  handleMessageContentUpdate: (...args: any[]) => any;
  loading: boolean;
  isDraftEditorOpen: boolean;
  isSendWaitingRef: { current: any };
  chatUploadsRef: { current: any };
  setInert: (value: any) => void;
  setShowFirstMsgTooltip: (value: any) => void;
  setDraftAttachments: (value: any) => void;
  draftAttachments: any;
  pendingUploads: any;
  clientSideModel: any;
}) {
  let message: any;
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
  let queuedMessages: any[] = [];
  let callback36ResultContent = content;
  const attachmentBlocks = draftAttachments.map((block: any) =>
    createMessageBlock({
      block,
      source: {
        kind: BLOCK_SOURCE.USER_UPLOAD,
      },
    }),
  );
  const attachmentReferences = attachmentBlocks.map(toAttachmentReference);
  const queuedContentParts = splitQueuedContent(content);
  if (isMessageSplitEnabled && queuedContentParts.queueItems.length) {
    queuedMessages = queuedContentParts.queueItems.map((queueItem: any) => ({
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
          text: queuedContentParts.content,
        },
        ...attachmentReferences,
      ],
    };
    callback36ResultContent = queuedContentParts.content;
  } else
    message = {
      role: "user",
      content: [
        {
          type: "text",
          text: content,
        },
        ...attachmentReferences,
      ],
    };
  const mentionedTitle = callback36ResultContent.match(/@\[([^\]]+)\]/)?.[1];
  const messageCharacter = mentionedTitle ? findCharacterByTitle(mentionedTitle) : character;
  if (messageCharacter) {
    message.inlineCharacterInfo = {
      id: messageCharacter.id,
      title: messageCharacter.title,
    };
  }
  appendReplyAndSubmit(message, {
    queuedMessages,
    attachments: attachmentBlocks,
  });
  if (isDraftEditorOpen) {
    closePanelAndFocus();
  }
  handleMessageContentUpdate("");
  setDraftAttachments([]);
  setShowFirstMsgTooltip?.(false);
  trackVercelEvent("send-message");
  if (messageCharacter) {
    trackVercelEvent("inline-agent-message-sent");
  }
  if (enableBackgroundMode) {
    trackVercelEvent("background_mode_message_sent");
  }
}
