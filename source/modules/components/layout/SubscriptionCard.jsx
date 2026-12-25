import { Column } from "../ui/Column.jsx";

export function SubscriptionCard(props) {
  return (
    <Column
      rounded="lg"
      bordered
      line="slateGlass"
      fill="glass"
      padding="4"
      {...props}
    />
  );
}
