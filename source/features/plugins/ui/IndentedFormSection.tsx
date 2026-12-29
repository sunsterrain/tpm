import type { ComponentProps } from "react";

export function IndentedFormSection(props: ComponentProps<"div">) {
  return <div className="ps-7 pe-2 pt-2 pb-2 space-y-4" {...props} />;
}
