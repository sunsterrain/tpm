import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";

export function LandingRingBadge(props) {
  return (
    <CenteredRow
      fitWidth
      gap="2"
      px="3"
      py="1"
      rounded="full"
      className="ring-1 ring-slate-300"
      textSize="sm"
      weight="medium"
      {...props}
    />
  );
}
