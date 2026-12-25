import { useChatRightPanelWidth } from "../ChatPage.jsx";
import {
  RightToLeftLayoutUtilities,
  isRtlDocument,
} from "../i18n/RightToLeftLayoutUtilities.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Transition } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { useEffect, useRef, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
export function ChatRightPanel({ open, children, maxWidth }) {
  const [chatRightPanelWidth, setChatRightPanelWidth] =
    useChatRightPanelWidth(null);
  const [state, setState] = useState(null);
  const [count, setCount] = useState(0);
  const [width, setWidth] = useState(null);
  const [panelElement, setPanelElement] = useState(null);
  const ref = useRef(null);
  if (
    open &&
    (state?.children !== children ||
      state?.maxWidth !== maxWidth ||
      state?.width !== chatRightPanelWidth)
  ) {
    setState({
      children,
      maxWidth,
      width: chatRightPanelWidth,
    });
  }
  useEffect(() => {
    if (!open) {
      ref.current = null;
      setWidth(null);
    }
  }, [open]);
  useEffect(() => {
    const parentElement = panelElement?.parentElement;
    if (!parentElement) return;
    const resizeObserver = new ResizeObserver(() => {
      setCount(parentElement.getBoundingClientRect().width);
    });
    setCount(parentElement.getBoundingClientRect().width);
    resizeObserver.observe(parentElement);
    return () => resizeObserver.disconnect();
  }, [panelElement]);
  const number = Math.max(0, Math.min(state?.maxWidth ?? 1 / 0, count - 360));
  const minWidth = Math.min(320, number);
  const clampWidth = (width) =>
    Math.round(Math.max(minWidth, Math.min(number, width)));
  const width2 = state?.width;
  const amount = Number.isFinite(width2) && width2 > 0 ? width2 : count / 2;
  const clampWidthResult = clampWidth(width ?? amount);
  const handleLostPointerCapture = (event) => {
    const current = ref.current;
    if (current && current.pointerId === event.pointerId) {
      ref.current = null;
      setWidth(null);
      if (event.type === "pointerup" && current.width !== current.startWidth) {
        setChatRightPanelWidth(clampWidth(current.width));
      }
    }
  };
  return (
    <Transition show={open} afterLeave={() => setState(null)}>
      <div
        data-element-id="chat-right-panel"
        ref={setPanelElement}
        inert={!open}
        style={{
          "--panel-max-width":
            state?.maxWidth == null ? "100cqw" : `${state.maxWidth}px`,
          "--panel-width": count
            ? `${clampWidthResult}px`
            : "min(50cqw,var(--panel-max-width))",
        }}
        className={joinClassNames(
          "transition-[width,flex-basis,opacity,transform] duration-300 ease-in-out motion-reduce:duration-0 shadow-lg fixed z-[70] w-[min(100%,var(--panel-max-width))] h-full top-0 end-0 lg:relative lg:z-20 lg:block lg:w-0 min-w-0 shrink-0 overflow-hidden lg:basis-[var(--panel-width)] bg-white dark:bg-zinc-900 data-[closed]:opacity-0 max-lg:data-[closed]:translate-x-full rtl:max-lg:data-[closed]:-translate-x-full lg:data-[closed]:basis-0",
          width !== null ? "!transition-none select-none" : "",
        )}
      >
        <div
          data-element-id="chat-right-panel-resize-button"
          role="separator"
          aria-label={i18n._({
            id: "EOU1hb" /* Resize right panel */,
          })}
          aria-orientation="vertical"
          aria-valuemin={minWidth}
          aria-valuemax={Math.round(number)}
          aria-valuenow={clampWidthResult}
          tabIndex={open ? 0 : -1}
          className="absolute inset-y-0 start-0 z-20 hidden w-1.5 touch-none cursor-col-resize lg:block hover:bg-blue-500/50 focus-visible:bg-blue-500/50 focus-visible:outline-none"
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.preventDefault();
            event.currentTarget.focus({
              preventScroll: true,
            });
            event.currentTarget.setPointerCapture(event.pointerId);
            const width = panelElement.getBoundingClientRect().width;
            ref.current = {
              pointerId: event.pointerId,
              startX: event.clientX,
              startWidth: width,
              width,
            };
            setWidth(width);
          }}
          onPointerMove={(event) => {
            const current = ref.current;
            if (!current || current.pointerId !== event.pointerId) return;
            const RightToLeftLayoutUtilitiesResult = RightToLeftLayoutUtilities(
              event.clientX - current.startX,
            );
            current.width = clampWidth(
              current.startWidth - RightToLeftLayoutUtilitiesResult,
            );
            setWidth(current.width);
          }}
          onPointerUp={handleLostPointerCapture}
          onPointerCancel={handleLostPointerCapture}
          onLostPointerCapture={handleLostPointerCapture}
          onDoubleClick={() => setChatRightPanelWidth(null)}
          onKeyDown={(event) => {
            let width;
            if (event.key === "Escape" && ref.current) {
              ref.current = null;
              setWidth(null);
              event.preventDefault();
              return;
            }
            if (ref.current) return;
            const callbackResult2 = event.shiftKey ? 50 : 10;
            const text = isRtlDocument() ? "ArrowRight" : "ArrowLeft";
            const shrinkKey = isRtlDocument() ? "ArrowLeft" : "ArrowRight";
            if (event.key === text) width = clampWidthResult + callbackResult2;
            else if (event.key === shrinkKey)
              width = clampWidthResult - callbackResult2;
            else if (event.key === "Home") width = minWidth;
            else {
              if (event.key !== "End") return;
              width = number;
            }
            event.preventDefault();
            setChatRightPanelWidth(clampWidth(width));
          }}
        />
        {width !== null ? (
          <div
            className="fixed inset-0 z-10 cursor-col-resize"
            aria-hidden="true"
          />
        ) : null}
        <Stack fullHeight fullWidth className="lg:w-[var(--panel-width)]">
          {state?.children}
        </Stack>
      </div>
    </Transition>
  );
}
