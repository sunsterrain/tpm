import { ScrollAreaScrollbar, ScrollAreaThumb, Root, Viewport } from "@radix-ui/react-scroll-area";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { useResolvedSidebarTheme } from "./useResolvedSidebarTheme.ts";
import { FOLLOW_APP_THEME } from "../../shared/constants/ApplicationConstants.ts";
import type { ReactNode } from "react";

export function SidebarThemeContainer({ children }: { children: ReactNode }) {
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  return (
    <Root className="w-full h-full overflow-hidden relative">
      <Viewport className="w-full h-full relative">
        <div className="p-2 max-w-[calc(100vw)] md:max-w-[calc(var(--sidebar-width)-var(--workspace-width))]">
          {children}
        </div>
      </Viewport>
      <ThemedScrollbar alwaysDark={resolvedSidebarTheme === "always-dark"}>
        <ThemedScrollThumb alwaysDark={resolvedSidebarTheme === "always-dark"} />
      </ThemedScrollbar>
    </Root>
  );
}

function ThemedScrollbar({ alwaysDark, ...props }: { alwaysDark: boolean; children?: ReactNode }) {
  return (
    <ScrollAreaScrollbar
      orientation="vertical"
      className={joinClassNames(
        alwaysDark ? "hover:bg-white/30" : "dark:hover:bg-white/30 hover:bg-slate-900/10",
        "flex select-none touch-none p-0.5 transition-colors duration-[160ms] ease-out data-[orientation=vertical]:w-2 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2",
      )}
      {...props}
    />
  );
}

function ThemedScrollThumb({
  alwaysDark,
  ...props
}: {
  alwaysDark: boolean;
  children?: ReactNode;
}) {
  return (
    <ScrollAreaThumb
      className={joinClassNames(
        alwaysDark ? "bg-white/50" : "bg-slate-900/20 dark:bg-white/50",
        "flex-1 rounded-[10px] relative before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-full before:h-full before:min-w-[20px] before:min-h-[44px] z-10",
      )}
      {...props}
    />
  );
}
