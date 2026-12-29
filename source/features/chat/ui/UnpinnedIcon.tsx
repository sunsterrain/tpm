import { PinOutlineIcon } from "../../../shared/icons/PinOutlineIcon.tsx";
import type { ComponentProps } from "react";

export function UnpinnedIcon(props: ComponentProps<typeof PinOutlineIcon>) {
  return <PinOutlineIcon className="w-[18px] h-[18px] shrink-0" {...props} />;
}
