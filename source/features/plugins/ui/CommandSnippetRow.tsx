import type { ComponentProps } from "react";

export function CommandSnippetRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex justify-between items-center font-semibold font-mono text-sm bg-gray-200 dark:bg-slate-700 p-2 rounded-md my-2 gap-2"
      {...props}
    />
  );
}
