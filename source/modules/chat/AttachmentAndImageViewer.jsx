import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ImageViewerDialogView } from "./AttachmentAndImageViewerViews/ImageViewerDialog.jsx";
import { AttachmentItem } from "./AttachmentAndImageViewerViews/AttachmentItem.jsx";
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
import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.jsx";
import "../attachments/AttachmentTypeIcon.jsx";
import { useAttachmentBlobUrl } from "../attachments/AttachmentBlobUrlHook.jsx";
import "../icons/DownloadIcon.jsx";
import "../icons/MinusIcon.jsx";
import "../ChatStorage.jsx";
import { estimatePromptCostUSD } from "../ChatUtilities.jsx";
import "../icons/EditPencilIcon.jsx";
import "../icons/ChevronRightIcon.jsx";
import { ATTACHMENT_REF_TYPE } from "./AttachmentReferenceResolver.jsx";
import {
  getFileTypeLabel,
  isImageAttachment,
} from "../attachments/FileFormatAndMimeUtilities.jsx";
import { AttachmentRemoveButton } from "../components/Attachments/AttachmentRemoveButton.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
function ProgressNameView({ progress, name, borderRadius = 8 }) {
  const number = Math.min(100, Math.max(0, 100 * progress));
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      role="progressbar"
      aria-label={name}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.floor(number)}
      fill="none"
    >
      <rect
        x="0.75"
        y="0.75"
        width="calc(100% - 1.5px)"
        height="calc(100% - 1.5px)"
        rx={borderRadius - 0.75}
        strokeWidth="1.5"
        className="stroke-slate-300 dark:stroke-slate-600"
      />
      {number > 0 ? (
        <rect
          x="0.75"
          y="0.75"
          width="calc(100% - 1.5px)"
          height="calc(100% - 1.5px)"
          rx={borderRadius - 0.75}
          pathLength="100"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="100"
          strokeDashoffset={100 - number}
          className="stroke-blue-500 transition-[stroke-dashoffset] duration-200 ease-out motion-reduce:transition-none dark:stroke-blue-400"
        />
      ) : null}
    </svg>
  );
}
const AttachmentRegistryContext = createContext({
  attachmentRegistry: {},
});
const useAttachmentViewer = () => useContext(AttachmentRegistryContext);
function AttachmentViewerProvider({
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
function CollapseDiagonalIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <path
        d="M8 7.25V2.75C8 2.33579 7.66421 2 7.25 2C6.83579 2 6.5 2.33579 6.5 2.75V5.43934L3.28033 2.21967C2.98744 1.92678 2.51256 1.92678 2.21967 2.21967C1.92678 2.51256 1.92678 2.98744 2.21967 3.28033L5.43934 6.5H2.75C2.33579 6.5 2 6.83579 2 7.25C2 7.66421 2.33579 8 2.75 8H7.25C7.35169 8 7.44866 7.97976 7.53709 7.94309C7.62555 7.90649 7.70842 7.85224 7.78033 7.78033C7.85224 7.70842 7.90649 7.62555 7.94309 7.53709C7.97976 7.44866 8 7.35169 8 7.25Z"
        fill="currentColor"
      />
      <path
        d="M10.4629 10.0569C10.5513 10.0202 10.6483 10 10.75 10H15.25C15.6642 10 16 10.3358 16 10.75C16 11.1642 15.6642 11.5 15.25 11.5H12.5607L15.7803 14.7197C16.0732 15.0126 16.0732 15.4874 15.7803 15.7803C15.4874 16.0732 15.0126 16.0732 14.7197 15.7803L11.5 12.5607V15.25C11.5 15.6642 11.1642 16 10.75 16C10.3358 16 10 15.6642 10 15.25V10.75C10 10.5454 10.0819 10.3599 10.2148 10.2246C10.218 10.2213 10.2213 10.218 10.2246 10.2148C10.2953 10.1453 10.3765 10.0927 10.4629 10.0569Z"
        fill="currentColor"
      />
    </SvgIcon>
  );
}
const options = {
  scale: 1,
  x: 0,
  y: 0,
};
const clamp = (scale, number, limit) =>
  Math.min(limit, Math.max(number, scale));
function zoomAtPoint({ view, scale, point }) {
  const clampResult = clamp(scale, 1, 8);
  const amount = clampResult / view.scale;
  return {
    scale: clampResult,
    x: point.x - (point.x - view.x) * amount,
    y: point.y - (point.y - view.y) * amount,
  };
}
function clampPan({ view, imageSize, stageSize }) {
  const maxOffsetX = Math.max(
    0,
    (imageSize.width * view.scale - stageSize.width) / 2,
  );
  const maxOffsetY = Math.max(
    0,
    (imageSize.height * view.scale - stageSize.height) / 2,
  );
  return {
    ...view,
    x: clamp(view.x, -maxOffsetX, maxOffsetX),
    y: clamp(view.y, -maxOffsetY, maxOffsetY),
  };
}
const text = "!cursor-zoom-in";
const VIEWER_ICON_SIZE_CLASS = "h-[18px] w-[18px]";
const VIEWER_BUTTON_CLASS =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 active:bg-white/25 disabled:opacity-40 disabled:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";
const getDistance = (point, point2) =>
  Math.hypot(point.x - point2.x, point.y - point2.y);
const getMidpoint = (firstPoint, secondPoint) => ({
  x: (firstPoint.x + secondPoint.x) / 2,
  y: (firstPoint.y + secondPoint.y) / 2,
});
async function handleSrcName({ src, name }) {
  try {
    const response = await fetch(src);
    if (!response.ok) throw Error(`HTTP ${response.status}`);
    const objectUrl = URL.createObjectURL(await response.blob());
    const element = document.createElement("a");
    element.href = objectUrl;
    element.download = name || "image";
    document.body.appendChild(element);
    element.click();
    element.remove();
    URL.revokeObjectURL(objectUrl);
  } catch (error) {
    console.warn("Failed to download image, opening it instead:", error);
    window.open(src, "_blank", "noopener,noreferrer");
  }
}
function useViewableImageProps() {
  const { _ } = useLingui();
  const { onViewImage } = useAttachmentViewer();
  const isMissing = !!onViewImage;
  return {
    getImageProps: ({ src, alt, name, className, enabled = true }) => {
      if (!isMissing || !enabled || !src)
        return {
          className,
        };
      const alt2 = alt || name;
      return {
        role: "button",
        tabIndex: 0,
        "aria-label": alt2
          ? _({
              id: "W3w_Rf" /* View {label} */,
              values: {
                label: alt2,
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
function ImageViewerDialog({
  attachment,
  src,
  alt = attachment?.metadata?.alt,
  name = attachment?.metadata?.name,
  imageClassName,
  onClose,
}) {
  const { _: translate } = useLingui();
  const { blobURL, loading } = useAttachmentBlobUrl(attachment);
  const blobURL2 = attachment ? blobURL || attachment.metadata?.base64 : src;
  const isMissing = !loading && !blobURL2;
  const divRef = useRef(null);
  const imgRef = useRef(null);
  const pointersRef = useRef(new Map());
  const gestureRef = useRef(null);
  const lastTapRef = useRef(null);
  const [_, setView] = useState(options);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [imageStatus, setImageStatus] = useState("loading");
  const [isDownloading, setIsDownloading] = useState(false);
  const [show, setShow] = useState(true);
  const updateShow = useCallback(() => setShow(false), []);
  const name2 =
    name ||
    alt ||
    translate({
      id: "hG89Ed" /* Image */,
    });
  const matches = _.scale > 1;
  const getStagePoint = useCallback(({ clientX, clientY }) => {
    const rect = divRef.current.getBoundingClientRect();
    return {
      x: clientX - rect.left - rect.width / 2,
      y: clientY - rect.top - rect.height / 2,
    };
  }, []);
  const applyView = useCallback(({ nextView, animated }) => {
    const current = divRef.current;
    const current2 = imgRef.current;
    if (current && current2) {
      setIsAnimating(animated);
      setView(
        clampPan({
          view: nextView,
          imageSize: {
            width: current2.offsetWidth,
            height: current2.offsetHeight,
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
      const current2 = imgRef.current;
      return current && current2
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
              width: current2.offsetWidth,
              height: current2.offsetHeight,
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
      if (
        !(event.metaKey || event.ctrlKey || event.altKey) &&
        imageStatus === "loaded"
      ) {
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
        const current2 = imgRef.current;
        return current2
          ? clampPan({
              view: zoomAtPoint({
                view,
                scale: view.scale * Math.exp(-event.deltaY * number),
                point: getStagePoint(event),
              }),
              imageSize: {
                width: current2.offsetWidth,
                height: current2.offsetHeight,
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
        startView: _,
      };
    } else if (list.length === 2) {
      gestureRef.current = {
        type: "pinch",
        startDistance: getDistance(list[0], list[1]),
        startMidpoint: getMidpoint(list[0], list[1]),
        startView: _,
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
      (({ event, tap }) => {
        const { point } = tap;
        if (!tap.onImage) return updateShow();
        const handleApplyView = () =>
          applyView({
            nextView: zoomAtPoint({
              view: _,
              scale: 2.5,
              point,
            }),
            animated: true,
          });
        if (event.pointerType === "mouse" && !matches) {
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
        if (matches) {
          resetView();
        } else {
          handleApplyView();
        }
      })({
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
      name2={name2}
      d={translate}
      zoomBy={zoomBy}
      imageStatus={imageStatus}
      matches={matches}
      buttonClassName={VIEWER_BUTTON_CLASS}
      loadingSpinnerClassName={VIEWER_ICON_SIZE_CLASS}
      view={_}
      resetView={resetView}
      WidthHeightView={CollapseDiagonalIcon}
      setFlag={setIsDownloading}
      handleSrcName={handleSrcName}
      src={blobURL2}
      name={name}
      isDownloading={isDownloading}
      divRef={divRef}
      getStagePoint={getStagePoint}
      pointersRef={pointersRef}
      startGesture={startGesture}
      gestureRef={gestureRef}
      imgRef={imgRef}
      getDistance={getDistance}
      setFlag2={setIsDragging}
      applyView={applyView}
      getMidpoint={getMidpoint}
      zoomAtPoint={zoomAtPoint}
      handlePointerCancel={handlePointerCancel}
      isMissing={isMissing}
      alt={alt}
      setText={setImageStatus}
      isAnimating={isAnimating}
      imageClassName={imageClassName}
      isDragging={isDragging}
    />
  );
}
function AttachmentAndImageViewer({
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
  const isImageAttachmentResult = isImageAttachment(attachmentFile);
  const name =
    attachmentFile.metadata?.name ||
    (isImageAttachmentResult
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
  const handleGlobal = () => {
    setMetadataName(attachmentFile.metadata?.name || "clipboard.txt");
    setIsRenaming(true);
  };
  const updateFlag = () => {
    const trimmed = metadataName.trim();
    if (trimmed && trimmed !== attachmentFile.metadata?.name) {
      onRename?.(trimmed);
    }
    setIsRenaming(false);
  };
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      updateFlag();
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
      const element = document.createElement("a");
      element.href = objectUrl;
      element.download = name;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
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
        ? estimatePromptCostUSD(
            attachmentFile.metadata.estimatedTokens,
            model,
            modelInfo,
          )
        : 0,
    [
      attachmentFile?.metadata?.estimatedTokens,
      model,
      showEstimatedCost,
      modelInfo,
    ],
  );
  const renderAttachmentItem = ({ blobURL, error, loading: loading2 }) => {
    const src = blobURL || metadata.base64 || attachmentFile.image_url?.url;
    if (isImageAttachmentResult && previewImage && !error)
      return (
        <Stack
          data-element-id="attachment-item"
          data-element-key={attachmentFile.id || metadata.localBlobID}
          layout="row"
          align="center"
          position="relative"
          maxWidth="full"
          isolate
          className="group/attachment h-[60px]"
        >
          <Box
            line="slate"
            overflow="hidden"
            bordered
            fullHeight
            className="rounded-[8px]"
          >
            {loading2 && !src ? (
              <Box fill="slate" fullHeight className="w-[60px]" />
            ) : (
              <img
                src={src}
                alt={metadata.alt || name}
                {...getImageProps({
                  src,
                  alt: metadata.alt,
                  name,
                  className: "h-full w-auto min-w-[60px] object-cover",
                  enabled: allowPreview && !loading,
                })}
              />
            )}
          </Box>
          {loading ? (
            <>
              <Stack
                layout="row"
                align="center"
                justify="center"
                position="absolute"
                tone="white"
                layer="10"
                edges="all"
                className="rounded-[8px] bg-slate-900/50"
              >
                <LoadingSpinner />
              </Stack>
              {hasProgress ? (
                <ProgressNameView progress={uploadProgress} name={name} />
              ) : null}
            </>
          ) : null}
          {onRemove ? (
            <AttachmentRemoveButton
              type="button"
              onClick={onRemove}
              aria-label={translate({
                id: "HLazKQ" /* Remove {name} */,
                values: {
                  name,
                },
              })}
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </AttachmentRemoveButton>
          ) : null}
          {showError ? (
            <Text
              fill="page"
              edges="bottomEnd"
              rounded="full"
              padding="0.5"
              position="absolute"
              layer="20"
              className="text-amber-500"
              data-tooltip-id="global"
              data-tooltip-content={translate({
                id: "YAbrGo" /* This attachment is not synced to the cloud */,
              })}
            >
              <WarningTriangleIcon className="h-4 w-4" />
            </Text>
          ) : null}
        </Stack>
      );
    const isMissing =
      !error &&
      (isImageAttachmentResult && previewImage
        ? src
        : metadata.thumbnailBase64);
    const isMissing2 =
      allowPreview &&
      !!onViewAttachment &&
      !loading &&
      !loading2 &&
      !isRenaming;
    const _10Result =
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
        isMissing={isMissing2}
        loading={loading}
        hasProgress={hasProgress}
        ProgressNameView={ProgressNameView}
        uploadProgress={uploadProgress}
        name={name}
        _={translate}
        onViewAttachment={onViewAttachment}
        error={error}
        isMissing2={isMissing}
        isImageAttachmentResult={isImageAttachmentResult}
        isRenaming={isRenaming}
        inputRef={inputRef}
        metadataName={metadataName}
        setText={setMetadataName}
        handleBlur={updateFlag}
        handleKeyDown={handleKeyDown}
        onRename={onRename}
        handleGlobal={handleGlobal}
        showDownload={showDownload}
        handleAppendChild={handleAppendChild}
        blobURL={blobURL}
        showPasteAsText={showPasteAsText}
        onPasteAsText={onPasteAsText}
        value2={_10Result}
        fileTypeLabel={fileTypeLabel}
        showEstimatedCost={showEstimatedCost}
        Y10={estimatedCost}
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
export { AttachmentViewerProvider, useAttachmentViewer };
export { CollapseDiagonalIcon };
export { ImageViewerDialog, VIEWER_BUTTON_CLASS, VIEWER_ICON_SIZE_CLASS };
export { useViewableImageProps };
export { AttachmentAndImageViewer };
