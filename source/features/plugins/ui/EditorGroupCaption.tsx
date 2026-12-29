import type { ComponentProps } from "react";

export function EditorGroupCaption(props: ComponentProps<"p">) {
  return <p className="px-2 text-sm font-semibold text-slate-500" {...props} />;
}
