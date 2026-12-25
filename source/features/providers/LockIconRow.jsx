import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";

export function LockIconRow(props) {
  return (
    <CenteredRow
      gap="1"
      textSize="sm"
      weight="semibold"
      tone="positive"
      {...props}
    />
  );
}
