import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { QuotationAndChatIcons } from "../icons/QuotationAndChatIcons.jsx";
import * as React from "react";
import {
  useFloatingToolbarPosition,
  useEnableFloatingToolbar,
  closestKatexElement,
} from "../ChatPage.jsx";
import { ChatSparkleIcon } from "../icons/QuotationAndChatIcons.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
export function SelectionPanel({ cssSelector = "body", onQuote, onAsk }) {
  let [a, n] = React.useState(false),
    [i, r] = React.useState({
      x: 0,
      y: 0,
    }),
    [l, o] = React.useState(""),
    [floatingToolbarPosition] = useFloatingToolbarPosition("top"),
    [, c] = useEnableFloatingToolbar(true),
    divRef = React.useRef(null),
    m = () => {
      c(false);
      n(false);
      window.getSelection().removeAllRanges();
      toast.success(
        i18n._({
          id: "XdXFN1",
        }),
      );
    };
  return (React.useEffect(() => {
    let t = async (t) => {
      setTimeout(() => {
        let s = window.getSelection();
        if (s.toString().trim().length > 0 && s.rangeCount > 0) {
          let target = t.target,
            i = false;
          for (; target; ) {
            if (target.matches && target.matches(cssSelector)) {
              i = true;
              break;
            }
            target = target.parentElement;
          }
          if (!i) return;
          let l = s.getRangeAt(0).getBoundingClientRect(),
            c =
              "bottom" === floatingToolbarPosition
                ? l.bottom + window.scrollY + 10
                : l.top + window.scrollY - 40 - 10;
          o(
            (function (e) {
              let t,
                s,
                a = e.toString();
              if (0 === e.rangeCount) return a;
              let n = e.getRangeAt(0).cloneRange(),
                i = closestKatexElement(n.startContainer);
              i && n.setStartBefore(i);
              let r = closestKatexElement(n.endContainer);
              r && n.setEndAfter(r);
              let l = n.cloneContents(),
                o = l.querySelectorAll(".katex");
              return 0 === o.length
                ? a
                : (o.forEach((e) => {
                    let t = e.querySelector(
                      'annotation[encoding="application/x-tex"]',
                    )?.textContent;
                    if (null == t) return;
                    let s = e.closest(".katex-display"),
                      a = document.createElement(s ? "div" : "span");
                    a.style.whiteSpace = "pre";
                    a.textContent = `$$${t.trim()}$$`;
                    (s || e).replaceWith(a);
                  }),
                  ((t = document.createElement("div")).style.position =
                    "fixed"),
                  (t.style.left = "-100000px"),
                  (t.style.top = "0"),
                  t.append(l),
                  document.body.append(t),
                  (s = t.innerText),
                  t.remove(),
                  s);
            })(s).trim(),
          );
          r({
            x: Math.min(l.left + l.width / 2, window.innerWidth - 200),
            y: c,
          });
          n(true);
        } else n(false);
      }, 20);
    };
    document.addEventListener("mouseup", t);
    document.addEventListener("touchend", t);
    return () => {
      document.removeEventListener("mouseup", t);
      document.removeEventListener("touchend", t);
    };
  }, [cssSelector, floatingToolbarPosition]),
  a) ? (
    <div
      data-element-id="text-selection-panel"
      ref={divRef}
      className="fixed z-[300] animate-in fade-in slide-in-from-bottom-2 duration-200"
      style={{
        left: `${i.x}px`,
        top: `${i.y}px`,
        transform: "translateX(-50%)",
      }}
    >
      <div className="flex items-center gap-0.5 rounded-xl bg-white p-1 text-slate-900 shadow-lg ring-1 ring-slate-200 dark:bg-[--main-dark-popup-color] dark:text-white dark:ring-white/[15%]">
        <button
          data-element-id="text-selection-quote-button"
          className="flex min-h-8 touch-manipulation items-center gap-1.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-900/10 active:bg-slate-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-white/10 dark:active:bg-white/15"
          onClick={() => {
            onQuote(l);
            n(false);
            window.getSelection().removeAllRanges();
          }}
        >
          <QuotationAndChatIcons
            width="18px"
            height="18px"
            className="shrink-0 text-slate-500 dark:text-slate-400"
          />
          <span className="text-sm whitespace-nowrap">
            <Trans id="ZhhOwV" />
          </span>
        </button>
        <button
          data-element-id="text-selection-ask-button"
          className="flex min-h-8 touch-manipulation items-center gap-1.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-900/10 active:bg-slate-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-white/10 dark:active:bg-white/15"
          onClick={() => {
            onAsk({
              selectedText: l,
              position: i,
            });
            n(false);
            window.getSelection().removeAllRanges();
          }}
        >
          <ChatSparkleIcon className="shrink-0 text-slate-500 dark:text-slate-400" />
          <span className="text-sm whitespace-nowrap">
            <Trans id="EaH0Xm" />
          </span>
        </button>
        <div className="h-4 w-px shrink-0 bg-slate-200 dark:bg-white/15" />
        <Menu as="div" className="relative">
          <MenuButton
            data-element-id="text-selection-more-menu-button"
            className="flex h-8 w-8 touch-manipulation items-center justify-center rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-900/10 active:bg-slate-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 data-[open]:bg-slate-900/10 dark:text-slate-400 dark:hover:bg-white/10 dark:active:bg-white/15 dark:data-[open]:bg-white/10"
          >
            <MoreVerticalIcon />
          </MenuButton>
          <Transition
            as={React.Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <MenuItems
              data-element-id="text-selection-more-menu"
              anchor={{
                to: "bottom end",
              }}
              className="absolute z-[301] mt-2 focus:outline-none"
            >
              <div className="p-1 rounded-xl bg-white text-slate-900 dark:bg-[--main-dark-popup-color] dark:text-white shadow-lg ring-1 ring-slate-200 dark:ring-white/[15%]">
                <MenuItem>
                  {({ focus }) => (
                    <button
                      data-element-id="text-selection-hide-menu-item"
                      onClick={m}
                      className={`${focus ? "bg-slate-900/10 dark:bg-white/10" : ""} group flex min-h-8 w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm whitespace-nowrap transition-colors`}
                    >
                      <EyeOffIcon
                        width="16px"
                        height="16px"
                        className="shrink-0 text-slate-500 dark:text-slate-400"
                      />
                      <Trans id="qPpLAS" />
                    </button>
                  )}
                </MenuItem>
              </div>
            </MenuItems>
          </Transition>
        </Menu>
      </div>
    </div>
  ) : null;
}
