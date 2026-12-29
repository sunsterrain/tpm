import type { ComponentProps, MouseEventHandler, ReactNode, KeyboardEvent } from "react";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { DownloadIcon } from "../../shared/icons/DownloadIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { MinusIcon } from "../../shared/icons/MinusIcon.tsx";
import { Transition, Dialog } from "@headlessui/react";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { Trans, useLingui } from "@lingui/react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { FullScreenViewerPanel } from "../../shared/ui/layout/FullScreenViewerPanel.tsx";
import { ViewerDialogHeader } from "../../shared/ui/layout/ViewerDialogHeader.tsx";
import { ViewerDialogTitle } from "../../shared/ui/text/ViewerDialogTitle.tsx";
import { zoomAtPoint, getDistance, getMidpoint } from "./imageViewerMath.ts";
import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import { AttachmentPreviewItem } from "./AttachmentPreviewItem.tsx";
import { UploadProgressTile } from "./UploadProgressTile.tsx";
import { AttachmentItem } from "./AttachmentItem.tsx";
import { toast } from "react-hot-toast";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AttachmentBlobUrlHook } from "./AttachmentBlobUrlHook.tsx";
import { estimatePromptCostUSD } from "../models/modelPricing.ts";
import { ATTACHMENT_REF_TYPE } from "./AttachmentReferenceResolver.ts";
import { getFileTypeLabel, isImageAttachment } from "./FileFormatAndMimeUtilities.ts";
import type { Attachment, ContentPart, Model } from "../../shared/types";
import { useImageViewerDialog, downloadImage } from "./useImageViewerDialog.ts";
import type { ImageViewerDialogProps } from "./useImageViewerDialog.ts";

function ImageStage(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center flex-1 relative p-2 sm:p-6 overflow-hidden min-h-0 duration-200 select-none touch-none pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform ease-out group-data-[closed]:scale-95 motion-reduce:duration-0"
      {...props}
    />
  );
}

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

interface LocalInput {
  src: any;
  alt: string | null | undefined;
  name: string | undefined;
  className: string;
  enabled?: boolean;
}

export function useViewableImageProps() {
  const { _: translate } = useLingui();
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
          ? translate("View {label}", {
              label: altText,
            })
          : translate("View image"),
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

export function ImageViewerDialog(props: ImageViewerDialogProps) {
  const {
    attachment,
    onClose,
    name = attachment?.metadata?.name,
    alt = attachment?.metadata?.alt,
    imageClassName,
  } = props;
  const {
    show,
    updateShow,
    imageName,
    translate,
    zoomBy,
    imageStatus,
    isZoomed,
    buttonClassName,
    loadingSpinnerClassName,
    view,
    resetView,
    CollapseIcon,
    setIsDownloading,
    downloadImage,
    src,
    isDownloading,
    divRef,
    getStagePoint,
    pointersRef,
    startGesture,
    gestureRef,
    imgRef,
    getDistance,
    setIsDragging,
    applyView,
    getMidpoint,
    zoomAtPoint,
    handlePointerEnd,
    isImageUnavailable,
    setImageStatus,
    isAnimating,
    isDragging,
  } = useImageViewerDialog(props);

  return (
    <Transition appear={true} show={show} afterLeave={onClose}>
      <Dialog onClose={updateShow} className="relative z-[90]">
        <FullScreenViewerPanel data-element-id="image-viewer-dialog" transition={true}>
          <ViewerDialogHeader>
            <ViewerDialogTitle title={imageName}>{imageName}</ViewerDialogTitle>
            <div
              className="flex items-center shrink-0 rounded-full bg-white/10 p-0.5"
              role="group"
              aria-label={translate("Zoom")}
            >
              <button
                data-element-id="image-viewer-zoom-out-button"
                type="button"
                onClick={() => zoomBy(1 / 1.5)}
                disabled={imageStatus !== "loaded" || !isZoomed}
                aria-label={translate("Zoom out")}
                className={buttonClassName}
              >
                <MinusIcon className={loadingSpinnerClassName} />
              </button>
              <button
                data-element-id="image-viewer-zoom-in-button"
                type="button"
                onClick={() => zoomBy(1.5)}
                disabled={imageStatus !== "loaded" || view.scale >= 8}
                aria-label={translate("Zoom in")}
                className={buttonClassName}
              >
                <PlusIcon className={loadingSpinnerClassName} />
              </button>
              <button
                data-element-id="image-viewer-reset-zoom-button"
                type="button"
                onClick={resetView}
                disabled={imageStatus !== "loaded" || !isZoomed}
                aria-label={translate("Fit to screen")}
                className={buttonClassName}
              >
                <CollapseIcon className={loadingSpinnerClassName} />
              </button>
            </div>
            <div className="flex items-center shrink-0 gap-1">
              <button
                data-element-id="image-viewer-download-button"
                type="button"
                onClick={async () => {
                  setIsDownloading(true);
                  await downloadImage({
                    src,
                    name,
                  });
                  setIsDownloading(false);
                }}
                disabled={isDownloading}
                aria-label={translate("Download image")}
                className={buttonClassName}
              >
                {isDownloading ? (
                  <LoadingSpinner className={loadingSpinnerClassName} />
                ) : (
                  <DownloadIcon className={loadingSpinnerClassName} />
                )}
              </button>
              <button
                data-element-id="image-viewer-close-button"
                type="button"
                onClick={updateShow}
                aria-label={translate("Close image viewer")}
                data-autofocus={true}
                className={buttonClassName}
              >
                <CloseIcon className={loadingSpinnerClassName} />
              </button>
            </div>
          </ViewerDialogHeader>
          <ImageStage
            ref={divRef}
            onPointerDown={(event) => {
              if (event.pointerType === "mouse" && event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              const stagePoint = getStagePoint(event);
              pointersRef.current.set(event.pointerId, stagePoint);
              startGesture();
              const isSinglePointer = pointersRef.current.size === 1;
              if (gestureRef.current) {
                gestureRef.current.tap = isSinglePointer
                  ? {
                      point: stagePoint,
                      moved: false,
                      onImage: event.target === imgRef.current,
                    }
                  : null;
              }
            }}
            onPointerMove={(event) => {
              if (!pointersRef.current.has(event.pointerId)) return;
              const stagePoint = getStagePoint(event);
              pointersRef.current.set(event.pointerId, stagePoint);
              const gesture = gestureRef.current;
              if (!gesture) return;
              const activePointers = [...pointersRef.current.values()];
              if (gesture.tap && getDistance(stagePoint, gesture.tap.point) > 8) {
                gesture.tap.moved = true;
              }
              if (imageStatus === "loaded") {
                if (gesture.type === "pan") {
                  const deltaX = stagePoint.x - gesture.start.x;
                  const deltaY = stagePoint.y - gesture.start.y;
                  if (gesture.startView.scale <= 1) return;
                  setIsDragging(true);
                  applyView({
                    nextView: {
                      ...gesture.startView,
                      x: gesture.startView.x + deltaX,
                      y: gesture.startView.y + deltaY,
                    },
                    animated: false,
                  });
                } else if (gesture.type === "pinch" && activePointers.length === 2) {
                  const U10Result = getMidpoint(activePointers[0], activePointers[1]);
                  const nextView = zoomAtPoint({
                    view: gesture.startView,
                    scale:
                      (gesture.startView.scale *
                        getDistance(activePointers[0], activePointers[1])) /
                      gesture.startDistance,
                    point: gesture.startMidpoint,
                  });
                  applyView({
                    nextView: {
                      ...nextView,
                      x: nextView.x + U10Result.x - gesture.startMidpoint.x,
                      y: nextView.y + U10Result.y - gesture.startMidpoint.y,
                    },
                    animated: false,
                  });
                }
              }
            }}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
          >
            {imageStatus === "error" || isImageUnavailable ? (
              <div className="px-6 text-center text-sm text-white/80" role="alert">
                <Trans id="Unable to load this image." />
              </div>
            ) : (
              <img
                ref={imgRef}
                src={src}
                alt={alt || name || ""}
                draggable={false}
                onLoad={() => setImageStatus("loaded")}
                onError={() => setImageStatus("error")}
                style={{
                  transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
                  transition: isAnimating ? "transform 150ms ease-out" : "none",
                }}
                className={`max-w-full object-contain max-h-full ${imageStatus === "loaded" ? "" : "opacity-0"} ${joinClassNames(
                  imageClassName,
                  isZoomed ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in",
                )}`}
              />
            )}
            {imageStatus !== "loading" || isImageUnavailable ? null : (
              <div role="status" className="flex items-center justify-center absolute inset-0">
                <LoadingSpinner className="h-6 w-6" />
                <ScreenReaderText>
                  <Trans id="Loading image…" />
                </ScreenReaderText>
              </div>
            )}
          </ImageStage>
        </FullScreenViewerPanel>
      </Dialog>
    </Transition>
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
    (isImage ? translate("Image attachment") : translate("Attachment"));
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
      toast.error(translate("Failed to download the attachment."));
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
        ? translate("This attachment was deleted.")
        : translate("Attachment not found on this device.");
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
        translate={translate}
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
