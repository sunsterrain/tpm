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
import { Box } from "../components/ui/Box.jsx";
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
      <Box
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
          "transition-[width,flex-basis,opacity,transform] ease-in-out motion-reduce:duration-0 w-[min(100%,var(--panel-max-width))] lg:relative lg:z-20 lg:block lg:w-0 lg:basis-[var(--panel-width)] data-[closed]:opacity-0 max-lg:data-[closed]:translate-x-full rtl:max-lg:data-[closed]:-translate-x-full lg:data-[closed]:basis-0",
          width !== null ? "!transition-none select-none" : "",
        )}
      >
        <Box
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
          position="absolute"
          hidden
          cursor="resize"
          layer="20"
          edges="row"
          insetTo="start"
          className="w-1.5 touch-none lg:block hover:bg-blue-500/50 focus-visible:bg-blue-500/50 focus-visible:outline-none"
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
          <Box
            position="fixed"
            cursor="resize"
            layer="10"
            edges="all"
            aria-hidden="true"
          />
        ) : null}
        <Stack fullHeight fullWidth className="lg:w-[var(--panel-width)]">
          {state?.children}
        </Stack>
      </Box>
    </Transition>
  );
}
