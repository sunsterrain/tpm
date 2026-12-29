import type { ComponentProps } from "react";

export function WrappingAttachmentRow(props: ComponentProps<"div">) {
  return <div className="flex flex-wrap items-center justify-start gap-2 mb-2" {...props} />;
}
