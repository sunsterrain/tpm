import type { ComponentProps } from "react";

export function ItalicEmptyNote(props: ComponentProps<"div">) {
  return (
    <div
      className="text-center text-slate-500 dark:text-slate-400 px-4 pb-4 pt-1 italic text-sm"
      {...props}
    />
  );
}
