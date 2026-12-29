import { PlusIcon } from "../../icons/PlusIcon.tsx";
import type { ComponentProps } from "react";

export function SmallPlusIcon(props: ComponentProps<typeof PlusIcon>) {
  return <PlusIcon className="w-4 h-4 shrink-0" {...props} />;
}
