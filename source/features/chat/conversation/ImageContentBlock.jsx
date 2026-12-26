import { FileChip } from "./FileChip.jsx";
import { useLingui } from "@lingui/react";
import { AttachmentBlobUrlHook } from "../../attachments/AttachmentBlobUrlHook.jsx";
import {
  AttachmentAndImageViewer,
  useViewableImageProps,
  useAttachmentViewer,
} from "../../attachments/AttachmentAndImageViewer.jsx";
import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.jsx";
import { PaperclipIcon } from "../../../shared/icons/PaperclipIcon.jsx";
import {
  classifyPreviewFormat,
  FILE_FORMAT,
} from "../../attachments/FileFormatAndMimeUtilities.ts";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { AttachmentClipIcon } from "../ui/AttachmentClipIcon.jsx";
import { AttachmentNameLabel } from "../ui/AttachmentNameLabel.jsx";
import { MessageVideo } from "./MessageVideo.jsx";

const getImageSizeStyle = ({ width, height }) => ({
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

export function ImageBlock({ block, allowPreview = true }) {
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
      style={getImageSizeStyle({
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
              ? getImageSizeStyle({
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

export function ImageContentBlock({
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
    const canOpenAttachment = !!(attachment && onViewAttachment);
    return (
      <FileChip
        title={typeof name == "string" ? name : undefined}
        onClick={
          canOpenAttachment
            ? () =>
                onViewAttachment({
                  attachment,
                })
            : undefined
        }
      >
        <InlineRow aria-hidden="true" noShrink>
          {attachment ? (
            <AttachmentTypeIcon attachment={attachment} className="h-3.5 w-3.5" />
          ) : (
            <PaperclipIcon size="3.5" />
          )}
        </InlineRow>
        <Text minZero truncate>
          {name}
        </Text>
      </FileChip>
    );
  }
  if (!attachment) {
    return (
      <AttachmentNameLabel>
        <AttachmentClipIcon />
        <span>{children || alt || attachmentID}</span>
      </AttachmentNameLabel>
    );
  }
  if (renderVideo && classifyPreviewFormat(attachment) === FILE_FORMAT.VIDEO) {
    return (
      <AttachmentBlobUrlHook attachment={attachment}>
        {({ blobURL }) => (
          <MessageVideo
            controls={true}
            playsInline={true}
            preload="metadata"
            src={blobURL || attachment.metadata?.base64}
            aria-label={alt || attachment.metadata?.alt || attachment.metadata?.name}
          />
        )}
      </AttachmentBlobUrlHook>
    );
  }
  return (
    <ImageBlock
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
