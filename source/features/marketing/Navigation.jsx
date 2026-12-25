import { NavigationSidebarLayout } from "./NavigationSidebarLayout.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import {
  useSavedSidebarOpen,
  useSavedSidebarWidth,
} from "../settings/appearancePreferences.js";
import { useKeyboardShortcuts } from "../settings/appPreferences.js";
import { getDirectionalClientX } from "../../i18n/RightToLeftLayoutUtilities.js";
import { keyboardShortcuts } from "../settings/settingsDefaults.js";
import { isWideViewport } from "../../shared/utils/browser.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { useKeyboardShortcut } from "../chat/useKeyboardShortcut.js";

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
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarReady, setIsSidebarReady] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [isResizing, setIsResizing] = useState(false);
  const sidebarWidthRef = useRef(384);
  const [savedShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  useMountEffect(() => {
    if (isWideViewport()) {
      setIsSidebarOpen(!!savedSidebarOpen);
    } else {
      setIsSidebarOpen(false);
    }
    sidebarWidthRef.current =
      typeof savedSidebarWidth == "number" && savedSidebarWidth > 0
        ? savedSidebarWidth
        : 384;
    setTimeout(() => {
      setIsSidebarReady(true);
    }, 500);
  });
  useEffect(() => {
    setSavedSidebarOpen(isSidebarOpen);
  }, [isSidebarOpen, setSavedSidebarOpen]);
  useKeyboardShortcut(
    `mod+${savedShortcuts.sidebar}`,
    () => {
      setIsSidebarOpen((previousFlag) => !previousFlag);
    },
    {
      enabled: !!savedShortcuts.sidebar,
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
        sidebarWidthRef.current = sidebarWidth;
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
        setSavedSidebarWidth(sidebarWidthRef.current);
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
      setIsSidebarOpen(false);
    }
  }, [setIsSidebarOpen]);
  const sidebarWidth = isSidebarOpen
    ? renderNav
      ? savedSidebarWidth
      : 70
    : 50 * !!showWorkspaceBar;
  return showNav ? (
    <NavigationSidebarLayout
      isSidebarReady={isSidebarReady}
      savedSidebarWidth={savedSidebarWidth}
      sidebarWidth={sidebarWidth}
      renderWorkspace={renderWorkspace}
      isSidebarOpen={isSidebarOpen}
      isResizing={isResizing}
      renderNav={renderNav}
      setIsSidebarOpen={setIsSidebarOpen}
      currentTab={currentTab}
      closeDesktopSidebar={closeDesktopSidebar}
      handleMouseDown={handleMouseDown}
      touchStart={touchStart}
      setTouchStart={setTouchStart}
      children={children}
    />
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
