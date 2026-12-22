// A rounded badge that starts with a gradient dot.
import { CenteredRow } from "../ui/CenteredRow.jsx";
import { GradientDot } from "../common/GradientDot.jsx";
export function GradientDotBadge({ children }) {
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
    >
      <GradientDot />
      {children}
    </CenteredRow>
  );
}
