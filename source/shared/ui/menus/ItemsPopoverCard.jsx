import { PopoverCard } from "../PopoverCard.jsx";

export function ItemsPopoverCard(props) {
  return (
    <PopoverCard
      surface="popup"
      rounded="xl"
      padding="2"
      layer="60"
      textSize="sm"
      {...props}
    />
  );
}
