import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
import { ImageBlock } from "../ImageContentBlock.jsx";
import { ATTACHMENT_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.js";
import {
  resolveContentAttachments,
  ATTACHMENT_REF_TYPE,
} from "../../../attachments/AttachmentReferenceResolver.js";
import { useAttachmentViewer } from "../../../attachments/AttachmentAndImageViewer.jsx";
import { Column } from "../../../../shared/ui/Column.jsx";
import { UserMessageBlocks } from "./UserMessageBlocks.jsx";

export function UserMessageView({ content, isEditting, fontSize }) {
  const { attachmentRegistry } = useAttachmentViewer();
  const items = Array.isArray(content)
    ? resolveContentAttachments({
        content,
        attachments: attachmentRegistry,
      }).filter(
        (item) =>
          ATTACHMENT_BLOCK_TYPES.includes(item.type) ||
          item.type === ATTACHMENT_REF_TYPE,
      )
    : [];
  const messageText = Array.isArray(content)
    ? content.find((item) => item.type === "text")?.text
    : content.trim() || "";
  return (
    <Column align="start" fullWidth className="min-h-8">
      {items.length ? (
        <UserMessageBlocks>
          {items.map((block, index) => (
            <ImageBlock
              block={block}
              allowPreview={!isEditting}
              key={block.id || index}
            />
          ))}
        </UserMessageBlocks>
      ) : null}
      {messageText ? (
        <div
          data-element-id="user-message"
          dir="auto"
          className={joinClassNames(
            "break-words whitespace-pre-wrap space-y-2 w-fit unicode-plaintext",
            "text-white font-normal px-2.5 py-1.5 rounded-[13px] max-w-full overflow-auto highlight-darkblue focus:outline",
            {
              small: "text-sm",
              medium: "text-base leading-6",
              large: "text-lg",
              extra: "text-xl",
              "2extra": "text-2xl",
            }[fontSize] || "",
            "bg-[color:var(--brand-color,#2563eb)]",
          )}
        >
          <div>{messageText}</div>
        </div>
      ) : null}
    </Column>
  );
}
