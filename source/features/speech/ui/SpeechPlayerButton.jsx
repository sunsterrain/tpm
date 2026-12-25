import { PillButton } from "../../../shared/ui/PillButton.jsx";

export function SpeechPlayerButton(props) {
  return (
    <PillButton
      variant="card"
      layout="rowCenter"
      gap="2"
      transition="all"
      padding="md"
      {...props}
    />
  );
}
