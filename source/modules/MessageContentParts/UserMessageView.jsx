import "../MessageContent.jsx";
import { BlockAllowPreviewView } from "../chat/ImageContentBlock.jsx";
import { ATTACHMENT_BLOCK_TYPES } from "../state/ApplicationConstants.jsx";
import {
  handleContentAttachments,
  ATTACHMENT_REF_TYPE,
} from "../chat/AttachmentReferenceResolver.jsx";
import { useAttachmentViewer } from "../chat/AttachmentAndImageViewer.jsx";
export function UserMessageView({ content, isEditting, fontSize }) {
  let { attachmentRegistry } = useAttachmentViewer(),
    i = Array.isArray(content)
      ? handleContentAttachments({
          content,
          attachments: attachmentRegistry,
        }).filter(
          (e) =>
            ATTACHMENT_BLOCK_TYPES.includes(e.type) ||
            e.type === ATTACHMENT_REF_TYPE,
        )
      : [],
    l = Array.isArray(content)
      ? content.find((e) => "text" === e.type)?.text
      : content.trim() || "";
  return (
    <div className="flex items-start min-h-8 flex-col w-full">
      {i.length ? (
        <div className="mt-1 flex items-start justify-start flex-col gap-2 mb-2 w-full">
          {i.map((e, s) => (
            <BlockAllowPreviewView
              block={e}
              allowPreview={!isEditting}
              key={e.id || s}
            />
          ))}
        </div>
      ) : null}
      {l ? (
        <div
          data-element-id="user-message"
          dir="auto"
          className={(function (...e) {
            return e.filter(Boolean).join(" ");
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
          <div>{l}</div>
        </div>
      ) : null}
    </div>
  );
}
