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
import { Box } from "../components/ui/Box.jsx";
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
  const [isSidebarReady, setIsSidebarReady] = useState(false);
  const [state, setState] = useState(null);
  const [isResizing, setIsResizing] = useState(false);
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
      setIsSidebarReady(true);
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
      setIsResizing(true);
      const element = document.getElementById("nav-handler");
      const handleMousemove = (pointerEvent) => {
        const sidebarWidth = Math.min(
          700,
          Math.max(280, getDirectionalClientX(pointerEvent)),
        );
        ref.current = sidebarWidth;
        if (element) {
          element.style.setProperty("--sidebar-width", `${sidebarWidth}px`);
          element.style.setProperty(
            "--current-sidebar-width",
            `${sidebarWidth}px`,
          );
        }
      };
      const handleMouseup = () => {
        setIsResizing(false);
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
        "--sidebar-width": `${isSidebarReady ? savedSidebarWidth : 384}px`,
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
      {isResizing ? (
        <Box position="fixed" cursor="resize" layer="100" edges="all" />
      ) : null}
      <Box
        data-element-id="nav-container"
        style={{
          ...(!sidebarOpen && !isResizing
            ? {
                transition: "width 0.3s, opacity 0.3s, transform 0.3s",
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              }
            : {}),
        }}
        edges="bottomStart"
        fullWidth
        position="fixed"
        layer="60"
        opacity={isSidebarReady ? undefined : "none"}
        className={joinClassNames(
          "pb-[--workspace-height] md:pb-0",
          isResizing ? "" : "transition sm:delay-150 duration-300",
          renderNav
            ? sidebarOpen
              ? "md:w-[--sidebar-width] bottom-0 top-0 translate-x-0"
              : "md:w-[--workspace-width] bottom-0 top-0 translate-x-[-100%] rtl:translate-x-full md:translate-x-0 rtl:md:translate-x-0"
            : "md:w-[--workspace-width] h-[--workspace-height] md:h-svh",
        )}
      >
        {renderWorkspace
          ? renderWorkspace({
              sidebarOpen,
              setSidebarOpen: setFlag,
            })
          : null}
        <Box
          data-element-id="nav-sidebar-container"
          fullWidth
          position="fixed"
          overflow="hidden"
          edges="all"
          transition={isResizing ? undefined : "some"}
          duration={isResizing ? undefined : "300"}
          hidden={!(currentTab === "chat")}
          className={joinClassNames(
            "md:static md:w-auto",
            sidebarOpen
              ? "translate-x-0 opacity-100"
              : "translate-x-[-100%] rtl:translate-x-full opacity-0",
          )}
        >
          {renderNav
            ? renderNav({
                sidebarOpen,
                setSidebarOpen: setFlag,
                closeDesktopSidebar,
              })
            : null}
        </Box>
        {sidebarOpen && renderNav ? (
          <Box
            onMouseDown={handleMouseDown}
            from="medium"
            align="center"
            justify="center"
            position="absolute"
            cursor="resize"
            layer="70"
            transition="colors"
            insetTo="top"
            className="bottom-0 w-2 hover:bg-blue-500/50 active:bg-blue-500/70"
            style={{
              insetInlineEnd: "-4px",
            }}
          />
        ) : null}
      </Box>
      <Box
        data-element-id="main-content-area"
        grow
        ps="0"
        from={sidebarOpen && currentTab === "chat" ? "medium" : undefined}
        layout={sidebarOpen && currentTab === "chat" ? undefined : "row"}
        className={joinClassNames(
          "flex-col md:pb-0 md:ps-[--current-sidebar-width]",
          isResizing ? "" : "transition-[padding] duration-300",
          currentTab === "chat" ? "" : " pb-[--workspace-height]",
        )}
        onTouchMove={(event) => {
          if (!state) return;
          const swipeDistance = isRtlDocument()
            ? state.clientX - event.touches[0].clientX
            : event.touches[0].clientX - state.clientX;
          if (
            !(
              2 * Math.abs(event.touches[0].clientY - state.clientY) >
              Math.abs(swipeDistance)
            ) &&
            swipeDistance > 40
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
      </Box>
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
