import { joinClassNames } from "../utils/joinClassNames.ts";

import type { ReactNode } from "react";

interface ThemedBadgeProps {
  children?: ReactNode;
  className: string | undefined;
  theme?: "default-light" | "default-dark";
}

export function ThemedBadge({ children, className, theme = "default-dark" }: ThemedBadgeProps) {
  return (
    <span
      className={`flex items-center text-xs font-semibold rounded-full px-2 py-1 antialiased transition-colors w-fit ${
        joinClassNames(
          {
            "default-dark": "bg-slate-800 text-white",
            "default-light": "text-slate-900 bg-slate-900/10 dark:text-white dark:bg-white/10",
            blue: "bg-blue-100 text-blue-600",
          }[theme],
          className,
        ) ?? ""
      }`}
    >
      {children}
    </span>
  );
}
