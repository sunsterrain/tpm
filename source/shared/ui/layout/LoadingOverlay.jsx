import { CenteredRow } from "../CenteredRow.jsx";

export function LoadingOverlay(props) {
  return (
    <CenteredRow
      fullWidth
      position="absolute"
      fullHeight
      edges="topStart"
      {...props}
    />
  );
}
