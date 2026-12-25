import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  NavigationResizeHandle,
  NavContainer,
  NavSidebarContainer,
  NavigationToggleDock,
} from "./NavigationElements.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { isRtlDocument, getDirectionalClientX } from "../../i18n/RightToLeftLayoutUtilities.js";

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
  return (
    <div
      id="nav-handler"
      style={{
        "--sidebar-width": `${isSidebarReady ? savedSidebarWidth : 384}px`,
        "--current-sidebar-width": `${sidebarWidth}px`,
      }}
      className={joinClassNames(
        renderWorkspace
          ? isSidebarOpen
            ? "[--workspace-height:calc(58px+env(safe-area-inset-bottom))] [--workspace-width:70px]"
            : "[--workspace-height:calc(58px+env(safe-area-inset-bottom))] [--workspace-width:50px]"
          : "[--workspace-height:0px] [--workspace-width:0px]",
      )}
    >
      {isResizing ? <NavigationResizeHandle /> : null}
      <NavContainer
        data-element-id="nav-container"
        style={{
          ...(!isSidebarOpen && !isResizing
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
            ? isSidebarOpen
              ? "md:w-[--sidebar-width] bottom-0 top-0 translate-x-0"
              : "md:w-[--workspace-width] bottom-0 top-0 translate-x-[-100%] rtl:translate-x-full md:translate-x-0 rtl:md:translate-x-0"
            : "md:w-[--workspace-width] h-[--workspace-height] md:h-svh",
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
          hidden={!(currentTab === "chat")}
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
        from={isSidebarOpen && currentTab === "chat" ? "medium" : undefined}
        layout={isSidebarOpen && currentTab === "chat" ? undefined : "row"}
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
              setIsSidebarOpen(true);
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
          sidebarOpen: isSidebarOpen,
          setSidebarOpen: setIsSidebarOpen,
          closeDesktopSidebar,
        })}
      </Box>
    </div>
  );
}
