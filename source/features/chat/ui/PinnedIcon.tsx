import { PinFilledIcon } from "../../../shared/icons/PinFilledIcon.tsx";
import type { ComponentProps } from "react";

export function PinnedIcon(props: ComponentProps<typeof PinFilledIcon>) {
  return <PinFilledIcon className="w-[18px] h-[18px] shrink-0" {...props} />;
}
