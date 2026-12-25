import { PopoverCard } from "../../../shared/ui/PopoverCard.jsx";

export function AddResponseCard(props) {
  return (
    <PopoverCard surface="card" rounded="2xl" offset="3" layer="100" textSize="sm" {...props} />
  );
}
