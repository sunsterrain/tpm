import { ThemedScrollThumb } from "./SidebarThemeContainerElements.jsx";
import { ThemedScrollbar } from "./SidebarThemeContainerElements.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { useResolvedSidebarTheme } from "./useResolvedSidebarTheme.ts";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import { Root, Viewport } from "@radix-ui/react-scroll-area";

export function SidebarThemeContainer({ children }) {
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  return (
    <Root className="w-full h-full overflow-hidden relative">
      <Viewport className="w-full h-full relative">
        <Box
          padding="2"
          maxWidth="calc(100vw)"
          maxWidthMd="calc(var(--sidebar-width)-var(--workspace-width))"
        >
          {children}
        </Box>
      </Viewport>
      <ThemedScrollbar alwaysDark={resolvedSidebarTheme === "always-dark"}>
        <ThemedScrollThumb alwaysDark={resolvedSidebarTheme === "always-dark"} />
      </ThemedScrollbar>
    </Root>
  );
}
