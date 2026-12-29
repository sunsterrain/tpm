import { GlobeIcon } from "../../icons/GlobeIcon.tsx";
import type { ComponentProps } from "react";

export function SmallGlobeIcon(props: ComponentProps<typeof GlobeIcon>) {
  return <GlobeIcon className="h-4 w-4 shrink-0" {...props} />;
}
