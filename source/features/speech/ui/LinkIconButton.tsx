import type { ComponentProps } from "react";

export function LinkIconButton(props: ComponentProps<"button">) {
  return <button className="text-blue-500 flex-shrink-0" {...props} />;
}
