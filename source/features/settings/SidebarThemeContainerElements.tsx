import type { ReactNode } from "react"; import { ScrollAreaThumb } from "@radix-ui/react-scroll-area";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { ScrollAreaScrollbar } from "@radix-ui/react-scroll-area";

export function ThemedScrollbar({ alwaysDark, ...props }: { alwaysDark: boolean; children?: ReactNode }) {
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

export function ThemedScrollThumb({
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
