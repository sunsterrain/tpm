import { CenteredRow } from "../components/ui/CenteredRow.jsx";

export function ApiKeysAreLockedRow(props) {
  return (
    <CenteredRow
      tone="white"
      className="bg-red-900"
      padding="2"
      textSize="xs"
      weight="medium"
      gap="2"
      extraClassName="border-white/20"
      borderTop
      {...props}
    />
  );
}
