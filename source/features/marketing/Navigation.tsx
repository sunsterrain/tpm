import {
  NavigationSidebarLayout,
  type NavigationSidebarLayoutProps,
} from "./NavigationSidebarLayout.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useSavedSidebarOpen, useSavedSidebarWidth } from "../settings/appearancePreferences.ts";
import { useKeyboardShortcuts } from "../settings/appPreferences.ts";
import { getDirectionalClientX } from "../../i18n/RightToLeftLayoutUtilities.ts";
import { keyboardShortcuts } from "../settings/settingsDefaults.ts";
import { isWideViewport } from "../../shared/utils/browser.ts";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { useKeyboardShortcut } from "../chat/useKeyboardShortcut.ts";

interface NavigationProps
  extends Pick<NavigationSidebarLayoutProps, "renderWorkspace" | "renderNav" | "children"> {
  showNav?: boolean;
  showWorkspaceBar?: boolean;
  currentTab: string;
}

export function Navigation({
  showNav = true,
  showWorkspaceBar = true,
  currentTab,
  renderWorkspace,
  renderNav,
  children,
}: NavigationProps) {
  const [savedSidebarOpen, setSavedSidebarOpen] = useSavedSidebarOpen(false);
  const [savedSidebarWidth, setSavedSidebarWidth] = useSavedSidebarWidth(384);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarReady, setIsSidebarReady] = useState(false);
  const [touchStart, setTouchStart] = useState<((value: null) => void) | null | undefined>(null);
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
      typeof savedSidebarWidth == "number" && savedSidebarWidth > 0 ? savedSidebarWidth : 384;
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
    (event: MouseEvent<any>) => {
      event.preventDefault();
      setIsResizing(true);
      const navigation = document.getElementById("nav-handler");
      const handleMousemove = (pointerEvent: { clientX: number } | MouseEvent) => {
        const sidebarWidth = Math.min(700, Math.max(280, getDirectionalClientX(pointerEvent)));
        sidebarWidthRef.current = sidebarWidth;
        if (navigation) {
          navigation.style.setProperty("--sidebar-width", `${sidebarWidth}px`);
          navigation.style.setProperty("--current-sidebar-width", `${sidebarWidth}px`);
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
    : showWorkspaceBar
      ? 50
      : 0;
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
      sidebarWidth: 0,
      sidebarOpen: false,
      closeDesktopSidebar,
      setSidebarOpen,
    })
  );
}
