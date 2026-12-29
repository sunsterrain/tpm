import type { ComponentProps } from "react";

export function TrailingLinkButton(props: ComponentProps<"button">) {
  return <button className="text-blue-500 ms-auto block" {...props} />;
}
