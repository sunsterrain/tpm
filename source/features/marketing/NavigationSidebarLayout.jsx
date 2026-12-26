import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  NavigationResizeHandle,
  NavContainer,
  NavSidebarContainer,
  NavigationToggleDock,
} from "./NavigationElements.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { isRtlDocument, getDirectionalClientX } from "../../i18n/RightToLeftLayoutUtilities.js";

const SLIDE_TRANSITION = {
  transition: "width 0.3s, opacity 0.3s, transform 0.3s",
  transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
};
const SWIPE_START_ZONE = 50;
const MINIMUM_SWIPE_DISTANCE = 40;

function getWorkspaceSizeClass({ hasWorkspaceBar, isSidebarOpen }) {
  if (!hasWorkspaceBar) return "[--workspace-height:0px] [--workspace-width:0px]";
  return isSidebarOpen
    ? "[--workspace-height:calc(58px+env(safe-area-inset-bottom))] [--workspace-width:70px]"
    : "[--workspace-height:calc(58px+env(safe-area-inset-bottom))] [--workspace-width:50px]";
}

function getNavContainerClass({ hasNav, isSidebarOpen }) {
  if (!hasNav) return "md:w-[--workspace-width] h-[--workspace-height] md:h-svh";
  return isSidebarOpen
    ? "md:w-[--sidebar-width] bottom-0 top-0 translate-x-0"
    : "md:w-[--workspace-width] bottom-0 top-0 translate-x-[-100%] rtl:translate-x-full md:translate-x-0 rtl:md:translate-x-0";
}

// Swiping inwards from the edge of the screen opens the sidebar
function createSwipeToOpenHandlers({ touchStart, setTouchStart, openSidebar }) {
  return {
    onTouchStart: (event) => {
      if (!(getDirectionalClientX(event.touches[0]) > SWIPE_START_ZONE)) {
        setTouchStart(event.touches[0]);
      }
    },
    onTouchMove: (event) => {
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
}) {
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
      {isResizing ? <NavigationResizeHandle /> : null}
      <NavContainer
        data-element-id="nav-container"
        style={isSidebarOpen || isResizing ? undefined : SLIDE_TRANSITION}
        opacity={isSidebarReady ? undefined : "none"}
        className={joinClassNames(
          "pb-[--workspace-height] md:pb-0",
          isResizing ? "" : "transition sm:delay-150 duration-300",
          getNavContainerClass({ hasNav: !!renderNav, isSidebarOpen }),
        )}
      >
        {renderWorkspace
          ? renderWorkspace({
              sidebarOpen: isSidebarOpen,
              setSidebarOpen: setIsSidebarOpen,
            })
          : null}
        <NavSidebarContainer
          data-element-id="nav-sidebar-container"
          transition={isResizing ? undefined : "some"}
          duration={isResizing ? undefined : "300"}
          hidden={!isChatTab}
          className={joinClassNames(
            "md:static md:w-auto",
            isSidebarOpen
              ? "translate-x-0 opacity-100"
              : "translate-x-[-100%] rtl:translate-x-full opacity-0",
          )}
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
      </NavContainer>
      <Box
        data-element-id="main-content-area"
        grow
        ps="0"
        from={isShowingSidebar ? "medium" : undefined}
        layout={isShowingSidebar ? undefined : "row"}
        className={joinClassNames(
          "flex-col md:pb-0 md:ps-[--current-sidebar-width]",
          isResizing ? "" : "transition-[padding] duration-300",
          isChatTab ? "" : "pb-[--workspace-height]",
        )}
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
      </Box>
    </div>
  );
}
