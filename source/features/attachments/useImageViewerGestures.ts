import type { Translate } from "../../shared/types";
import { useRef, useState, useCallback, useEffect } from "react";
import {
  INITIAL_VIEW,
  clampPan,
  zoomAtPoint,
  getDistance,
  getMidpoint,
} from "./imageViewerMath.ts";

type Point = { x: number; y: number };
type ViewerPosition = Point & { scale: number };

/** What the fingers or the mouse are doing: dragging with one pointer or pinching with two. */
export type ViewerGesture = (
  | { type: "pan"; start: Point; startView: ViewerPosition }
  | { type: "pinch"; startDistance: number; startMidpoint: Point; startView: ViewerPosition }
) & {
  /** Set while the press can still turn out to be a tap. */
  tap?: { point: Point; moved: boolean; onImage: boolean } | null;
};

/** Zooming, panning and double-tapping the picture in the image viewer. */
export function useImageViewerGestures({
  name,
  alt,
  translate,
}: {
  name: string | undefined;
  alt: string;
  translate: Translate;
}) {
  const divRef = useRef<HTMLDivElement>(null!);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const pointersRef = useRef(new Map<any, any>());
  const gestureRef = useRef<ViewerGesture | null>(null);
  const lastTapRef = useRef<{ time: number; point: Point } | null>(null);
  const [view, setView] = useState(INITIAL_VIEW);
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
  const getStagePoint = useCallback(({ clientX, clientY }: { clientX: any; clientY: any }) => {
    const rect = divRef.current.getBoundingClientRect();
    return {
      x: clientX - rect.left - rect.width / 2,
      y: clientY - rect.top - rect.height / 2,
    };
  }, []);
  const applyView = useCallback(
    ({ nextView, animated }: { nextView: ReturnType<typeof zoomAtPoint>; animated: boolean }) => {
      const stage = divRef.current;
      const img = imgRef.current;
      if (stage && img) {
        setIsAnimating(animated);
        setView(
          clampPan({
            view: nextView,
            imageSize: {
              width: img.offsetWidth,
              height: img.offsetHeight,
            },
            stageSize: {
              width: stage.clientWidth,
              height: stage.clientHeight,
            },
          }),
        );
      }
    },
    [],
  );
  const zoomBy = useCallback((scale: number) => {
    setIsAnimating(true);
    setView((view) => {
      const stage = divRef.current;
      const img = imgRef.current;
      return stage && img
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
              width: stage.clientWidth,
              height: stage.clientHeight,
            },
          })
        : view;
    });
  }, []);
  const resetView = useCallback(() => {
    setIsAnimating(true);
    setView(INITIAL_VIEW);
  }, []);
  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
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
      setView(INITIAL_VIEW);
    };
    window.addEventListener("keydown", handleKeydown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeydown);
      window.removeEventListener("resize", handleResize);
    };
  }, [imageStatus, zoomBy, resetView]);
  useEffect(() => {
    const stage = divRef.current;
    if (!stage) return;
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (imageStatus !== "loaded") return;
      const zoomSpeed = event.ctrlKey ? 0.01 : 0.0015;
      setIsAnimating(false);
      setView((view) => {
        const img = imgRef.current;
        return img
          ? clampPan({
              view: zoomAtPoint({
                view,
                scale: view.scale * Math.exp(-event.deltaY * zoomSpeed),
                point: getStagePoint(event),
              }),
              imageSize: {
                width: img.offsetWidth,
                height: img.offsetHeight,
              },
              stageSize: {
                width: stage.clientWidth,
                height: stage.clientHeight,
              },
            })
          : view;
      });
    };
    stage.addEventListener("wheel", handleWheel, {
      passive: false,
    });
    return () => stage.removeEventListener("wheel", handleWheel);
  }, [imageStatus, getStagePoint]);
  const startGesture = () => {
    const activePointers = [...pointersRef.current.values()];
    if (activePointers.length === 1) {
      gestureRef.current = {
        type: "pan",
        start: activePointers[0],
        startView: view,
      };
    } else if (activePointers.length === 2) {
      gestureRef.current = {
        type: "pinch",
        startDistance: getDistance(activePointers[0], activePointers[1]),
        startMidpoint: getMidpoint(activePointers[0], activePointers[1]),
        startView: view,
      };
    } else {
      gestureRef.current = null;
    }
  };
  const handlePointerEnd = (event: any) => {
    if (!pointersRef.current.has(event.pointerId)) return;
    const tap = gestureRef.current?.tap;
    pointersRef.current.delete(event.pointerId);
    setIsDragging(false);
    startGesture();
    if (event.type === "pointerup" && tap && !tap.moved) {
      const handleViewerTap = ({ event, tap }: { event: any; tap: any }) => {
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
        const lastTap = lastTapRef.current;
        if (
          !(
            lastTap &&
            event.timeStamp - lastTap.time < 300 &&
            getDistance(lastTap.point, point) < 24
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
  return {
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
  };
}
