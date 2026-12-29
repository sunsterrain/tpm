import { zoomAtPoint, getDistance, getMidpoint } from "./imageViewerMath.ts";
import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import { AttachmentPreviewItem } from "./AttachmentPreviewItem.tsx";
import { UploadProgressTile } from "./UploadProgressTile.tsx";

import { CollapseDiagonalIcon } from "../../shared/icons/CollapseDiagonalIcon.tsx";

import { ImageViewerDialogView } from "./ImageViewerDialog.tsx";
import { AttachmentItem } from "./AttachmentItem.tsx";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AttachmentBlobUrlHook, useAttachmentBlobUrl } from "./AttachmentBlobUrlHook.tsx";
import { estimatePromptCostUSD } from "../models/modelPricing.ts";
import { ATTACHMENT_REF_TYPE } from "./AttachmentReferenceResolver.ts";
import { getFileTypeLabel, isImageAttachment } from "./FileFormatAndMimeUtilities.ts";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { useImageViewerGestures } from "./useImageViewerGestures.ts";
import type { Attachment, ContentPart, Model } from "../../shared/types";
import type { KeyboardEvent, MouseEventHandler, ReactNode } from "react";

const AttachmentRegistryContext = createContext({
  attachmentRegistry: {},
});

export const useAttachmentViewer = () => useContext(AttachmentRegistryContext);
interface AttachmentViewerProviderProps {
  attachmentRegistry: Record<string, Attachment> | undefined;
  onViewAttachment?: (value: { attachment: Attachment }) => void;
  onViewImage?: (value: { src: string; alt: string | null | undefined; name: string }) => void;
  children: ReactNode;
}

export function AttachmentViewerProvider({
  attachmentRegistry,
  onViewAttachment,
  onViewImage,
  children,
}: AttachmentViewerProviderProps) {
  const contextValue = useMemo(
    () => ({
      attachmentRegistry: attachmentRegistry || {},
      onViewAttachment,
      onViewImage,
    }),
    [attachmentRegistry, onViewAttachment, onViewImage],
  );
  return (
    <AttachmentRegistryContext.Provider value={contextValue}>
      {children}
    </AttachmentRegistryContext.Provider>
  );
}

const VIEWABLE_IMAGE_CLASS = "!cursor-zoom-in";
export const VIEWER_ICON_SIZE_CLASS = "h-[18px] w-[18px]";
export const VIEWER_BUTTON_CLASS =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 active:bg-white/25 disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

async function downloadImage({ src, name }: { src?: string; name?: string }) {
  try {
    const response = await fetch(src!);
    if (!response.ok) throw Error(`HTTP ${response.status}`);
    downloadBlob({ blob: await response.blob(), fileName: name || "image" });
  } catch (error) {
    console.warn("Failed to download image, opening it instead:", error);
    window.open(src, "_blank", "noopener,noreferrer");
  }
}

interface LocalInput {
  src: any;
  alt: string | null | undefined;
  name: string | undefined;
  className: string;
  enabled?: boolean;
}

export function useViewableImageProps() {
  const { _ } = useLingui();
  const { onViewImage }: any = useAttachmentViewer();
  const hasOnViewImage = !!onViewImage;
  return {
    getImageProps: ({ src, alt, name, className, enabled = true }: LocalInput) => {
      if (!hasOnViewImage || !enabled || !src)
        return {
          className,
        };
      const altText = alt || name;
      return {
        role: "button",
        tabIndex: 0,
        "aria-label": altText
          ? _({
              id: "W3w_Rf" /* View {label} */,
              values: {
                label: altText,
              },
            })
          : _({
              id: "H-aVcy" /* View image */,
            }),
        "aria-haspopup": "dialog",
        className: joinClassNames(className, VIEWABLE_IMAGE_CLASS),
        onClick: (event: any) => {
          event.stopPropagation();
          onViewImage({
            src,
            alt,
            name,
          });
        },
        onKeyDown: (event: any) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onViewImage({
              src,
              alt,
              name,
            });
          }
        },
      };
    },
  };
}

interface ImageViewerDialogProps {
  attachment?: Attachment;
  src: any;
  alt?: string;
  name?: string;
  imageClassName: string;
  onClose: () => void;
}

export function ImageViewerDialog({
  attachment,
  src,
  alt = attachment?.metadata?.alt,
  name = attachment?.metadata?.name,
  imageClassName,
  onClose,
}: ImageViewerDialogProps) {
  const { _: translate } = useLingui();
  const { blobURL, loading } = useAttachmentBlobUrl(attachment);
  const imageURL = attachment ? blobURL || attachment.metadata?.base64 : src;
  const isImageUnavailable = !loading && !imageURL;
  const {
    divRef,
    imgRef,
    pointersRef,
    gestureRef,
    view,
    isAnimating,
    isDragging,
    setIsDragging,
    imageStatus,
    setImageStatus,
    isDownloading,
    setIsDownloading,
    show,
    updateShow,
    imageName,
    isZoomed,
    getStagePoint,
    applyView,
    zoomBy,
    resetView,
    startGesture,
    handlePointerEnd,
  } = useImageViewerGestures({ name, alt, translate });
  return (
    <ImageViewerDialogView
      show={show}
      onClose={onClose}
      updateShow={updateShow}
      imageName={imageName}
      translate={translate}
      zoomBy={zoomBy}
      imageStatus={imageStatus}
      isZoomed={isZoomed}
      buttonClassName={VIEWER_BUTTON_CLASS}
      loadingSpinnerClassName={VIEWER_ICON_SIZE_CLASS}
      view={view}
      resetView={resetView}
      CollapseIcon={CollapseDiagonalIcon}
      setIsDownloading={setIsDownloading}
      downloadImage={downloadImage}
      src={imageURL}
      name={name}
      isDownloading={isDownloading}
      divRef={divRef}
      getStagePoint={getStagePoint}
      pointersRef={pointersRef}
      startGesture={startGesture}
      gestureRef={gestureRef}
      imgRef={imgRef}
      getDistance={getDistance}
      setIsDragging={setIsDragging}
      applyView={applyView}
      getMidpoint={getMidpoint}
      zoomAtPoint={zoomAtPoint}
      handlePointerEnd={handlePointerEnd}
      isImageUnavailable={isImageUnavailable}
      alt={alt}
      setImageStatus={setImageStatus}
      isAnimating={isAnimating}
      imageClassName={imageClassName}
      isDragging={isDragging}
    />
  );
}

interface AttachmentAndImageViewerProps {
  attachmentFile: ContentPart;
  onRemove?: MouseEventHandler<HTMLButtonElement>;
  onPasteAsText?: MouseEventHandler<HTMLButtonElement>;
  onRename?: (name: string) => void;
  showPasteAsText?: boolean;
  showDownload?: boolean;
  fullWidth?: boolean;
  previewImage?: boolean;
  allowPreview?: boolean;
  loading?: boolean;
  uploadProgress?: any;
  model?: string;
  showEstimatedCost?: boolean;
  modelInfo?: Model;
  showError?: boolean;
}

interface RenderAttachmentItemInput {
  blobURL: string;
  error?: boolean;
  loading?: boolean;
}

export function AttachmentAndImageViewer({
  attachmentFile,
  onRemove,
  onPasteAsText,
  onRename,
  showPasteAsText = true,
  showDownload = false,
  fullWidth = false,
  previewImage = true,
  allowPreview = true,
  loading,
  uploadProgress,
  model,
  showEstimatedCost,
  modelInfo,
  showError,
}: AttachmentAndImageViewerProps) {
  const { _: translate } = useLingui();
  const { onViewAttachment }: any = useAttachmentViewer();
  const { getImageProps } = useViewableImageProps();
  const [isRenaming, setIsRenaming] = useState(false);
  const [metadataName, setMetadataName] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const fileTypeLabel = getFileTypeLabel(attachmentFile);
  const isImage = isImageAttachment(attachmentFile);
  const attachmentName =
    attachmentFile.metadata?.name ||
    (isImage
      ? translate({
          id: "kH-aRv" /* Image attachment */,
        })
      : translate({
          id: "UY1vmE" /* Attachment */,
        }));
  const metadata = attachmentFile.metadata || {};
  const hasProgress = Number.isFinite(uploadProgress);
  useEffect(() => {
    if (isRenaming && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isRenaming]);
  const startRenaming = () => {
    setMetadataName(attachmentFile.metadata?.name || "clipboard.txt");
    setIsRenaming(true);
  };
  const finishRenaming = () => {
    const trimmed = metadataName.trim();
    if (trimmed && trimmed !== attachmentFile.metadata?.name) {
      onRename?.(trimmed);
    }
    setIsRenaming(false);
  };
  const handleKeyDown = (event: KeyboardEvent<any>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      finishRenaming();
    } else if (event.key === "Escape") {
      setIsRenaming(false);
    }
  };
  const handleAppendChild = async ({ blobURL }: { blobURL?: string }) => {
    const url = blobURL || metadata.base64;
    if (!url && !attachmentFile.text) return;
    const name = metadata.name || "download";
    try {
      let blob;
      if (url) {
        const response = await fetch(url);
        blob = await response.blob();
      } else
        blob = new Blob([attachmentFile.text!], {
          type: "text/plain",
        });
      downloadBlob({ blob, fileName: name });
    } catch (error) {
      console.error("Download failed:", error);
      toast.error(
        translate({
          id: "Vf3hej" /* Failed to download the attachment. */,
        }),
      );
    }
  };
  const estimatedCost = useMemo(
    () =>
      attachmentFile?.metadata?.estimatedTokens && model && showEstimatedCost
        ? estimatePromptCostUSD(attachmentFile.metadata.estimatedTokens, model, modelInfo!)
        : 0,
    [attachmentFile?.metadata?.estimatedTokens, model, showEstimatedCost, modelInfo],
  );
  const renderAttachmentItem = ({
    blobURL,
    error,
    loading: isLoading,
  }: RenderAttachmentItemInput) => {
    const src = blobURL || metadata.base64 || attachmentFile.image_url?.url;
    if (isImage && previewImage && !error)
      return (
        <AttachmentPreviewItem
          attachmentFile={attachmentFile}
          metadata={metadata}
          isLoading={isLoading}
          src={src!}
          attachmentName={attachmentName}
          getImageProps={getImageProps}
          allowPreview={allowPreview}
          loading={loading}
          hasProgress={hasProgress}
          uploadProgress={uploadProgress}
          onRemove={onRemove}
          showError={showError}
        />
      );
    const thumbnailSrc = !error && (isImage && previewImage ? src : metadata.thumbnailBase64);
    const isViewable = allowPreview && !!onViewAttachment && !loading && !isLoading && !isRenaming;
    const errorContent =
      attachmentFile.type === ATTACHMENT_REF_TYPE
        ? translate({
            id: "3GIdrp" /* This attachment was deleted. */,
          })
        : translate({
            id: "LF5Gc3" /* Attachment not found on this device. */,
          });
    return (
      <AttachmentItem
        attachmentFile={attachmentFile}
        metadata={metadata}
        fullWidth={fullWidth}
        isViewable={isViewable}
        loading={loading}
        hasProgress={hasProgress}
        ProgressNameView={UploadProgressTile}
        uploadProgress={uploadProgress}
        attachmentName={attachmentName}
        _={translate}
        onViewAttachment={onViewAttachment}
        error={error}
        thumbnailSrc={thumbnailSrc}
        isImageAttachmentResult={isImage}
        isRenaming={isRenaming}
        inputRef={inputRef}
        metadataName={metadataName}
        setMetadataName={setMetadataName}
        handleBlur={finishRenaming}
        handleKeyDown={handleKeyDown}
        onRename={onRename}
        startRenaming={startRenaming}
        showDownload={showDownload}
        handleAppendChild={handleAppendChild}
        blobURL={blobURL}
        showPasteAsText={showPasteAsText}
        onPasteAsText={onPasteAsText}
        errorContent={errorContent}
        fileTypeLabel={fileTypeLabel}
        showEstimatedCost={showEstimatedCost}
        estimatedCost={estimatedCost}
        showError={showError}
        onRemove={onRemove}
      />
    );
  };
  return attachmentFile.type === "image_url" ? (
    renderAttachmentItem({
      blobURL: attachmentFile.image_url?.url!,
    })
  ) : (
    <AttachmentBlobUrlHook
      attachment={attachmentFile}
      passErrorToChildren={true}
      renderWhileLoading={true}
    >
      {renderAttachmentItem}
    </AttachmentBlobUrlHook>
  );
}
