import { AttachmentPreviewItem } from "./AttachmentPreviewItem.jsx";
import { UploadProgressTile } from "./UploadProgressTile.jsx";

import { CollapseDiagonalIcon } from "../../shared/icons/CollapseDiagonalIcon.jsx";

import { ImageViewerDialogView } from "./ImageViewerDialog.jsx";
import { AttachmentItem } from "./AttachmentItem.jsx";
import { useLingui } from "@lingui/react";
import { toast } from "react-hot-toast";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AttachmentBlobUrlHook, useAttachmentBlobUrl } from "./AttachmentBlobUrlHook.jsx";
import { estimatePromptCostUSD } from "../models/modelPricing.js";
import { ATTACHMENT_REF_TYPE } from "./AttachmentReferenceResolver.js";
import { getFileTypeLabel, isImageAttachment } from "./FileFormatAndMimeUtilities.js";

import { joinClassNames } from "../../shared/utils/joinClassNames.js";

const AttachmentRegistryContext = createContext({
  attachmentRegistry: {},
});

export const useAttachmentViewer = () => useContext(AttachmentRegistryContext);
export function AttachmentViewerProvider({
  attachmentRegistry,
  onViewAttachment,
  onViewImage,
  children,
}) {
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

const options = {
  scale: 1,
  x: 0,
  y: 0,
};

const clamp = (scale, number, limit) => Math.min(limit, Math.max(number, scale));

function zoomAtPoint({ view, scale, point }) {
  const nextScale = clamp(scale, 1, 8);
  const amount = nextScale / view.scale;
  return {
    scale: nextScale,
    x: point.x - (point.x - view.x) * amount,
    y: point.y - (point.y - view.y) * amount,
  };
}

function clampPan({ view, imageSize, stageSize }) {
  const maxOffsetX = Math.max(0, (imageSize.width * view.scale - stageSize.width) / 2);
  const maxOffsetY = Math.max(0, (imageSize.height * view.scale - stageSize.height) / 2);
  return {
    ...view,
    x: clamp(view.x, -maxOffsetX, maxOffsetX),
    y: clamp(view.y, -maxOffsetY, maxOffsetY),
  };
}

const text = "!cursor-zoom-in";
export const VIEWER_ICON_SIZE_CLASS = "h-[18px] w-[18px]";
export const VIEWER_BUTTON_CLASS =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 active:bg-white/25 disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

const getDistance = (point, otherPoint) =>
  Math.hypot(point.x - otherPoint.x, point.y - otherPoint.y);

const getMidpoint = (firstPoint, secondPoint) => ({
  x: (firstPoint.x + secondPoint.x) / 2,
  y: (firstPoint.y + secondPoint.y) / 2,
});

async function handleSrcName({ src, name }) {
  try {
    const response = await fetch(src);
    if (!response.ok) throw Error(`HTTP ${response.status}`);
    const objectUrl = URL.createObjectURL(await response.blob());
    const downloadLink = document.createElement("a");
    downloadLink.href = objectUrl;
    downloadLink.download = name || "image";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    URL.revokeObjectURL(objectUrl);
  } catch (error) {
    console.warn("Failed to download image, opening it instead:", error);
    window.open(src, "_blank", "noopener,noreferrer");
  }
}

export function useViewableImageProps() {
  const { _ } = useLingui();
  const { onViewImage } = useAttachmentViewer();
  const hasOnViewImage = !!onViewImage;
  return {
    getImageProps: ({ src, alt, name, className, enabled = true }) => {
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
        className: joinClassNames(className, text),
        onClick: (event) => {
          event.stopPropagation();
          onViewImage({
            src,
            alt,
            name,
          });
        },
        onKeyDown: (event) => {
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

export function ImageViewerDialog({
  attachment,
  src,
  alt = attachment?.metadata?.alt,
  name = attachment?.metadata?.name,
  imageClassName,
  onClose,
}) {
  const { _: translate } = useLingui();
  const { blobURL, loading } = useAttachmentBlobUrl(attachment);
  const imageURL = attachment ? blobURL || attachment.metadata?.base64 : src;
  const isImageUnavailable = !loading && !imageURL;
  const divRef = useRef(null);
  const imgRef = useRef(null);
  const pointersRef = useRef(new Map());
  const gestureRef = useRef(null);
  const lastTapRef = useRef(null);
  const [view, setView] = useState(options);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [imageStatus, setImageStatus] = useState("loading");
  const [isDownloading, setIsDownloading] = useState(false);
  const [show, setShow] = useState(true);
  const updateShow = useCallback(() => setShow(false), []);
  const imageName =
    name ||
    alt ||
    translate({
      id: "hG89Ed" /* Image */,
    });
  const isZoomed = view.scale > 1;
  const getStagePoint = useCallback(({ clientX, clientY }) => {
    const rect = divRef.current.getBoundingClientRect();
    return {
      x: clientX - rect.left - rect.width / 2,
      y: clientY - rect.top - rect.height / 2,
    };
  }, []);
  const applyView = useCallback(({ nextView, animated }) => {
    const current = divRef.current;
    const img = imgRef.current;
    if (current && img) {
      setIsAnimating(animated);
      setView(
        clampPan({
          view: nextView,
          imageSize: {
            width: img.offsetWidth,
            height: img.offsetHeight,
          },
          stageSize: {
            width: current.clientWidth,
            height: current.clientHeight,
          },
        }),
      );
    }
  }, []);
  const zoomBy = useCallback((scale) => {
    setIsAnimating(true);
    setView((view) => {
      const current = divRef.current;
      const img = imgRef.current;
      return current && img
        ? clampPan({
            view: zoomAtPoint({
              view,
              scale: view.scale * scale,
              point: {
                x: 0,
                y: 0,
              },
            }),
            imageSize: {
              width: img.offsetWidth,
              height: img.offsetHeight,
            },
            stageSize: {
              width: current.clientWidth,
              height: current.clientHeight,
            },
          })
        : view;
    });
  }, []);
  const resetView = useCallback(() => {
    setIsAnimating(true);
    setView(options);
  }, []);
  useEffect(() => {
    const handleKeydown = (event) => {
      if (!(event.metaKey || event.ctrlKey || event.altKey) && imageStatus === "loaded") {
        if (event.key === "+" || event.key === "=") {
          zoomBy(1.5);
        } else if (event.key === "-") {
          zoomBy(1 / 1.5);
        } else if (event.key === "0") {
          resetView();
        }
      }
    };
    const handleResize = () => {
      setIsAnimating(false);
      setView(options);
    };
    window.addEventListener("keydown", handleKeydown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeydown);
      window.removeEventListener("resize", handleResize);
    };
  }, [imageStatus, zoomBy, resetView]);
  useEffect(() => {
    const current = divRef.current;
    if (!current) return;
    const handleWheel = (event) => {
      event.preventDefault();
      if (imageStatus !== "loaded") return;
      const number = event.ctrlKey ? 0.01 : 0.0015;
      setIsAnimating(false);
      setView((view) => {
        const img = imgRef.current;
        return img
          ? clampPan({
              view: zoomAtPoint({
                view,
                scale: view.scale * Math.exp(-event.deltaY * number),
                point: getStagePoint(event),
              }),
              imageSize: {
                width: img.offsetWidth,
                height: img.offsetHeight,
              },
              stageSize: {
                width: current.clientWidth,
                height: current.clientHeight,
              },
            })
          : view;
      });
    };
    current.addEventListener("wheel", handleWheel, {
      passive: false,
    });
    return () => current.removeEventListener("wheel", handleWheel);
  }, [imageStatus, getStagePoint]);
  const startGesture = () => {
    const list = [...pointersRef.current.values()];
    if (list.length === 1) {
      gestureRef.current = {
        type: "pan",
        start: list[0],
        startView: view,
      };
    } else if (list.length === 2) {
      gestureRef.current = {
        type: "pinch",
        startDistance: getDistance(list[0], list[1]),
        startMidpoint: getMidpoint(list[0], list[1]),
        startView: view,
      };
    } else {
      gestureRef.current = null;
    }
  };
  const handlePointerCancel = (event) => {
    if (!pointersRef.current.has(event.pointerId)) return;
    const tap = gestureRef.current?.tap;
    pointersRef.current.delete(event.pointerId);
    setIsDragging(false);
    startGesture();
    if (event.type === "pointerup" && tap && !tap.moved) {
      const handleViewerTap = ({ event, tap }) => {
        const { point } = tap;
        if (!tap.onImage) return updateShow();
        const handleApplyView = () =>
          applyView({
            nextView: zoomAtPoint({
              view,
              scale: 2.5,
              point,
            }),
            animated: true,
          });
        if (event.pointerType === "mouse" && !isZoomed) {
          lastTapRef.current = null;
          handleApplyView();
          return;
        }
        const current = lastTapRef.current;
        if (
          !(
            current &&
            event.timeStamp - current.time < 300 &&
            getDistance(current.point, point) < 24
          )
        ) {
          lastTapRef.current = {
            time: event.timeStamp,
            point,
          };
          return;
        }
        lastTapRef.current = null;
        if (isZoomed) {
          resetView();
        } else {
          handleApplyView();
        }
      };
      handleViewerTap({
        event,
        tap,
      });
    }
  };
  return (
    <ImageViewerDialogView
      show={show}
      onClose={onClose}
      handleDialogClose={updateShow}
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
      handleSrcName={handleSrcName}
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
      handlePointerCancel={handlePointerCancel}
      isImageUnavailable={isImageUnavailable}
      alt={alt}
      setImageStatus={setImageStatus}
      isAnimating={isAnimating}
      imageClassName={imageClassName}
      isDragging={isDragging}
    />
  );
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
}) {
  const { _: translate } = useLingui();
  const { onViewAttachment } = useAttachmentViewer();
  const { getImageProps } = useViewableImageProps();
  const [isRenaming, setIsRenaming] = useState(false);
  const [metadataName, setMetadataName] = useState("");
  const inputRef = useRef(null);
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
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      finishRenaming();
    } else if (event.key === "Escape") {
      setIsRenaming(false);
    }
  };
  const handleAppendChild = async ({ blobURL }) => {
    const url = blobURL || metadata.base64;
    if (!url && !attachmentFile.text) return;
    const name = metadata.name || "download";
    try {
      let blob;
      if (url) {
        const response = await fetch(url);
        blob = await response.blob();
      } else
        blob = new Blob([attachmentFile.text], {
          type: "text/plain",
        });
      const objectUrl = URL.createObjectURL(blob);
      const downloadLink = document.createElement("a");
      downloadLink.href = objectUrl;
      downloadLink.download = name;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(objectUrl);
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
        ? estimatePromptCostUSD(attachmentFile.metadata.estimatedTokens, model, modelInfo)
        : 0,
    [attachmentFile?.metadata?.estimatedTokens, model, showEstimatedCost, modelInfo],
  );
  const renderAttachmentItem = ({ blobURL, error, loading: isLoading }) => {
    const src = blobURL || metadata.base64 || attachmentFile.image_url?.url;
    if (isImage && previewImage && !error)
      return (
        <AttachmentPreviewItem
          attachmentFile={attachmentFile}
          metadata={metadata}
          isLoading={isLoading}
          src={src}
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
      blobURL: attachmentFile.image_url?.url,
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
