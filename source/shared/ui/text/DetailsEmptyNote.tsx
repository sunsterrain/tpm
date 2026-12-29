import type { ComponentProps } from "react";

export function DetailsEmptyNote(props: ComponentProps<"p">) {
  return (
    <p className="text-sm italic text-slate-500 dark:text-slate-400 p-4 text-center" {...props} />
  );
}
