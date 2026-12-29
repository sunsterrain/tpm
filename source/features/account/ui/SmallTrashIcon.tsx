import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import type { ComponentProps } from "react";

export function SmallTrashIcon(props: ComponentProps<typeof TrashIcon>) {
  return <TrashIcon className="w-4 h-4 shrink-0" {...props} />;
}
