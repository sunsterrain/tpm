import {
  type ComponentProps,
  type PointerEvent,
  type ReactNode,
  type CSSProperties,
  useEffect,
  useRef,
  useState,
} from "react";
import { useChatRightPanelWidth } from "../../settings/appearancePreferences.ts";
import {
  RightToLeftLayoutUtilities,
  isRtlDocument,
} from "../../../i18n/RightToLeftLayoutUtilities.ts";
import { Transition } from "@headlessui/react";
import { i18n } from "@lingui/core";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

type ChatRightPanelFrameProps = Omit<ComponentProps<"div">, "resizing" | "style"> & {
  resizing: boolean;
  style?: CSSProperties;
};

function ChatRightPanelFrame({ resizing, className, ...props }: ChatRightPanelFrameProps) {
  return (
    <div
      className={`bg-white dark:bg-zinc-900 top-0 end-0 shrink-0 min-w-0 fixed overflow-hidden h-full z-[70] shadow-lg duration-300 ${joinClassNames(
        "motion-reduce:duration-0 data-[closed]:opacity-0 max-lg:data-[closed]:translate-x-full rtl:max-lg:data-[closed]:-translate-x-full lg:data-[closed]:basis-0",
        resizing ? "!transition-none select-none" : "",
      )} ${className ?? ""}`}
      {...props}
    />
  );
}

function ChatRightPanelResizeButton(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute hidden cursor-col-resize z-20 inset-y-0 start-0 w-1.5 touch-none lg:block hover:bg-blue-500/50 focus-visible:bg-blue-500/50 focus-visible:outline-none"
      {...props}
    />
  );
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
        className="transition-[width,flex-basis,opacity,transform] w-[min(100%,var(--panel-max-width))] ease-in-out lg:relative lg:z-20 lg:block lg:w-0 lg:basis-[var(--panel-width)]"
        resizing={width !== null}
      >
        <ChatRightPanelResizeButton
          data-element-id="chat-right-panel-resize-button"
          role="separator"
          aria-label={i18n._("Resize right panel")}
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
        {width !== null ? (
          <div className="fixed cursor-col-resize z-10 inset-0" aria-hidden="true" />
        ) : null}
        <div className="h-full w-full lg:w-[var(--panel-width)]">{panelContent?.children}</div>
      </ChatRightPanelFrame>
    </Transition>
  );
}
