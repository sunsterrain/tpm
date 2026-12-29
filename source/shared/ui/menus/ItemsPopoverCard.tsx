import { joinClassNames } from "../../utils/joinClassNames.ts";
import { PopoverCard, type PopoverCardProps } from "../PopoverCard.tsx";

export function ItemsPopoverCard(props: PopoverCardProps) {
  return (
    <PopoverCard
      surface="popup"
      {...props}
      className={joinClassNames("rounded-xl p-2 z-[60] text-sm", props.className)}
    />
  );
}
