import type { ComponentProps } from "react";

export function CenteredNoticeText(props: ComponentProps<"div">) {
  return <div className="font-medium text-center text-gray-700 max-w-md mx-auto" {...props} />;
}
