import { zoomAtPoint, getDistance, getMidpoint } from "./imageViewerMath.ts";
import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import { CollapseDiagonalIcon } from "../../shared/icons/CollapseDiagonalIcon.tsx";
import { useLingui } from "@lingui/react";
import { useAttachmentBlobUrl } from "./AttachmentBlobUrlHook.tsx";
import { useImageViewerGestures } from "./useImageViewerGestures.ts";
import type { Attachment } from "../../shared/types";

export const VIEWER_ICON_SIZE_CLASS = "h-[18px] w-[18px]";

export const VIEWER_BUTTON_CLASS =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 active:bg-white/25 disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

export async function downloadImage({ src, name }: { src?: string; name?: string }) {
  try {
    const response = await fetch(src!);
    if (!response.ok) throw Error(`HTTP ${response.status}`);
    downloadBlob({ blob: await response.blob(), fileName: name || "image" });
  } catch (error) {
    console.warn("Failed to download image, opening it instead:", error);
    window.open(src, "_blank", "noopener,noreferrer");
  }
}

export interface ImageViewerDialogProps {
  attachment?: Attachment;
  src: any;
  alt?: string;
  name?: string;
  imageClassName: string;
  onClose: () => void;
}

export function useImageViewerDialog({
  attachment,
  src,
  alt = attachment?.metadata?.alt,
  name = attachment?.metadata?.name,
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
  return {
    show,
    updateShow,
    imageName,
    translate,
    zoomBy,
    imageStatus,
    isZoomed,
    buttonClassName: VIEWER_BUTTON_CLASS,
    loadingSpinnerClassName: VIEWER_ICON_SIZE_CLASS,
    view,
    resetView,
    CollapseIcon: CollapseDiagonalIcon,
    setIsDownloading,
    downloadImage,
    src: imageURL,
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
  };
}
