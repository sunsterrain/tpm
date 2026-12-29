import { useChatRightPanelWidth } from "../../settings/appearancePreferences.ts";
import {
  RightToLeftLayoutUtilities,
  isRtlDocument,
} from "../../../i18n/RightToLeftLayoutUtilities.ts";
import { Transition } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { useEffect, useRef, useState } from "react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { PointerEvent, ReactNode, CSSProperties } from "react";

type ChatRightPanelFrameProps = Omit<StackProps, "resizing" | "style"> & {
  resizing: boolean;
  style?: CSSProperties;
};

function ChatRightPanelFrame({ resizing, ...props }: ChatRightPanelFrameProps) {
  return (
    <Box
      fill="page"
      edges="topEnd"
      noShrink
      minZero
      position="fixed"
      overflow="hidden"
      fullHeight
      layer="70"
      shadow="lg"
      duration="300"
      className={joinClassNames(
        "motion-reduce:duration-0 data-[closed]:opacity-0 max-lg:data-[closed]:translate-x-full rtl:max-lg:data-[closed]:-translate-x-full lg:data-[closed]:basis-0",
        resizing ? "!transition-none select-none" : "",
      )}
      {...props}
    />
  );
}

function ChatRightPanelResizeButton(props: StackProps) {
  return (
    <Box
      position="absolute"
      hidden
      cursor="resize"
      layer="20"
      edges="row"
      insetTo="start"
      className="w-1.5 touch-none lg:block hover:bg-blue-500/50 focus-visible:bg-blue-500/50 focus-visible:outline-none"
      {...props}
    />
  );
}

function PanelResizeHandle(props: StackProps) {
  return <Box position="fixed" cursor="resize" layer="10" edges="all" {...props} />;
}

interface ChatRightPanelProps {
  open: boolean;
  children: ReactNode;
  maxWidth: number;
}

export function ChatRightPanel({ open, children, maxWidth }: ChatRightPanelProps) {
  const [chatRightPanelWidth, setChatRightPanelWidth] = useChatRightPanelWidth(null);
  const [panelContent, setPanelContent] = useState<{
    children: ReactNode;
    maxWidth: number;
    width: any;
  } | null>(null);
  const [availableWidth, setAvailableWidth] = useState(0);
  const [width, setWidth] = useState<number | null>(null);
  const [panelElement, setPanelElement] = useState<any>(null);
  const resizeStartRef = useRef<{
    pointerId: number;
    startX: number;
    startWidth: any;
    width: number;
  } | null>(null);
  if (
    open &&
    (panelContent?.children !== children ||
      panelContent?.maxWidth !== maxWidth ||
      panelContent?.width !== chatRightPanelWidth)
  ) {
    setPanelContent({
      children,
      maxWidth,
      width: chatRightPanelWidth,
    });
  }
  useEffect(() => {
    if (!open) {
      resizeStartRef.current = null;
      setWidth(null);
    }
  }, [open]);
  useEffect(() => {
    const parentElement = panelElement?.parentElement;
    if (!parentElement) return;
    const resizeObserver = new ResizeObserver(() => {
      setAvailableWidth(parentElement.getBoundingClientRect().width);
    });
    setAvailableWidth(parentElement.getBoundingClientRect().width);
    resizeObserver.observe(parentElement);
    return () => resizeObserver.disconnect();
  }, [panelElement]);
  const maxPanelWidth = Math.max(
    0,
    Math.min(panelContent?.maxWidth ?? Infinity, availableWidth - 360),
  );
  const minWidth = Math.min(320, maxPanelWidth);
  const clampWidth = (width: number) =>
    Math.round(Math.max(minWidth, Math.min(maxPanelWidth, width)));
  const requestedWidth = panelContent?.width;
  const defaultWidth =
    Number.isFinite(requestedWidth) && requestedWidth > 0 ? requestedWidth : availableWidth / 2;
  const clampedWidth = clampWidth(width ?? defaultWidth);
  const handleLostPointerCapture = (event: PointerEvent<any>) => {
    const resizeStart = resizeStartRef.current;
    if (resizeStart && resizeStart.pointerId === event.pointerId) {
      resizeStartRef.current = null;
      setWidth(null);
      if (event.type === "pointerup" && resizeStart.width !== resizeStart.startWidth) {
        setChatRightPanelWidth(clampWidth(resizeStart.width));
      }
    }
  };
  return (
    <Transition show={open} afterLeave={() => setPanelContent(null)}>
      <ChatRightPanelFrame
        data-element-id="chat-right-panel"
        ref={setPanelElement}
        inert={!open}
        style={{
          "--panel-max-width":
            panelContent?.maxWidth == null ? "100cqw" : `${panelContent.maxWidth}px`,
          "--panel-width": availableWidth
            ? `${clampedWidth}px`
            : "min(50cqw,var(--panel-max-width))",
        }}
        transition="width,flex-basis,opacity,transform"
        w="min(100%,var(--panel-max-width))"
        ease="in-out"
        positionLg="relative"
        layerLg="20"
        displayLg="block"
        wLg="0"
        basisLg="var(--panel-width)"
        resizing={width !== null}
      >
        <ChatRightPanelResizeButton
          data-element-id="chat-right-panel-resize-button"
          role="separator"
          aria-label={i18n._({
            id: "EOU1hb" /* Resize right panel */,
          })}
          aria-orientation="vertical"
          aria-valuemin={minWidth}
          aria-valuemax={Math.round(maxPanelWidth)}
          aria-valuenow={clampedWidth}
          tabIndex={open ? 0 : -1}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.preventDefault();
            event.currentTarget.focus({
              preventScroll: true,
            });
            event.currentTarget.setPointerCapture(event.pointerId);
            const width = panelElement.getBoundingClientRect().width;
            resizeStartRef.current = {
              pointerId: event.pointerId,
              startX: event.clientX,
              startWidth: width,
              width,
            };
            setWidth(width);
          }}
          onPointerMove={(event) => {
            const resizeStart = resizeStartRef.current;
            if (!resizeStart || resizeStart.pointerId !== event.pointerId) return;
            const dragDistance = RightToLeftLayoutUtilities(event.clientX - resizeStart.startX);
            resizeStart.width = clampWidth(resizeStart.startWidth - dragDistance);
            setWidth(resizeStart.width);
          }}
          onPointerUp={handleLostPointerCapture}
          onPointerCancel={handleLostPointerCapture}
          onLostPointerCapture={handleLostPointerCapture}
          onDoubleClick={() => setChatRightPanelWidth(null)}
          onKeyDown={(event) => {
            let width;
            if (event.key === "Escape" && resizeStartRef.current) {
              resizeStartRef.current = null;
              setWidth(null);
              event.preventDefault();
              return;
            }
            if (resizeStartRef.current) return;
            const resizeStep = event.shiftKey ? 50 : 10;
            const growKey = isRtlDocument() ? "ArrowRight" : "ArrowLeft";
            const shrinkKey = isRtlDocument() ? "ArrowLeft" : "ArrowRight";
            if (event.key === growKey) width = clampedWidth + resizeStep;
            else if (event.key === shrinkKey) width = clampedWidth - resizeStep;
            else if (event.key === "Home") width = minWidth;
            else {
              if (event.key !== "End") return;
              width = maxPanelWidth;
            }
            event.preventDefault();
            setChatRightPanelWidth(clampWidth(width));
          }}
        />
        {width !== null ? <PanelResizeHandle aria-hidden="true" /> : null}
        <Stack fullHeight fullWidth wLg="var(--panel-width)">
          {panelContent?.children}
        </Stack>
      </ChatRightPanelFrame>
    </Transition>
  );
}
