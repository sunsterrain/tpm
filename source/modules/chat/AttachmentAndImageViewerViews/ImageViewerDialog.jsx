import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { MinusIcon } from "../../icons/MinusIcon.jsx";
import { Transition, Dialog } from "@headlessui/react";
import { PlusIcon } from "../../ChatStorage.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";

import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";

import { FullScreenViewerPanel } from "../../components/layout/FullScreenViewerPanel.jsx";
import { ViewerDialogHeader } from "../../components/layout/ViewerDialogHeader.jsx";
import { ViewerDialogTitle } from "../../components/text/ViewerDialogTitle.jsx";
import {
  ImageLoadError,
  ImageStage,
  ZoomControls,
} from "./ImageViewerDialogElements.jsx";
export function ImageViewerDialogView({
  show,
  onClose,
  handleDialogClose,
  imageName,
  d: translate,
  zoomBy,
  imageStatus,
  matches,
  buttonClassName,
  loadingSpinnerClassName,
  view,
  resetView,
  WidthHeightView,
  setIsDownloading,
  handleSrcName,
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
  handlePointerCancel,
  isImageUnavailable,
  alt,
  setText: $10,
  isAnimating,
  imageClassName,
  isDragging,
}) {
  return (
    <Transition appear={true} show={show} afterLeave={onClose}>
      <Dialog onClose={handleDialogClose} className="relative z-[90]">
        <FullScreenViewerPanel
          data-element-id="image-viewer-dialog"
          transition={true}
        >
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
                disabled={imageStatus !== "loaded" || !matches}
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
                disabled={imageStatus !== "loaded" || !matches}
                aria-label={translate({
                  id: "1xdJD7" /* Fit to screen */,
                })}
                className={buttonClassName}
              >
                <WidthHeightView className={loadingSpinnerClassName} />
              </button>
            </ZoomControls>
            <Row noShrink gap="1">
              <button
                data-element-id="image-viewer-download-button"
                type="button"
                onClick={async () => {
                  setIsDownloading(true);
                  await handleSrcName({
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
                onClick={handleDialogClose}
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
              const matches = pointersRef.current.size === 1;
              if (gestureRef.current) {
                gestureRef.current.tap = matches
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
              const current = gestureRef.current;
              if (!current) return;
              const list = [...pointersRef.current.values()];
              if (
                current.tap &&
                getDistance(stagePoint, current.tap.point) > 8
              ) {
                current.tap.moved = true;
              }
              if (imageStatus === "loaded") {
                if (current.type === "pan") {
                  const amount = stagePoint.x - current.start.x;
                  const deltaY = stagePoint.y - current.start.y;
                  if (current.startView.scale <= 1) return;
                  setIsDragging(true);
                  applyView({
                    nextView: {
                      ...current.startView,
                      x: current.startView.x + amount,
                      y: current.startView.y + deltaY,
                    },
                    animated: false,
                  });
                } else if (current.type === "pinch" && list.length === 2) {
                  const U10Result = getMidpoint(list[0], list[1]);
                  const zoomAtPointResult = zoomAtPoint({
                    view: current.startView,
                    scale:
                      (current.startView.scale *
                        getDistance(list[0], list[1])) /
                      current.startDistance,
                    point: current.startMidpoint,
                  });
                  applyView({
                    nextView: {
                      ...zoomAtPointResult,
                      x:
                        zoomAtPointResult.x +
                        U10Result.x -
                        current.startMidpoint.x,
                      y:
                        zoomAtPointResult.y +
                        U10Result.y -
                        current.startMidpoint.y,
                    },
                    animated: false,
                  });
                }
              }
            }}
            onPointerUp={handlePointerCancel}
            onPointerCancel={handlePointerCancel}
          >
            {imageStatus === "error" || isImageUnavailable ? (
              <ImageLoadError role="alert">
                <Trans id="0QFf90" /* Unable to load this image. */ />
              </ImageLoadError>
            ) : (
              <img
                ref={imgRef}
                src={src}
                alt={alt || name || ""}
                draggable={false}
                onLoad={() => $10("loaded")}
                onError={() => $10("error")}
                style={{
                  transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
                  transition: isAnimating ? "transform 150ms ease-out" : "none",
                }}
                className={joinClassNames(
                  "max-h-full max-w-full object-contain",
                  imageClassName,
                  imageStatus === "loaded" ? "" : "opacity-0",
                  matches
                    ? isDragging
                      ? "cursor-grabbing"
                      : "cursor-grab"
                    : "cursor-zoom-in",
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
