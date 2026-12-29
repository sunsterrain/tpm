import { ThemedScrollThumb } from "./SidebarThemeContainerElements.tsx";
import { ThemedScrollbar } from "./SidebarThemeContainerElements.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { useResolvedSidebarTheme } from "./useResolvedSidebarTheme.ts";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import { Root, Viewport } from "@radix-ui/react-scroll-area";
import type { ReactNode } from "react";

export function SidebarThemeContainer({ children }: { children: ReactNode }) {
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
