import { List } from "../../shared/ui/List.jsx";

export function UsedByLimitsList(props) {
  return (
    <List
      space="2"
      textSize="sm"
      overflow="auto"
      scrollbar
      tone="captionSlate"
      line="slateLight"
      ps="4"
      ms="1.5"
      sideLine="start"
      className="max-h-60"
      {...props}
    />
  );
}
