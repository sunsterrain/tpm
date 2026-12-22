import { useLingui } from "@lingui/react";
import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.jsx";
import { AttachmentAndImageViewer } from "./AttachmentAndImageViewer.jsx";
import { useViewableImageProps } from "./AttachmentAndImageViewer.jsx";
import { AttachmentTypeIcon } from "../attachments/AttachmentTypeIcon.jsx";
import { useAttachmentViewer } from "./AttachmentAndImageViewer.jsx";
import { PaperclipIcon } from "../ChatStorage.jsx";
import {
  classifyPreviewFormat,
  FILE_FORMAT,
} from "../attachments/FileFormatAndMimeUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
const handleWidthHeight = ({ width, height }) => ({
  ...(width
    ? {
        width: `min(${Math.min(width / 2, 500)}px,100%)`,
      }
    : {}),
  maxWidth: "500px",
  ...(height && width
    ? {
        aspectRatio: `${width} / ${height}`,
      }
    : {}),
});
function BlockAllowPreviewView({ block, allowPreview = true }) {
  const { _ } = useLingui();
  const { getImageProps } = useViewableImageProps();
  if (!block) return null;
  const renderImg = ({ alt, src, width, height }) => (
    <img
      alt={alt}
      src={src}
      {...getImageProps({
        src,
        alt,
        name: block.metadata?.name,
        className:
          "max-w-full rounded-lg block bg-black/20 w-full border-gray-200 dark:border-gray-600 border",
        enabled: allowPreview,
      })}
      data-width={width || undefined}
      data-height={height || undefined}
      style={handleWidthHeight({
        width,
        height,
      })}
    />
  );
  return (
    <Stack fullWidth>
      {block.type === "image_url" ? (
        <Stack fullWidth>
          {renderImg({
            src: block.image_url?.url,
            alt:
              block.metadata?.alt ||
              block.metadata?.name ||
              _({
                id: "msjSlw" /* Image Attachment */,
              }),
            width: block.metadata?.width,
            height: block.metadata?.height,
          })}
        </Stack>
      ) : block.type === "tm_image_file" ? (
        <Stack
          fullWidth
          style={
            block.metadata?.width && block.metadata?.height
              ? handleWidthHeight({
                  width: block.metadata.width,
                  height: block.metadata.height,
                })
              : undefined
          }
        >
          <AttachmentBlobUrlHook attachment={block}>
            {({ blobURL }) =>
              renderImg({
                alt:
                  block.metadata?.alt ||
                  block.metadata?.name ||
                  _({
                    id: "msjSlw" /* Image Attachment */,
                  }),
                src: blobURL || block.metadata?.base64,
                width: block.metadata?.width,
                height: block.metadata?.height,
              })
            }
          </AttachmentBlobUrlHook>
        </Stack>
      ) : (
        <AttachmentAndImageViewer
          showPasteAsText={false}
          attachmentFile={block}
          allowPreview={allowPreview}
        />
      )}
    </Stack>
  );
}
function ImageContentBlock({
  attachmentID,
  alt,
  children,
  inline = false,
  renderVideo = false,
}) {
  const { attachmentRegistry, onViewAttachment } = useAttachmentViewer();
  const attachment = attachmentRegistry?.[attachmentID];
  if (inline) {
    const name = attachment?.metadata?.name || children || alt || attachmentID;
    const isMissing = !!(attachment && onViewAttachment);
    const Tag = isMissing ? "button" : "span";
    return (
      <Tag
        type={isMissing ? "button" : undefined}
        title={typeof name == "string" ? name : undefined}
        className={`inline-flex max-w-full items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 align-middle text-start text-xs font-medium leading-4 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 ${isMissing ? "cursor-pointer transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:hover:border-blue-700 dark:hover:bg-blue-950 dark:hover:text-blue-300" : ""}`}
        onClick={
          isMissing
            ? () =>
                onViewAttachment({
                  attachment,
                })
            : undefined
        }
      >
        <InlineRow aria-hidden="true" noShrink>
          {attachment ? (
            <AttachmentTypeIcon
              attachment={attachment}
              className="h-3.5 w-3.5"
            />
          ) : (
            <PaperclipIcon className="h-3.5 w-3.5" />
          )}
        </InlineRow>
        <Text minZero truncate>
          {name}
        </Text>
      </Tag>
    );
  }
  if (!attachment) {
    return (
      <Text
        layout="inlineFlex"
        className="items-center"
        gap="1"
        tone="grayMuted"
      >
        <PaperclipIcon className="w-3 h-3 flex-shrink-0" />
        <span>{children || alt || attachmentID}</span>
      </Text>
    );
  }
  if (renderVideo && classifyPreviewFormat(attachment) === FILE_FORMAT.VIDEO) {
    return (
      <AttachmentBlobUrlHook attachment={attachment}>
        {({ blobURL }) => (
          <video
            controls={true}
            playsInline={true}
            preload="metadata"
            src={blobURL || attachment.metadata?.base64}
            aria-label={
              alt || attachment.metadata?.alt || attachment.metadata?.name
            }
            className="block max-h-[70vh] w-full max-w-[500px] rounded-lg border border-gray-200 bg-black dark:border-gray-600"
          />
        )}
      </AttachmentBlobUrlHook>
    );
  }
  return (
    <BlockAllowPreviewView
      block={
        alt
          ? {
              ...attachment,
              metadata: {
                ...attachment.metadata,
                alt,
              },
            }
          : attachment
      }
    />
  );
}
export { BlockAllowPreviewView };
export { ImageContentBlock };
