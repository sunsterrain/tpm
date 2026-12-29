import type { ComponentProps, Dispatch, MouseEvent, SetStateAction } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { isRtlDocument, getDirectionalClientX } from "../../i18n/RightToLeftLayoutUtilities.ts";

type WorkspaceContentAreaProps = Omit<ComponentProps<"div">, "isResizing" | "isChatTab"> & {
  isResizing: boolean;
  isChatTab: boolean;
};

function WorkspaceContentArea({
  isResizing,
  isChatTab,
  className,
  ...props
}: WorkspaceContentAreaProps) {
  return (
    <div
      className={`flex-1 ps-0 ${joinClassNames(
        "flex-col md:pb-0 md:ps-[--current-sidebar-width]",
        isResizing ? "" : "transition-[padding] duration-300",
        isChatTab ? "" : "pb-[--workspace-height]",
      )} ${className ?? ""}`}
      {...props}
    />
  );
}

const SLIDE_TRANSITION = {
  transition: "width 0.3s, opacity 0.3s, transform 0.3s",
  transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
};
const SWIPE_START_ZONE = 50;
const MINIMUM_SWIPE_DISTANCE = 40;

function getWorkspaceSizeClass({
  hasWorkspaceBar,
  isSidebarOpen,
}: {
  hasWorkspaceBar: boolean;
  isSidebarOpen: boolean;
}) {
  if (!hasWorkspaceBar) return "[--workspace-height:0px] [--workspace-width:0px]";
  return isSidebarOpen
    ? "[--workspace-height:calc(58px+env(safe-area-inset-bottom))] [--workspace-width:70px]"
    : "[--workspace-height:calc(58px+env(safe-area-inset-bottom))] [--workspace-width:50px]";
}

function getNavContainerClass({
  hasNav,
  isSidebarOpen,
}: {
  hasNav: boolean;
  isSidebarOpen: boolean;
}) {
  if (!hasNav) return "md:w-[--workspace-width] h-[--workspace-height] md:h-svh";
  return isSidebarOpen
    ? "md:w-[--sidebar-width] bottom-0 top-0 translate-x-0"
    : "md:w-[--workspace-width] bottom-0 top-0 translate-x-[-100%] rtl:translate-x-full md:translate-x-0 rtl:md:translate-x-0";
}

interface CreateSwipeToOpenHandlersInput {
  touchStart: any;
  setTouchStart: (value: null) => void;
  openSidebar: () => void;
}

// Swiping inwards from the edge of the screen opens the sidebar
function createSwipeToOpenHandlers({
  touchStart,
  setTouchStart,
  openSidebar,
}: CreateSwipeToOpenHandlersInput) {
  return {
    onTouchStart: (event: any) => {
      if (!(getDirectionalClientX(event.touches[0]) > SWIPE_START_ZONE)) {
        setTouchStart(event.touches[0]);
      }
    },
    onTouchMove: (event: any) => {
      if (!touchStart) return;
      const touch = event.touches[0];
      const horizontalDistance = isRtlDocument()
        ? touchStart.clientX - touch.clientX
        : touch.clientX - touchStart.clientX;
      const verticalDistance = Math.abs(touch.clientY - touchStart.clientY);
      const isMostlyVertical = 2 * verticalDistance > Math.abs(horizontalDistance);
      if (isMostlyVertical || !(horizontalDistance > MINIMUM_SWIPE_DISTANCE)) return;
      if (window.getSelection()?.toString?.() === "") {
        openSidebar();
      }
      setTouchStart(null);
    },
    onTouchEnd: () => setTouchStart(null),
  };
}

interface NavigationSidebarLayoutProps {
  isSidebarReady: boolean;
  savedSidebarWidth: string | number;
  sidebarWidth: string | number;
  renderWorkspace:
    | ((value: { sidebarOpen: boolean; setSidebarOpen: Dispatch<SetStateAction<boolean>> }) => any)
    | null;
  isSidebarOpen: boolean;
  isResizing: boolean;
  renderNav:
    | ((value: {
        sidebarOpen: boolean;
        setSidebarOpen: Dispatch<SetStateAction<boolean>>;
        closeDesktopSidebar: () => void;
      }) => any)
    | null;
  setIsSidebarOpen: Dispatch<SetStateAction<boolean>>;
  currentTab: string;
  closeDesktopSidebar: () => void;
  handleMouseDown: (event: MouseEvent<any>) => void;
  touchStart: any;
  setTouchStart: (value: null) => void;
  children: (value: {
    sidebarWidth: string | number;
    sidebarOpen: boolean;
    setSidebarOpen: Dispatch<SetStateAction<boolean>>;
    closeDesktopSidebar: () => void;
  }) => any;
}

export function NavigationSidebarLayout({
  isSidebarReady,
  savedSidebarWidth,
  sidebarWidth,
  renderWorkspace,
  isSidebarOpen,
  isResizing,
  renderNav,
  setIsSidebarOpen,
  currentTab,
  closeDesktopSidebar,
  handleMouseDown,
  touchStart,
  setTouchStart,
  children,
}: NavigationSidebarLayoutProps) {
  const isChatTab = currentTab === "chat";
  const isShowingSidebar = isSidebarOpen && isChatTab;
  return (
    <div
      id="nav-handler"
      style={{
        "--sidebar-width": `${isSidebarReady ? savedSidebarWidth : 384}px`,
        "--current-sidebar-width": `${sidebarWidth}px`,
      }}
      className={getWorkspaceSizeClass({ hasWorkspaceBar: !!renderWorkspace, isSidebarOpen })}
    >
      {isResizing ? <div className="fixed cursor-col-resize z-[100] inset-0" /> : null}
      <div
        className={`bottom-0 start-0 w-full fixed z-[60] pb-[--workspace-height] md:pb-0 ${isSidebarReady ? "" : "opacity-0"} ${isResizing ? "" : "transition"} ${isResizing ? "" : "duration-300"} ${isResizing ? "" : "sm:delay-150"} ${getNavContainerClass({ hasNav: !!renderNav, isSidebarOpen }) ?? ""}`}
        data-element-id="nav-container"
        style={isSidebarOpen || isResizing ? undefined : SLIDE_TRANSITION}
      >
        {renderWorkspace
          ? renderWorkspace({
              sidebarOpen: isSidebarOpen,
              setSidebarOpen: setIsSidebarOpen,
            })
          : null}
        <NavSidebarContainer
          data-element-id="nav-sidebar-container"
          className={`md:static md:w-auto ${isResizing ? "" : "transition"} ${isResizing ? "" : "duration-300"} ${!isChatTab ? "hidden" : ""}`}
          isSidebarOpen={isSidebarOpen}
        >
          {renderNav
            ? renderNav({
                sidebarOpen: isSidebarOpen,
                setSidebarOpen: setIsSidebarOpen,
                closeDesktopSidebar,
              })
            : null}
        </NavSidebarContainer>
        {isSidebarOpen && renderNav ? (
          <NavigationToggleDock
            onMouseDown={handleMouseDown}
            style={{
              insetInlineEnd: "-4px",
            }}
          />
        ) : null}
      </div>
      <WorkspaceContentArea
        data-element-id="main-content-area"
        className={`${isShowingSidebar ? "hidden md:flex" : ""} ${isShowingSidebar ? "" : "flex"}`}
        isResizing={isResizing}
        isChatTab={isChatTab}
        {...createSwipeToOpenHandlers({
          touchStart,
          setTouchStart,
          openSidebar: () => setIsSidebarOpen(true),
        })}
      >
        {children({
          sidebarWidth: renderNav ? savedSidebarWidth : 70,
          sidebarOpen: isSidebarOpen,
          setSidebarOpen: setIsSidebarOpen,
          closeDesktopSidebar,
        })}
      </WorkspaceContentArea>
    </div>
  );
}

function NavSidebarContainer({
  isSidebarOpen,
  className,
  ...props
}: Omit<ComponentProps<"div">, "isSidebarOpen"> & { isSidebarOpen: boolean }) {
  return (
    <div
      className={`w-full fixed overflow-hidden inset-0 ${
        isSidebarOpen
          ? "translate-x-0 opacity-100"
          : "translate-x-[-100%] rtl:translate-x-full opacity-0"
      } ${className ?? ""}`}
      {...props}
    />
  );
}

function NavigationToggleDock(props: ComponentProps<"div">) {
  return (
    <div
      className="hidden md:flex items-center justify-center absolute cursor-col-resize z-[70] transition-colors top-0 bottom-0 w-2 hover:bg-blue-500/50 active:bg-blue-500/70"
      {...props}
    />
  );
}
