import { CenteredRow } from "../../components/ui/CenteredRow.jsx";

export function LoadingSpinnerRow(props) {
  return (
    <CenteredRow
      textSize="xs"
      weight="semibold"
      tone="captionGray"
      gap="2"
      padding="2"
      {...props}
    />
  );
}
