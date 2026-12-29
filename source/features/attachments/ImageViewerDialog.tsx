import type { ViewerGesture } from "./useImageViewerGestures.ts";
import type { Translate } from "../../shared/types";
import { Box } from "../../shared/ui/Box.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { DownloadIcon } from "../../shared/icons/DownloadIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { MinusIcon } from "../../shared/icons/MinusIcon.tsx";
import { Transition, Dialog } from "@headlessui/react";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { FullScreenViewerPanel } from "../../shared/ui/layout/FullScreenViewerPanel.tsx";
import { ViewerDialogHeader } from "../../shared/ui/layout/ViewerDialogHeader.tsx";
import { ViewerDialogTitle } from "../../shared/ui/text/ViewerDialogTitle.tsx";
import { ImageLoadError, ImageStage, ZoomControls } from "./ImageViewerDialogElements.tsx";
import type {
  INITIAL_VIEW,
  getMidpoint as getMidpointValue,
  zoomAtPoint as zoomAtPointValue,
} from "./imageViewerMath.ts";
import type {
  Dispatch,
  ElementType,
  MouseEvent,
  MouseEventHandler,
  PointerEvent,
  ReactNode,
  RefObject,
  SetStateAction,
} from "react";

interface ImageViewerDialogViewProps {
  show: boolean;
  onClose: () => void;
  updateShow: (event: boolean | MouseEvent<HTMLButtonElement>) => void;
  imageName: ReactNode;
  translate: Translate;
  zoomBy: (scale: number) => void;
  imageStatus: string;
  isZoomed: boolean;
  buttonClassName: string;
  loadingSpinnerClassName: string;
  view: typeof INITIAL_VIEW;
  resetView: MouseEventHandler<HTMLButtonElement>;
  CollapseIcon: ElementType<any>;
  setIsDownloading: Dispatch<SetStateAction<boolean>>;
  downloadImage: (value: { src: string; name: string | undefined }) => void;
  src: string;
  name: string | undefined;
  isDownloading: boolean;
  divRef: RefObject<HTMLDivElement>;
  getStagePoint: (event: PointerEvent<any>) => { x: number; y: number };
  pointersRef: RefObject<Map<any, any>>;
  startGesture: () => void;
  gestureRef: RefObject<ViewerGesture | null>;
  imgRef: RefObject<HTMLImageElement | null>;
  getDistance: (point: { x: number; y: number }, otherPoint: any) => number;
  setIsDragging: Dispatch<SetStateAction<boolean>>;
  applyView: (value: any) => void;
  getMidpoint: (firstPoint: any, secondPoint: any) => ReturnType<typeof getMidpointValue>;
  zoomAtPoint: (value: {
    view: any;
    scale: number;
    point: any;
  }) => ReturnType<typeof zoomAtPointValue>;
  handlePointerEnd: (event: PointerEvent<any>) => void;
  isImageUnavailable: boolean;
  alt: string;
  setImageStatus: Dispatch<SetStateAction<string>>;
  isAnimating: boolean;
  imageClassName: string;
  isDragging: boolean;
}

export function ImageViewerDialogView({
  show,
  onClose,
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
  name,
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
  alt,
  setImageStatus,
  isAnimating,
  imageClassName,
  isDragging,
}: ImageViewerDialogViewProps) {
  return (
    <Transition appear={true} show={show} afterLeave={onClose}>
      <Dialog onClose={updateShow} className="relative z-[90]">
        <FullScreenViewerPanel data-element-id="image-viewer-dialog" transition={true}>
          <ViewerDialogHeader>
            <ViewerDialogTitle title={imageName}>{imageName}</ViewerDialogTitle>
            <ZoomControls
              role="group"
              aria-label={translate({
                id: "ACjxWW" /* Zoom */,
              })}
            >
              <button
                data-element-id="image-viewer-zoom-out-button"
                type="button"
                onClick={() => zoomBy(1 / 1.5)}
                disabled={imageStatus !== "loaded" || !isZoomed}
                aria-label={translate({
                  id: "FjkaiT" /* Zoom out */,
                })}
                className={buttonClassName}
              >
                <MinusIcon className={loadingSpinnerClassName} />
              </button>
              <button
                data-element-id="image-viewer-zoom-in-button"
                type="button"
                onClick={() => zoomBy(1.5)}
                disabled={imageStatus !== "loaded" || view.scale >= 8}
                aria-label={translate({
                  id: "AWOSPo" /* Zoom in */,
                })}
                className={buttonClassName}
              >
                <PlusIcon className={loadingSpinnerClassName} />
              </button>
              <button
                data-element-id="image-viewer-reset-zoom-button"
                type="button"
                onClick={resetView}
                disabled={imageStatus !== "loaded" || !isZoomed}
                aria-label={translate({
                  id: "1xdJD7" /* Fit to screen */,
                })}
                className={buttonClassName}
              >
                <CollapseIcon className={loadingSpinnerClassName} />
              </button>
            </ZoomControls>
            <Row noShrink gap="1">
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
                aria-label={translate({
                  id: "dhu12h" /* Download image */,
                })}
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
                aria-label={translate({
                  id: "l49ujN" /* Close image viewer */,
                })}
                data-autofocus={true}
                className={buttonClassName}
              >
                <CloseIcon className={loadingSpinnerClassName} />
              </button>
            </Row>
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
              <ImageLoadError role="alert">
                <Trans id="0QFf90" /* Unable to load this image. */ />
              </ImageLoadError>
            ) : (
              <Box
                as="img"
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
                maxWidth="full"
                fit="contain"
                maxHeight="full"
                opacity={imageStatus === "loaded" ? undefined : "none"}
                className={joinClassNames(
                  imageClassName,
                  isZoomed ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in",
                )}
              />
            )}
            {imageStatus !== "loading" || isImageUnavailable ? null : (
              <CenteredRow role="status" position="absolute" edges="all">
                <LoadingSpinner className="h-6 w-6" />
                <ScreenReaderText>
                  <Trans id="YXowJ8" /* Loading image… */ />
                </ScreenReaderText>
              </CenteredRow>
            )}
          </ImageStage>
        </FullScreenViewerPanel>
      </Dialog>
    </Transition>
  );
}
