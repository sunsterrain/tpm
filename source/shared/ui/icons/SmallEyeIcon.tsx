import { EyeIcon } from "../../icons/EyeIcon.tsx";
import type { ComponentProps } from "react";

export function SmallEyeIcon(props: ComponentProps<typeof EyeIcon>) {
  return <EyeIcon className="w-4 h-4 shrink-0" {...props} />;
}
