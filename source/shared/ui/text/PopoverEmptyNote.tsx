import type { ComponentProps } from "react";

export function PopoverEmptyNote(props: ComponentProps<"p">) {
  return (
    <p
      className="px-2 py-6 text-center text-sm italic text-slate-500 dark:text-slate-400"
      {...props}
    />
  );
}
