import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { PopoverCard, type PopoverCardProps } from "../../../shared/ui/PopoverCard.tsx";

export function AddResponseCard(props: PopoverCardProps) {
  return (
    <PopoverCard
      surface="card"
      {...props}
      className={joinClassNames("rounded-2xl mt-3 z-[100] text-sm", props.className)}
    />
  );
}
