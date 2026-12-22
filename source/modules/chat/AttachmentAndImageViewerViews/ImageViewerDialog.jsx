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
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function ImageViewerDialogView({
  show,
  onClose,
  X: X10,
  Y: Y10,
  d: callback,
  ee: ee2,
  V: V10,
  Q: Q10,
  N: N10,
  C: C10,
  _,
  et: et2,
  WidthHeightView,
  K: K10,
  handleSrcName,
  z: value,
  name,
  F: F10,
  divRef,
  q: callback2,
  S: S10,
  er: er2,
  I: I10,
  imgRef,
  R: R10,
  P: P10,
  J: J10,
  U: U10,
  v: callback3,
  ea: ea2,
  B: B10,
  alt,
  $: $10,
  O: O10,
  imageClassName,
  H: H10,
}) {
  return (
    <Transition appear={true} show={show} afterLeave={onClose}>
      <Dialog onClose={X10} className="relative z-[90]">
        <DialogPanel
          data-element-id="image-viewer-dialog"
          transition={true}
          className="group fixed inset-0 flex flex-col bg-black/95 text-white backdrop-blur-md transition-opacity duration-200 ease-out data-[closed]:opacity-0 motion-reduce:duration-0"
        >
          <Stack
            layout="row"
            noShrink
            align="center"
            gap="2"
            px="3"
            pb="2"
            className="pt-[calc(env(safe-area-inset-top)+0.5rem)]"
            gapSm="3"
            pxSm="4"
          >
            <DialogTitle
              className="min-w-0 flex-1 truncate px-1 text-sm font-medium"
              title={Y10}
            >
              {Y10}
            </DialogTitle>
            <Stack
              role="group"
              aria-label={callback({
                id: "ACjxWW",
              })}
              layout="row"
              noShrink
              align="center"
              rounded="full"
              className="bg-white/10"
              padding="0.5"
            >
              <button
                data-element-id="image-viewer-zoom-out-button"
                type="button"
                onClick={() => ee2(1 / 1.5)}
                disabled={"loaded" !== V10 || !Q10}
                aria-label={callback({
                  id: "FjkaiT",
                })}
                className={N10}
              >
                <MinusIcon className={C10} />
              </button>
              <button
                data-element-id="image-viewer-zoom-in-button"
                type="button"
                onClick={() => ee2(1.5)}
                disabled={"loaded" !== V10 || _.scale >= 8}
                aria-label={callback({
                  id: "AWOSPo",
                })}
                className={N10}
              >
                <PlusIcon className={C10} />
              </button>
              <button
                data-element-id="image-viewer-reset-zoom-button"
                type="button"
                onClick={et2}
                disabled={"loaded" !== V10 || !Q10}
                aria-label={callback({
                  id: "1xdJD7",
                })}
                className={N10}
              >
                <WidthHeightView className={C10} />
              </button>
            </Stack>
            <Stack layout="row" noShrink align="center" gap="1">
              <button
                data-element-id="image-viewer-download-button"
                type="button"
                onClick={async () => {
                  K10(true);
                  await handleSrcName({
                    src: value,
                    name,
                  });
                  K10(false);
                }}
                disabled={F10}
                aria-label={callback({
                  id: "dhu12h",
                })}
                className={N10}
              >
                {F10 ? (
                  <LoadingSpinner className={C10} />
                ) : (
                  <DownloadIcon className={C10} />
                )}
              </button>
              <button
                data-element-id="image-viewer-close-button"
                type="button"
                onClick={X10}
                aria-label={callback({
                  id: "l49ujN",
                })}
                data-autofocus={true}
                className={N10}
              >
                <CloseIcon className={C10} />
              </button>
            </Stack>
          </Stack>
          <div
            ref={divRef}
            onPointerDown={(event) => {
              if ("mouse" === event.pointerType && 0 !== event.button) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              let callback2Result = callback2(event);
              S10.current.set(event.pointerId, callback2Result);
              er2();
              let matches = 1 === S10.current.size;
              I10.current &&
                (I10.current.tap = matches
                  ? {
                      point: callback2Result,
                      moved: false,
                      onImage: event.target === imgRef.current,
                    }
                  : null);
            }}
            onPointerMove={(event) => {
              if (!S10.current.has(event.pointerId)) return;
              let callback2Result = callback2(event);
              S10.current.set(event.pointerId, callback2Result);
              let current = I10.current;
              if (!current) return;
              let list = [...S10.current.values()];
              current.tap &&
                R10(callback2Result, current.tap.point) > 8 &&
                (current.tap.moved = true);
              if ("loaded" === V10) {
                if ("pan" === current.type) {
                  let amount = callback2Result.x - current.start.x,
                    amount2 = callback2Result.y - current.start.y;
                  if (current.startView.scale <= 1) return;
                  P10(true);
                  J10({
                    nextView: {
                      ...current.startView,
                      x: current.startView.x + amount,
                      y: current.startView.y + amount2,
                    },
                    animated: false,
                  });
                } else if ("pinch" === current.type && 2 === list.length) {
                  let U10Result = U10(list[0], list[1]),
                    callback3Result = callback3({
                      view: current.startView,
                      scale:
                        (current.startView.scale * R10(list[0], list[1])) /
                        current.startDistance,
                      point: current.startMidpoint,
                    });
                  J10({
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
            onPointerUp={ea2}
            onPointerCancel={ea2}
            className="relative flex min-h-0 flex-1 touch-none select-none items-center justify-center overflow-hidden p-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform duration-200 ease-out group-data-[closed]:scale-95 motion-reduce:duration-0 sm:p-6"
          >
            {"error" === V10 || B10 ? (
              <Stack
                role="alert"
                px="6"
                textAlign="center"
                textSize="sm"
                className="text-white/80"
              >
                <Trans id="0QFf90" />
              </Stack>
            ) : (
              <img
                ref={imgRef}
                src={value}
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
                  "loaded" === V10 ? "" : "opacity-0",
                  Q10
                    ? H10
                      ? "cursor-grabbing"
                      : "cursor-grab"
                    : "cursor-zoom-in",
                )}
              />
            )}
            {"loading" !== V10 || B10 ? null : (
              <Stack
                role="status"
                position="absolute"
                className="inset-0"
                layout="row"
                align="center"
                justify="center"
              >
                <LoadingSpinner className="h-6 w-6" />
                <Text srOnly>
                  <Trans id="YXowJ8" />
                </Text>
              </Stack>
            )}
          </div>
        </DialogPanel>
      </Dialog>
    </Transition>
  );
}
