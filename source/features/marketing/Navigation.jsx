import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import {
  useSavedSidebarOpen,
  useSavedSidebarWidth,
} from "../settings/appearancePreferences.js";
import { useKeyboardShortcuts } from "../settings/appPreferences.js";
import {
  getDirectionalClientX,
  isRtlDocument,
} from "../../i18n/RightToLeftLayoutUtilities.js";
import { keyboardShortcuts } from "../settings/settingsDefaults.js";
import { isWideViewport } from "../../shared/utils/browser.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { useKeyboardShortcut } from "../chat/useKeyboardShortcut.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Box } from "../../shared/ui/Box.jsx";
import {
  NavContainer,
  NavSidebarContainer,
  NavigationResizeHandle,
  NavigationToggleDock,
} from "./NavigationElements.jsx";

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
  const [touchStart, setTouchStart] = useState(null);
  const [isResizing, setIsResizing] = useState(false);
  const ref = useRef(384);
  const [keyboardShortcuts8] = useKeyboardShortcuts(keyboardShortcuts);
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
      const elementById = document.getElementById("nav-handler");
      const handleMousemove = (pointerEvent) => {
        const sidebarWidth = Math.min(
          700,
          Math.max(280, getDirectionalClientX(pointerEvent)),
        );
        ref.current = sidebarWidth;
        if (elementById) {
          elementById.style.setProperty("--sidebar-width", `${sidebarWidth}px`);
          elementById.style.setProperty(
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
      {isResizing ? <NavigationResizeHandle /> : null}
      <NavContainer
        data-element-id="nav-container"
        style={{
          ...(!sidebarOpen && !isResizing
            ? {
                transition: "width 0.3s, opacity 0.3s, transform 0.3s",
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              }
            : {}),
        }}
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
        <NavSidebarContainer
          data-element-id="nav-sidebar-container"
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
        </NavSidebarContainer>
        {sidebarOpen && renderNav ? (
          <NavigationToggleDock
            onMouseDown={handleMouseDown}
            style={{
              insetInlineEnd: "-4px",
            }}
          />
        ) : null}
      </NavContainer>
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
          if (!touchStart) return;
          const swipeDistance = isRtlDocument()
            ? touchStart.clientX - event.touches[0].clientX
            : event.touches[0].clientX - touchStart.clientX;
          if (
            !(
              2 * Math.abs(event.touches[0].clientY - touchStart.clientY) >
              Math.abs(swipeDistance)
            ) &&
            swipeDistance > 40
          ) {
            if (window.getSelection()?.toString?.() === "") {
              setFlag(true);
            }
            setTouchStart(null);
          }
        }}
        onTouchStart={(event) => {
          if (!(getDirectionalClientX(event.touches[0]) > 50)) {
            setTouchStart(event.touches[0]);
          }
        }}
        onTouchEnd={() => {
          setTouchStart(null);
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
