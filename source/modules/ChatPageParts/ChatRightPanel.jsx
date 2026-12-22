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
  const [width, setState2] = useState(null);
  const [state3, setState3] = useState(null);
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
      setState2(null);
    }
  }, [open]);
  useEffect(() => {
    const parentElement = state3?.parentElement;
    if (!parentElement) return;
    const resizeObserver = new ResizeObserver(() => {
      setCount(parentElement.getBoundingClientRect().width);
    });
    setCount(parentElement.getBoundingClientRect().width);
    resizeObserver.observe(parentElement);
    return () => resizeObserver.disconnect();
  }, [state3]);
  const number = Math.max(0, Math.min(state?.maxWidth ?? 1 / 0, count - 360));
  const number2 = Math.min(320, number);
  const callback = (width) =>
    Math.round(Math.max(number2, Math.min(number, width)));
  const width2 = state?.width;
  const amount = Number.isFinite(width2) && width2 > 0 ? width2 : count / 2;
  const callbackResult = callback(width ?? amount);
  const handleLostPointerCapture = (event) => {
    const current = ref.current;
    if (current && current.pointerId === event.pointerId) {
      ref.current = null;
      setState2(null);
      if (event.type === "pointerup" && current.width !== current.startWidth) {
        setChatRightPanelWidth(callback(current.width));
      }
    }
  };
  return (
    <Transition show={open} afterLeave={() => setState(null)}>
      <div
        data-element-id="chat-right-panel"
        ref={setState3}
        inert={!open}
        style={{
          "--panel-max-width":
            state?.maxWidth == null ? "100cqw" : `${state.maxWidth}px`,
          "--panel-width": count
            ? `${callbackResult}px`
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
          aria-valuemin={number2}
          aria-valuemax={Math.round(number)}
          aria-valuenow={callbackResult}
          tabIndex={open ? 0 : -1}
          className="absolute inset-y-0 start-0 z-20 hidden w-1.5 touch-none cursor-col-resize lg:block hover:bg-blue-500/50 focus-visible:bg-blue-500/50 focus-visible:outline-none"
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.preventDefault();
            event.currentTarget.focus({
              preventScroll: true,
            });
            event.currentTarget.setPointerCapture(event.pointerId);
            const width = state3.getBoundingClientRect().width;
            ref.current = {
              pointerId: event.pointerId,
              startX: event.clientX,
              startWidth: width,
              width,
            };
            setState2(width);
          }}
          onPointerMove={(event) => {
            const current = ref.current;
            if (!current || current.pointerId !== event.pointerId) return;
            const RightToLeftLayoutUtilitiesResult = RightToLeftLayoutUtilities(
              event.clientX - current.startX,
            );
            current.width = callback(
              current.startWidth - RightToLeftLayoutUtilitiesResult,
            );
            setState2(current.width);
          }}
          onPointerUp={handleLostPointerCapture}
          onPointerCancel={handleLostPointerCapture}
          onLostPointerCapture={handleLostPointerCapture}
          onDoubleClick={() => setChatRightPanelWidth(null)}
          onKeyDown={(event) => {
            let width;
            if (event.key === "Escape" && ref.current) {
              ref.current = null;
              setState2(null);
              event.preventDefault();
              return;
            }
            if (ref.current) return;
            const callbackResult2 = event.shiftKey ? 50 : 10;
            const text = isRtlDocument() ? "ArrowRight" : "ArrowLeft";
            const text2 = isRtlDocument() ? "ArrowLeft" : "ArrowRight";
            if (event.key === text) width = callbackResult + callbackResult2;
            else if (event.key === text2)
              width = callbackResult - callbackResult2;
            else if (event.key === "Home") width = number2;
            else {
              if (event.key !== "End") return;
              width = number;
            }
            event.preventDefault();
            setChatRightPanelWidth(callback(width));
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
