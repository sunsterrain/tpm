import type { ComponentProps } from "react";

export function AttachmentChipRow(props: ComponentProps<"div">) {
  return <div className="flex items-center justify-start gap-2 flex-wrap mt-2" {...props} />;
}
