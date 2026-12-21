import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import {
  useSavedSidebarOpen,
  useSavedSidebarWidth,
  useKeyboardShortcuts8,
  c_,
} from "../ChatPage.jsx";
import {
  getDirectionalClientX,
  isRtlDocument,
} from "../i18n/RightToLeftLayoutUtilities.jsx";
import { keyboardShortcuts, isWideViewport } from "../ChatUtilities.jsx";
import * as React from "react";
import { useKeyboardShortcut } from "./useKeyboardShortcut.jsx";
export function Navigation({
  showNav = true,
  showWorkspaceBar = true,
  currentTab,
  renderWorkspace,
  renderNav,
  children,
}) {
  let [r, l] = useSavedSidebarOpen(false),
    [savedSidebarWidth, setSavedSidebarWidth] = useSavedSidebarWidth(384),
    [c, u] = React.useState(false),
    [m, x] = React.useState(false),
    [p, f] = React.useState(null),
    [g, b] = React.useState(false),
    j = React.useRef(384),
    [keyboardShortcuts8] = useKeyboardShortcuts8(keyboardShortcuts);
  (0, MountEffectHook)(() => {
    isWideViewport() ? u(!!r) : u(false);
    j.current =
      "number" == typeof savedSidebarWidth && savedSidebarWidth > 0
        ? savedSidebarWidth
        : 384;
    setTimeout(() => {
      x(true);
    }, 500);
  });
  React.useEffect(() => {
    l(c);
  }, [c, l]);
  useKeyboardShortcut(
    `mod+${keyboardShortcuts8.sidebar}`,
    () => {
      u((e) => !e);
    },
    {
      enabled: !!keyboardShortcuts8.sidebar,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  let w = React.useCallback(
      (e) => {
        e.preventDefault();
        b(true);
        let t = document.getElementById("nav-handler"),
          s = (e) => {
            let s = Math.min(700, Math.max(280, getDirectionalClientX(e)));
            j.current = s;
            if (t) {
              t.style.setProperty("--sidebar-width", `${s}px`);
              t.style.setProperty("--current-sidebar-width", `${s}px`);
            }
          },
          a = () => {
            b(false);
            setSavedSidebarWidth(j.current);
            document.removeEventListener("mousemove", s);
            document.removeEventListener("mouseup", a);
          };
        document.addEventListener("mousemove", s);
        document.addEventListener("mouseup", a);
      },
      [setSavedSidebarWidth],
    ),
    y = React.useCallback(() => {}, []),
    k = React.useCallback(() => {
      isWideViewport() && u(false);
    }, [u]),
    N = c ? (renderNav ? savedSidebarWidth : 70) : 50 * !!showWorkspaceBar;
  return showNav ? (
    <div
      id="nav-handler"
      style={{
        "--sidebar-width": `${m ? savedSidebarWidth : 384}px`,
        "--current-sidebar-width": `${N}px`,
      }}
      className={c_(
        renderWorkspace
          ? c
            ? "[--workspace-height:calc(58px+env(safe-area-inset-bottom))] [--workspace-width:70px]"
            : "[--workspace-height:calc(58px+env(safe-area-inset-bottom))] [--workspace-width:50px]"
          : "[--workspace-height:0px] [--workspace-width:0px]",
      )}
    >
      {g ? <div className="fixed inset-0 z-[100] cursor-col-resize" /> : null}
      <div
        data-element-id="nav-container"
        style={{
          ...(!c && !g
            ? {
                transition: "width 0.3s, opacity 0.3s, transform 0.3s",
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              }
            : {}),
        }}
        className={c_(
          g ? "" : "transition sm:delay-150 duration-300",
          "z-[60] fixed w-full pb-[--workspace-height] md:pb-0 bottom-0 start-0",
          renderNav
            ? c
              ? "md:w-[--sidebar-width] bottom-0 top-0 translate-x-0"
              : "md:w-[--workspace-width] bottom-0 top-0 translate-x-[-100%] rtl:translate-x-full md:translate-x-0 rtl:md:translate-x-0"
            : "md:w-[--workspace-width] h-[--workspace-height] md:h-svh",
          m ? "" : "opacity-0",
        )}
      >
        {renderWorkspace
          ? renderWorkspace({
              sidebarOpen: c,
              setSidebarOpen: u,
            })
          : null}
        <div
          data-element-id="nav-sidebar-container"
          className={c_(
            g ? "" : "transition duration-300",
            "overflow-hidden",
            c
              ? "translate-x-0 opacity-100"
              : "translate-x-[-100%] rtl:translate-x-full opacity-0",
            "fixed inset-0 w-full md:static md:w-auto",
            "chat" === currentTab ? "" : "hidden",
          )}
        >
          {renderNav
            ? renderNav({
                sidebarOpen: c,
                setSidebarOpen: u,
                closeDesktopSidebar: k,
              })
            : null}
        </div>
        {c && renderNav ? (
          <div
            onMouseDown={w}
            className="hidden md:flex absolute top-0 bottom-0 w-2 cursor-col-resize items-center justify-center z-[70] hover:bg-blue-500/50 active:bg-blue-500/70 transition-colors"
            style={{
              insetInlineEnd: "-4px",
            }}
          />
        ) : null}
      </div>
      <div
        data-element-id="main-content-area"
        className={c_(
          "flex-1 flex-col md:pb-0",
          g ? "" : "transition-[padding] duration-300",
          "chat" === currentTab ? "" : " pb-[--workspace-height]",
          "ps-0 md:ps-[--current-sidebar-width]",
          c && "chat" === currentTab ? "hidden md:flex" : "flex",
        )}
        onTouchMove={(e) => {
          if (!p) return;
          let t = isRtlDocument()
            ? p.clientX - e.touches[0].clientX
            : e.touches[0].clientX - p.clientX;
          if (
            !(2 * Math.abs(e.touches[0].clientY - p.clientY) > Math.abs(t)) &&
            t > 40
          ) {
            window.getSelection()?.toString?.() === "" && u(true);
            f(null);
          }
        }}
        onTouchStart={(e) => {
          getDirectionalClientX(e.touches[0]) > 50 || f(e.touches[0]);
        }}
        onTouchEnd={() => {
          f(null);
        }}
      >
        {children({
          sidebarWidth: renderNav ? savedSidebarWidth : 70,
          sidebarOpen: c,
          setSidebarOpen: u,
          closeDesktopSidebar: k,
        })}
      </div>
    </div>
  ) : (
    children({
      desktopSidebarOpen: false,
      sidebarWidth: 0,
      sidebarOpen: false,
      closeDesktopSidebar: k,
      setSidebarOpen: y,
    })
  );
}
