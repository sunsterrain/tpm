import type { ComponentProps } from "react";

export function FormGroupCaption(props: ComponentProps<"p">) {
  return <p className="px-2 text-sm cursor-default text-gray-500 font-semibold" {...props} />;
}
