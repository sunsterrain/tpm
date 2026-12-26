import { Box } from "../../shared/ui/Box.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { DownloadIcon } from "../../shared/icons/DownloadIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { MinusIcon } from "../../shared/icons/MinusIcon.jsx";
import { Transition, Dialog } from "@headlessui/react";
import { PlusIcon } from "../../shared/icons/PlusIcon.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { FullScreenViewerPanel } from "../../shared/ui/layout/FullScreenViewerPanel.jsx";
import { ViewerDialogHeader } from "../../shared/ui/layout/ViewerDialogHeader.jsx";
import { ViewerDialogTitle } from "../../shared/ui/text/ViewerDialogTitle.jsx";
import { ImageLoadError, ImageStage, ZoomControls } from "./ImageViewerDialogElements.jsx";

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
}) {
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
