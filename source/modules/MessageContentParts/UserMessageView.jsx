import "../MessageContent.jsx";
import { BlockAllowPreviewView } from "../chat/ImageContentBlock.jsx";
import { ATTACHMENT_BLOCK_TYPES } from "../state/ApplicationConstants.jsx";
import {
  handleContentAttachments,
  ATTACHMENT_REF_TYPE,
} from "../chat/AttachmentReferenceResolver.jsx";
import { useAttachmentViewer } from "../chat/AttachmentAndImageViewer.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function UserMessageView({ content, isEditting, fontSize }) {
  let { attachmentRegistry } = useAttachmentViewer(),
    items = Array.isArray(content)
      ? handleContentAttachments({
          content,
          attachments: attachmentRegistry,
        }).filter(
          (item) =>
            ATTACHMENT_BLOCK_TYPES.includes(item.type) ||
            item.type === ATTACHMENT_REF_TYPE,
        )
      : [],
    text = Array.isArray(content)
      ? content.find((item) => "text" === item.type)?.text
      : content.trim() || "";
  return (
    <Stack layout="row" align="start" className="min-h-8 flex-col" fullWidth>
      {items.length ? (
        <Stack
          mt="1"
          layout="row"
          align="start"
          justify="start"
          className="flex-col"
          gap="2"
          mb="2"
          fullWidth
        >
          {items.map((item, index) => (
            <BlockAllowPreviewView
              block={item}
              allowPreview={!isEditting}
              key={item.id || index}
            />
          ))}
        </Stack>
      ) : null}
      {text ? (
        <div
          data-element-id="user-message"
          dir="auto"
          className={(function (...args) {
            return args.filter(Boolean).join(" ");
          })(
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
          <div>{text}</div>
        </div>
      ) : null}
    </Stack>
  );
}
