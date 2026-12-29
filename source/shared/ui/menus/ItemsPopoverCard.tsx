import { PopoverCard } from "../PopoverCard.tsx";
import type { PopoverCardProps } from "../PopoverCard.tsx";

export function ItemsPopoverCard(props: PopoverCardProps) {
  return (
    <PopoverCard surface="popup" rounded="xl" padding="2" layer="60" textSize="sm" {...props} />
  );
}
