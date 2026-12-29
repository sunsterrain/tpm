import { ImageBlock } from "../ImageContentBlock.tsx";
import { ATTACHMENT_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.ts";
import {
  resolveContentAttachments,
  ATTACHMENT_REF_TYPE,
} from "../../../attachments/AttachmentReferenceResolver.ts";
import { useAttachmentViewer } from "../../../attachments/AttachmentAndImageViewer.tsx";
import { Column } from "../../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../../shared/ui/Stack.tsx";
import { UserMessageBubble } from "./UserMessageBubble.tsx";
import type { Attachment, ContentPart } from "../../../../shared/types";
import type { Key } from "react";

function UserMessageBlocks(props: StackProps) {
  return <Column align="start" justify="start" gap="2" fullWidth mb="2" mt="1" {...props} />;
}

interface UserMessageViewProps {
  content: string | ContentPart[] | null | undefined;
  isEditting: boolean;
  fontSize: number | null | undefined;
  generalInstructions?: any;
}

export function UserMessageView({ content, isEditting, fontSize }: UserMessageViewProps) {
  const { attachmentRegistry } = useAttachmentViewer();
  const items = Array.isArray(content)
    ? (
        resolveContentAttachments({
          content,
          attachments: attachmentRegistry,
        })! as any
      ).filter(
        (item: any) =>
          ATTACHMENT_BLOCK_TYPES.includes(item.type) || item.type === ATTACHMENT_REF_TYPE,
      )
    : [];
  const messageText = Array.isArray(content)
    ? content.find((item) => item.type === "text")?.text
    : content!.trim() || "";
  return (
    <Column align="start" fullWidth minHeight="8">
      {items.length ? (
        <UserMessageBlocks>
          {items.map((block: Attachment, index: Key) => (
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
