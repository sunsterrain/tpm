import { PopoverCard } from "../../../shared/ui/PopoverCard.tsx";
import type { PopoverCardProps } from "../../../shared/ui/PopoverCard.tsx";

export function AddResponseCard(props: PopoverCardProps) {
  return (
    <PopoverCard surface="card" rounded="2xl" offset="3" layer="100" textSize="sm" {...props} />
  );
}
