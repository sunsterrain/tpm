import { useMountEffect } from "../ui/MountEffectHook.jsx";
import {
  useSavedSidebarOpen,
  useSavedSidebarWidth,
  useKeyboardShortcuts8,
} from "../ChatPage.jsx";
import {
  getDirectionalClientX,
  isRtlDocument,
} from "../i18n/RightToLeftLayoutUtilities.jsx";
import { keyboardShortcuts, isWideViewport } from "../ChatUtilities.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { useKeyboardShortcut } from "./useKeyboardShortcut.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function Navigation({
  showNav = true,
  showWorkspaceBar = true,
  currentTab,
  renderWorkspace,
  renderNav,
  children,
}) {
  const [savedSidebarOpen, setSavedSidebarOpen] = useSavedSidebarOpen(false);
  const [savedSidebarWidth, setSavedSidebarWidth] = useSavedSidebarWidth(384);
  const [sidebarOpen, setFlag] = useState(false);
  const [flag2, setFlag2] = useState(false);
  const [state, setState] = useState(null);
  const [flag3, setFlag3] = useState(false);
  const ref = useRef(384);
  const [keyboardShortcuts8] = useKeyboardShortcuts8(keyboardShortcuts);
  useMountEffect(() => {
    if (isWideViewport()) {
      setFlag(!!savedSidebarOpen);
    } else {
      setFlag(false);
    }
    ref.current =
      typeof savedSidebarWidth == "number" && savedSidebarWidth > 0
        ? savedSidebarWidth
        : 384;
    setTimeout(() => {
      setFlag2(true);
    }, 500);
  });
  useEffect(() => {
    setSavedSidebarOpen(sidebarOpen);
  }, [sidebarOpen, setSavedSidebarOpen]);
  useKeyboardShortcut(
    `mod+${keyboardShortcuts8.sidebar}`,
    () => {
      setFlag((previousFlag) => !previousFlag);
    },
    {
      enabled: !!keyboardShortcuts8.sidebar,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  const handleMouseDown = useCallback(
    (event) => {
      event.preventDefault();
      setFlag3(true);
      const element = document.getElementById("nav-handler");
      const handleMousemove = (value2) => {
        const value3 = Math.min(
          700,
          Math.max(280, getDirectionalClientX(value2)),
        );
        ref.current = value3;
        if (element) {
          element.style.setProperty("--sidebar-width", `${value3}px`);
          element.style.setProperty("--current-sidebar-width", `${value3}px`);
        }
      };
      const handleMouseup = () => {
        setFlag3(false);
        setSavedSidebarWidth(ref.current);
        document.removeEventListener("mousemove", handleMousemove);
        document.removeEventListener("mouseup", handleMouseup);
      };
      document.addEventListener("mousemove", handleMousemove);
      document.addEventListener("mouseup", handleMouseup);
    },
    [setSavedSidebarWidth],
  );
  const setSidebarOpen = useCallback(() => {}, []);
  const closeDesktopSidebar = useCallback(() => {
    if (isWideViewport()) {
      setFlag(false);
    }
  }, [setFlag]);
  const number = sidebarOpen
    ? renderNav
      ? savedSidebarWidth
      : 70
    : 50 * !!showWorkspaceBar;
  return showNav ? (
    <div
      id="nav-handler"
      style={{
        "--sidebar-width": `${flag2 ? savedSidebarWidth : 384}px`,
        "--current-sidebar-width": `${number}px`,
      }}
      className={joinClassNames(
        renderWorkspace
          ? sidebarOpen
            ? "[--workspace-height:calc(58px+env(safe-area-inset-bottom))] [--workspace-width:70px]"
            : "[--workspace-height:calc(58px+env(safe-area-inset-bottom))] [--workspace-width:50px]"
          : "[--workspace-height:0px] [--workspace-width:0px]",
      )}
    >
      {flag3 ? (
        <div className="fixed inset-0 z-[100] cursor-col-resize" />
      ) : null}
      <div
        data-element-id="nav-container"
        style={{
          ...(!sidebarOpen && !flag3
            ? {
                transition: "width 0.3s, opacity 0.3s, transform 0.3s",
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              }
            : {}),
        }}
        className={joinClassNames(
          flag3 ? "" : "transition sm:delay-150 duration-300",
          "z-[60] fixed w-full pb-[--workspace-height] md:pb-0 bottom-0 start-0",
          renderNav
            ? sidebarOpen
              ? "md:w-[--sidebar-width] bottom-0 top-0 translate-x-0"
              : "md:w-[--workspace-width] bottom-0 top-0 translate-x-[-100%] rtl:translate-x-full md:translate-x-0 rtl:md:translate-x-0"
            : "md:w-[--workspace-width] h-[--workspace-height] md:h-svh",
          flag2 ? "" : "opacity-0",
        )}
      >
        {renderWorkspace
          ? renderWorkspace({
              sidebarOpen,
              setSidebarOpen: setFlag,
            })
          : null}
        <div
          data-element-id="nav-sidebar-container"
          className={joinClassNames(
            flag3 ? "" : "transition duration-300",
            "overflow-hidden",
            sidebarOpen
              ? "translate-x-0 opacity-100"
              : "translate-x-[-100%] rtl:translate-x-full opacity-0",
            "fixed inset-0 w-full md:static md:w-auto",
            currentTab === "chat" ? "" : "hidden",
          )}
        >
          {renderNav
            ? renderNav({
                sidebarOpen,
                setSidebarOpen: setFlag,
                closeDesktopSidebar,
              })
            : null}
        </div>
        {sidebarOpen && renderNav ? (
          <div
            onMouseDown={handleMouseDown}
            className="hidden md:flex absolute top-0 bottom-0 w-2 cursor-col-resize items-center justify-center z-[70] hover:bg-blue-500/50 active:bg-blue-500/70 transition-colors"
            style={{
              insetInlineEnd: "-4px",
            }}
          />
        ) : null}
      </div>
      <div
        data-element-id="main-content-area"
        className={joinClassNames(
          "flex-1 flex-col md:pb-0",
          flag3 ? "" : "transition-[padding] duration-300",
          currentTab === "chat" ? "" : " pb-[--workspace-height]",
          "ps-0 md:ps-[--current-sidebar-width]",
          sidebarOpen && currentTab === "chat" ? "hidden md:flex" : "flex",
        )}
        onTouchMove={(event) => {
          if (!state) return;
          const number2 = isRtlDocument()
            ? state.clientX - event.touches[0].clientX
            : event.touches[0].clientX - state.clientX;
          if (
            !(
              2 * Math.abs(event.touches[0].clientY - state.clientY) >
              Math.abs(number2)
            ) &&
            number2 > 40
          ) {
            if (window.getSelection()?.toString?.() === "") {
              setFlag(true);
            }
            setState(null);
          }
        }}
        onTouchStart={(event) => {
          if (!(getDirectionalClientX(event.touches[0]) > 50)) {
            setState(event.touches[0]);
          }
        }}
        onTouchEnd={() => {
          setState(null);
        }}
      >
        {children({
          sidebarWidth: renderNav ? savedSidebarWidth : 70,
          sidebarOpen,
          setSidebarOpen: setFlag,
          closeDesktopSidebar,
        })}
      </div>
    </div>
  ) : (
    children({
      desktopSidebarOpen: false,
      sidebarWidth: 0,
      sidebarOpen: false,
      closeDesktopSidebar,
      setSidebarOpen,
    })
  );
}
