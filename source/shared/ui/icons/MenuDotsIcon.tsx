import { MoreVerticalIcon } from "../../icons/MoreVerticalIcon.tsx";
import type { ComponentProps } from "react";

export function MenuDotsIcon(props: ComponentProps<typeof MoreVerticalIcon>) {
  return <MoreVerticalIcon className="w-5 h-5 shrink-0" {...props} />;
}
