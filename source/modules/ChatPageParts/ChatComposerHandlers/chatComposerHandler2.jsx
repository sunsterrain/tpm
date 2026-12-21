import { replaceFirstTextPart } from "../../ChatPage.jsx";
import {
  ATTACHMENT_REF_TYPE,
  toAttachmentReference,
} from "../../chat/AttachmentReferenceResolver.jsx";
import { createMessageBlock, BLOCK_SOURCE } from "../../ChatStorage.jsx";
export async function chatComposerHandler2(
  {
    callback,
    callback44,
    chatController,
    handleMessageContentUpdate,
    messages,
    setEdittingIndex,
    setState3,
  },
  {
    edittingIndex: edittingIndex2,
    content: content2,
    attachmentFiles = [],
    regenerate = false,
  },
) {
  let replaceFirstTextPartResult,
    items = [...messages],
    item = items[edittingIndex2];
  if ("assistant" === item.role && Array.isArray(item.content))
    replaceFirstTextPartResult = replaceFirstTextPart(item.content, content2);
  else {
    let items2 = [],
      mapped = attachmentFiles.map((attachmentFile) => {
        let found = item.content?.find?.(
          (value6) =>
            value6 === attachmentFile ||
            (attachmentFile.id && value6.id === attachmentFile.id),
        );
        if (found)
          return found.type === ATTACHMENT_REF_TYPE ? found : attachmentFile;
        let messageBlock = createMessageBlock({
          block: attachmentFile,
          source: {
            kind: BLOCK_SOURCE.USER_UPLOAD,
          },
        });
        items2.push(messageBlock);
        return toAttachmentReference(messageBlock);
      });
    await chatController.saveAttachments(items2);
    replaceFirstTextPartResult = mapped.length
      ? [
          {
            type: "text",
            text: content2,
          },
          ...mapped,
        ]
      : content2;
  }
  if (regenerate && "user" === item.role)
    callback44({
      index: edittingIndex2,
      updatedContent: replaceFirstTextPartResult,
    });
  else {
    items[edittingIndex2].content = replaceFirstTextPartResult;
    items[edittingIndex2].updatedAt = new Date();
    callback(items);
  }
  setEdittingIndex(-1);
  handleMessageContentUpdate("");
  setState3([]);
}
