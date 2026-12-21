import { useChatRightPanelWidth } from "../ChatPage.jsx";
import {
  RightToLeftLayoutUtilities,
  isRtlDocument,
} from "../i18n/RightToLeftLayoutUtilities.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Transition } from "@headlessui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
export function ChatRightPanelView({ open, children, maxWidth }) {
  let [chatRightPanelWidth, setChatRightPanelWidth] =
      useChatRightPanelWidth(null),
    [i, r] = React.useState(null),
    [l, o] = React.useState(0),
    [d, c] = React.useState(null),
    [u, m] = React.useState(null),
    x = React.useRef(null);
  open &&
    (i?.children !== children ||
      i?.maxWidth !== maxWidth ||
      i?.width !== chatRightPanelWidth) &&
    r({
      children,
      maxWidth,
      width: chatRightPanelWidth,
    });
  React.useEffect(() => {
    if (!open) {
      x.current = null;
      c(null);
    }
  }, [open]);
  React.useEffect(() => {
    let e = u?.parentElement;
    if (!e) return;
    let t = new ResizeObserver(() => {
      o(e.getBoundingClientRect().width);
    });
    o(e.getBoundingClientRect().width);
    t.observe(e);
    return () => t.disconnect();
  }, [u]);
  let p = Math.max(0, Math.min(i?.maxWidth ?? 1 / 0, l - 360)),
    g = Math.min(320, p),
    b = (e) => Math.round(Math.max(g, Math.min(p, e))),
    j = i?.width,
    v = Number.isFinite(j) && j > 0 ? j : l / 2,
    w = b(d ?? v),
    y = (e) => {
      let t = x.current;
      if (t && t.pointerId === e.pointerId) {
        x.current = null;
        c(null);
        "pointerup" === e.type &&
          t.width !== t.startWidth &&
          setChatRightPanelWidth(b(t.width));
      }
    };
  return (
    <Transition show={open} afterLeave={() => r(null)}>
      <div
        data-element-id="chat-right-panel"
        ref={m}
        inert={!open}
        style={{
          "--panel-max-width":
            i?.maxWidth == null ? "100cqw" : `${i.maxWidth}px`,
          "--panel-width": l ? `${w}px` : "min(50cqw,var(--panel-max-width))",
        }}
        className={joinClassNames(
          "transition-[width,flex-basis,opacity,transform] duration-300 ease-in-out motion-reduce:duration-0 shadow-lg fixed z-[70] w-[min(100%,var(--panel-max-width))] h-full top-0 end-0 lg:relative lg:z-20 lg:block lg:w-0 min-w-0 shrink-0 overflow-hidden lg:basis-[var(--panel-width)] bg-white dark:bg-zinc-900 data-[closed]:opacity-0 max-lg:data-[closed]:translate-x-full rtl:max-lg:data-[closed]:-translate-x-full lg:data-[closed]:basis-0",
          null !== d ? "!transition-none select-none" : "",
        )}
      >
        <div
          data-element-id="chat-right-panel-resize-button"
          role="separator"
          aria-label={i18n._({
            id: "EOU1hb",
          })}
          aria-orientation="vertical"
          aria-valuemin={g}
          aria-valuemax={Math.round(p)}
          aria-valuenow={w}
          tabIndex={open ? 0 : -1}
          className="absolute inset-y-0 start-0 z-20 hidden w-1.5 touch-none cursor-col-resize lg:block hover:bg-blue-500/50 focus-visible:bg-blue-500/50 focus-visible:outline-none"
          onPointerDown={(e) => {
            if (0 !== e.button) return;
            e.preventDefault();
            e.currentTarget.focus({
              preventScroll: true,
            });
            e.currentTarget.setPointerCapture(e.pointerId);
            let width = u.getBoundingClientRect().width;
            x.current = {
              pointerId: e.pointerId,
              startX: e.clientX,
              startWidth: width,
              width,
            };
            c(width);
          }}
          onPointerMove={(e) => {
            let t = x.current;
            if (!t || t.pointerId !== e.pointerId) return;
            let s = RightToLeftLayoutUtilities(e.clientX - t.startX);
            t.width = b(t.startWidth - s);
            c(t.width);
          }}
          onPointerUp={y}
          onPointerCancel={y}
          onLostPointerCapture={y}
          onDoubleClick={() => setChatRightPanelWidth(null)}
          onKeyDown={(e) => {
            let t;
            if ("Escape" === e.key && x.current) {
              x.current = null;
              c(null);
              e.preventDefault();
              return;
            }
            if (x.current) return;
            let s = e.shiftKey ? 50 : 10,
              a = isRtlDocument() ? "ArrowRight" : "ArrowLeft",
              i = isRtlDocument() ? "ArrowLeft" : "ArrowRight";
            if (e.key === a) t = w + s;
            else if (e.key === i) t = w - s;
            else if ("Home" === e.key) t = g;
            else {
              if ("End" !== e.key) return;
              t = p;
            }
            e.preventDefault();
            setChatRightPanelWidth(b(t));
          }}
        />
        {null !== d ? (
          <div
            className="fixed inset-0 z-10 cursor-col-resize"
            aria-hidden="true"
          />
        ) : null}
        <div className="h-full w-full lg:w-[var(--panel-width)]">
          {i?.children}
        </div>
      </div>
    </Transition>
  );
}
