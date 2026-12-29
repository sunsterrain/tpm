import type { ComponentProps } from "react";

export function CenteredErrorNote(props: ComponentProps<"div">) {
  return <div className="text-sm text-center text-red-500 my-4" {...props} />;
}
