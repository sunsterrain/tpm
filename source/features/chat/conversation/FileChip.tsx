import type { ReactNode } from "react"; import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { MouseEventHandler } from "react";

/** Small label with a file name. It is a button when `onClick` is given, plain text otherwise. */
export function FileChip({
  onClick,
  ...props
}: {
  onClick?: MouseEventHandler<HTMLButtonElement>;
  title?: string;
  children?: ReactNode;
}) {
  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      {...props}
      className={joinClassNames(
        "inline-flex max-w-full items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 align-middle text-start text-xs font-medium leading-4 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",
        onClick &&
          "cursor-pointer transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:hover:border-blue-700 dark:hover:bg-blue-950 dark:hover:text-blue-300",
      )}
    />
  );
}
