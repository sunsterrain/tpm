import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { MinusIcon } from "../../icons/MinusIcon.jsx";
import {
  Transition,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { PlusIcon } from "../../ChatStorage.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";
export function ImageViewerDialogView({
  show,
  onClose,
  handleDialogClose,
  name2,
  d: callback,
  zoomBy,
  imageStatus,
  matches,
  buttonClassName,
  loadingSpinnerClassName,
  _,
  resetView,
  WidthHeightView,
  setFlag,
  handleSrcName,
  src,
  name,
  F10,
  divRef,
  getStagePoint,
  S10,
  startGesture,
  gestureRef,
  imgRef,
  getDistance,
  setFlag2,
  applyView,
  getMidpoint,
  zoomAtPoint,
  handlePointerCancel,
  isMissing,
  alt,
  setText: $10,
  O10,
  imageClassName,
  H10,
}) {
  return (
    <Transition appear={true} show={show} afterLeave={onClose}>
      <Dialog onClose={handleDialogClose} className="relative z-[90]">
        <DialogPanel
          data-element-id="image-viewer-dialog"
          transition={true}
          className="group fixed inset-0 flex flex-col bg-black/95 text-white backdrop-blur-md transition-opacity duration-200 ease-out data-[closed]:opacity-0 motion-reduce:duration-0"
        >
          <Row
            noShrink
            gap="2"
            px="3"
            pb="2"
            className="pt-[calc(env(safe-area-inset-top)+0.5rem)]"
            gapSm="3"
            pxSm="4"
          >
            <DialogTitle
              className="min-w-0 flex-1 truncate px-1 text-sm font-medium"
              title={name2}
            >
              {name2}
            </DialogTitle>
            <Row
              role="group"
              aria-label={callback({
                id: "ACjxWW" /* Zoom */,
              })}
              noShrink
              rounded="full"
              className="bg-white/10"
              padding="0.5"
            >
              <button
                data-element-id="image-viewer-zoom-out-button"
                type="button"
                onClick={() => zoomBy(1 / 1.5)}
                disabled={imageStatus !== "loaded" || !matches}
                aria-label={callback({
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
                disabled={imageStatus !== "loaded" || _.scale >= 8}
                aria-label={callback({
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
                aria-label={callback({
                  id: "1xdJD7" /* Fit to screen */,
                })}
                className={buttonClassName}
              >
                <WidthHeightView className={loadingSpinnerClassName} />
              </button>
            </Row>
            <Row noShrink gap="1">
              <button
                data-element-id="image-viewer-download-button"
                type="button"
                onClick={async () => {
                  setFlag(true);
                  await handleSrcName({
                    src,
                    name,
                  });
                  setFlag(false);
                }}
                disabled={F10}
                aria-label={callback({
                  id: "dhu12h" /* Download image */,
                })}
                className={buttonClassName}
              >
                {F10 ? (
                  <LoadingSpinner className={loadingSpinnerClassName} />
                ) : (
                  <DownloadIcon className={loadingSpinnerClassName} />
                )}
              </button>
              <button
                data-element-id="image-viewer-close-button"
                type="button"
                onClick={handleDialogClose}
                aria-label={callback({
                  id: "l49ujN" /* Close image viewer */,
                })}
                data-autofocus={true}
                className={buttonClassName}
              >
                <CloseIcon className={loadingSpinnerClassName} />
              </button>
            </Row>
          </Row>
          <div
            ref={divRef}
            onPointerDown={(event) => {
              if (event.pointerType === "mouse" && event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              const callback2Result = getStagePoint(event);
              S10.current.set(event.pointerId, callback2Result);
              startGesture();
              const matches = S10.current.size === 1;
              if (gestureRef.current) {
                gestureRef.current.tap = matches
                  ? {
                      point: callback2Result,
                      moved: false,
                      onImage: event.target === imgRef.current,
                    }
                  : null;
              }
            }}
            onPointerMove={(event) => {
              if (!S10.current.has(event.pointerId)) return;
              const callback2Result = getStagePoint(event);
              S10.current.set(event.pointerId, callback2Result);
              const current = gestureRef.current;
              if (!current) return;
              const list = [...S10.current.values()];
              if (
                current.tap &&
                getDistance(callback2Result, current.tap.point) > 8
              ) {
                current.tap.moved = true;
              }
              if (imageStatus === "loaded") {
                if (current.type === "pan") {
                  const amount = callback2Result.x - current.start.x;
                  const amount2 = callback2Result.y - current.start.y;
                  if (current.startView.scale <= 1) return;
                  setFlag2(true);
                  applyView({
                    nextView: {
                      ...current.startView,
                      x: current.startView.x + amount,
                      y: current.startView.y + amount2,
                    },
                    animated: false,
                  });
                } else if (current.type === "pinch" && list.length === 2) {
                  const U10Result = getMidpoint(list[0], list[1]);
                  const callback3Result = zoomAtPoint({
                    view: current.startView,
                    scale:
                      (current.startView.scale *
                        getDistance(list[0], list[1])) /
                      current.startDistance,
                    point: current.startMidpoint,
                  });
                  applyView({
                    nextView: {
                      ...callback3Result,
                      x:
                        callback3Result.x +
                        U10Result.x -
                        current.startMidpoint.x,
                      y:
                        callback3Result.y +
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
            className="relative flex min-h-0 flex-1 touch-none select-none items-center justify-center overflow-hidden p-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform duration-200 ease-out group-data-[closed]:scale-95 motion-reduce:duration-0 sm:p-6"
          >
            {imageStatus === "error" || isMissing ? (
              <Stack
                role="alert"
                px="6"
                textAlign="center"
                textSize="sm"
                className="text-white/80"
              >
                <Trans id="0QFf90" /* Unable to load this image. */ />
              </Stack>
            ) : (
              <img
                ref={imgRef}
                src={src}
                alt={alt || name || ""}
                draggable={false}
                onLoad={() => $10("loaded")}
                onError={() => $10("error")}
                style={{
                  transform: `translate3d(${_.x}px, ${_.y}px, 0) scale(${_.scale})`,
                  transition: O10 ? "transform 150ms ease-out" : "none",
                }}
                className={joinClassNames(
                  "max-h-full max-w-full object-contain",
                  imageClassName,
                  imageStatus === "loaded" ? "" : "opacity-0",
                  matches
                    ? H10
                      ? "cursor-grabbing"
                      : "cursor-grab"
                    : "cursor-zoom-in",
                )}
              />
            )}
            {imageStatus !== "loading" || isMissing ? null : (
              <CenteredRow
                role="status"
                position="absolute"
                className="inset-0"
              >
                <LoadingSpinner className="h-6 w-6" />
                <ScreenReaderText>
                  <Trans id="YXowJ8" /* Loading image… */ />
                </ScreenReaderText>
              </CenteredRow>
            )}
          </div>
        </DialogPanel>
      </Dialog>
    </Transition>
  );
}
