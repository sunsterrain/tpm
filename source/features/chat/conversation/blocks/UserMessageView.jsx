import { ImageBlock } from "../ImageContentBlock.jsx";
import { ATTACHMENT_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.ts";
import {
  resolveContentAttachments,
  ATTACHMENT_REF_TYPE,
} from "../../../attachments/AttachmentReferenceResolver.ts";
import { useAttachmentViewer } from "../../../attachments/AttachmentAndImageViewer.jsx";
import { Column } from "../../../../shared/ui/Column.jsx";
import { UserMessageBlocks } from "./UserMessageBlocks.jsx";
import { UserMessageBubble } from "./UserMessageBubble.jsx";

export function UserMessageView({ content, isEditting, fontSize }) {
  const { attachmentRegistry } = useAttachmentViewer();
  const items = Array.isArray(content)
    ? resolveContentAttachments({
        content,
        attachments: attachmentRegistry,
      }).filter(
        (item) => ATTACHMENT_BLOCK_TYPES.includes(item.type) || item.type === ATTACHMENT_REF_TYPE,
      )
    : [];
  const messageText = Array.isArray(content)
    ? content.find((item) => item.type === "text")?.text
    : content.trim() || "";
  return (
    <Column align="start" fullWidth minHeight="8">
      {items.length ? (
        <UserMessageBlocks>
          {items.map((block, index) => (
            <ImageBlock block={block} allowPreview={!isEditting} key={block.id || index} />
          ))}
        </UserMessageBlocks>
      ) : null}
      {messageText ? (
        <UserMessageBubble fontSize={fontSize}>
          <div>{messageText}</div>
        </UserMessageBubble>
      ) : null}
    </Column>
  );
}
