import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CommandSnippetRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex justify-between items-center font-semibold font-mono text-sm bg-gray-200 dark:bg-slate-700 p-2 rounded-md my-2 gap-2",
        className,
      )}
      {...props}
    />
  );
}
