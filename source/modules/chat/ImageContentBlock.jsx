import * as ReactJsxRuntime from "react/jsx-runtime";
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
let handleWidthHeight = ({ width, height }) => ({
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
  let { _: _ } = useLingui(),
    { getImageProps } = useViewableImageProps();
  if (!block) return null;
  let callback = ({ alt, src, width, height }) => (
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
      data-width={width || void 0}
      data-height={height || void 0}
      style={handleWidthHeight({
        width,
        height,
      })}
    />
  );
  return (
    <Stack fullWidth>
      {"image_url" === block.type ? (
        <Stack fullWidth>
          {callback({
            src: block.image_url?.url,
            alt:
              block.metadata?.alt ||
              block.metadata?.name ||
              _({
                id: "msjSlw",
              }),
            width: block.metadata?.width,
            height: block.metadata?.height,
          })}
        </Stack>
      ) : "tm_image_file" === block.type ? (
        <Stack
          fullWidth
          style={
            block.metadata?.width && block.metadata?.height
              ? handleWidthHeight({
                  width: block.metadata.width,
                  height: block.metadata.height,
                })
              : void 0
          }
        >
          <AttachmentBlobUrlHook attachment={block}>
            {({ blobURL }) =>
              callback({
                alt:
                  block.metadata?.alt ||
                  block.metadata?.name ||
                  _({
                    id: "msjSlw",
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
  let { attachmentRegistry, onViewAttachment } = useAttachmentViewer(),
    attachment = attachmentRegistry?.[attachmentID];
  if (inline) {
    let name = attachment?.metadata?.name || children || alt || attachmentID,
      isMissing = !!(attachment && onViewAttachment);
    return (0, ReactJsxRuntime.jsxs)(isMissing ? "button" : "span", {
      type: isMissing ? "button" : void 0,
      title: "string" == typeof name ? name : void 0,
      className: `inline-flex max-w-full items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 align-middle text-start text-xs font-medium leading-4 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 ${isMissing ? "cursor-pointer transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:hover:border-blue-700 dark:hover:bg-blue-950 dark:hover:text-blue-300" : ""}`,
      onClick: isMissing
        ? () =>
            onViewAttachment({
              attachment: attachment,
            })
        : void 0,
      children: [
        <Text as="span" aria-hidden="true" layout="row" noShrink>
          {attachment ? (
            <AttachmentTypeIcon
              attachment={attachment}
              className="h-3.5 w-3.5"
            />
          ) : (
            <PaperclipIcon className="h-3.5 w-3.5" />
          )}
        </Text>,
        <Text as="span" truncate className="min-w-0">
          {name}
        </Text>,
      ],
    });
  }
  return attachment ? (
    renderVideo && classifyPreviewFormat(attachment) === FILE_FORMAT.VIDEO ? (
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
    ) : (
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
    )
  ) : (
    <Text
      as="span"
      tone="grayMuted"
      gap="1"
      className="inline-flex items-center"
    >
      <PaperclipIcon className="w-3 h-3 flex-shrink-0" />
      <span>{children || alt || attachmentID}</span>
    </Text>
  );
}
export { BlockAllowPreviewView };
export { ImageContentBlock };
