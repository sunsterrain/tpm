import type { ContentPart } from "../../../shared/types";
import { FileChip } from "./FileChip.tsx";
import { useLingui } from "@lingui/react";
import { AttachmentBlobUrlHook } from "../../attachments/AttachmentBlobUrlHook.tsx";
import {
  AttachmentAndImageViewer,
  useViewableImageProps,
  useAttachmentViewer,
} from "../../attachments/AttachmentAndImageViewer.tsx";
import { AttachmentTypeIcon } from "../../attachments/AttachmentTypeIcon.tsx";
import { PaperclipIcon } from "../../../shared/icons/PaperclipIcon.tsx";
import {
  classifyPreviewFormat,
  FILE_FORMAT,
} from "../../attachments/FileFormatAndMimeUtilities.ts";

import { AttachmentClipIcon } from "../ui/AttachmentClipIcon.tsx";
import { AttachmentNameLabel } from "../ui/AttachmentNameLabel.tsx";
import { MessageVideo } from "./MessageVideo.tsx";
import type { ReactNode } from "react";

const getImageSizeStyle = ({
  width,
  height,
}: {
  width: number | undefined;
  height: number | undefined;
}) => ({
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

interface RenderImgInput {
  alt: string;
  src: string | Blob;
  width: number | undefined;
  height: number | undefined;
}

export function ImageBlock({
  block,
  allowPreview = true,
}: {
  block: ContentPart;
  allowPreview?: boolean;
}) {
  const { _: translate } = useLingui();
  const { getImageProps }: any = useViewableImageProps();
  if (!block) return null;
  const renderImg = ({ alt, src, width, height }: RenderImgInput) => (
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
    <div className="w-full">
      {block.type === "image_url" ? (
        <div className="w-full">
          {renderImg({
            src: block.image_url?.url!,
            alt: block.metadata?.alt || block.metadata?.name || translate("Image Attachment"),
            width: block.metadata?.width,
            height: block.metadata?.height,
          })}
        </div>
      ) : block.type === "tm_image_file" ? (
        <div
          className="w-full"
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
            {({ blobURL }: { blobURL?: string }) =>
              renderImg({
                alt: block.metadata?.alt || block.metadata?.name || translate("Image Attachment"),
                src: blobURL || (block.metadata?.base64 as string),
                width: block.metadata?.width,
                height: block.metadata?.height,
              })
            }
          </AttachmentBlobUrlHook>
        </div>
      ) : (
        <AttachmentAndImageViewer
          showPasteAsText={false}
          attachmentFile={block}
          allowPreview={allowPreview}
        />
      )}
    </div>
  );
}

interface ImageContentBlockProps {
  attachmentID: string | null | undefined;
  alt?: string;
  children?: ReactNode;
  inline?: boolean;
  renderVideo?: boolean;
}

export function ImageContentBlock({
  attachmentID,
  alt,
  children,
  inline = false,
  renderVideo = false,
}: ImageContentBlockProps) {
  const { attachmentRegistry, onViewAttachment }: any = useAttachmentViewer();
  const attachment = attachmentRegistry?.[attachmentID!];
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
        <span aria-hidden="true" className="flex items-center shrink-0">
          {attachment ? (
            <AttachmentTypeIcon attachment={attachment} className="h-3.5 w-3.5" />
          ) : (
            <PaperclipIcon className="w-3.5 h-3.5" />
          )}
        </span>
        <span className="min-w-0 truncate">{name}</span>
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
        {({ blobURL }: { blobURL?: string }) => (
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
