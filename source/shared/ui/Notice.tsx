import type { ComponentProps, ReactNode } from "react";
import { joinClassNames } from "../utils/joinClassNames.ts";

const NOTICE_TONES = {
  error: "bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400",
  warning: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400",
  info: "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400",
};

interface NoticeProps extends ComponentProps<"div"> {
  tone: keyof typeof NOTICE_TONES;
  /** Shown before the text; the text then wraps beside it. */
  icon?: ReactNode;
}

/** A tinted box for an error, a warning or a hint. */
export function Notice({ tone, icon, className, children, ...props }: NoticeProps) {
  return (
    <div
      className={joinClassNames(
        "rounded-lg px-3 py-2 text-sm",
        NOTICE_TONES[tone],
        icon ? "flex items-start gap-2" : "",
        className,
      )}
      {...props}
    >
      {icon}
      {icon ? <div className="min-w-0 flex-1">{children}</div> : children}
    </div>
  );
}
