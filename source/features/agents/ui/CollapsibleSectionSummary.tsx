import { SummaryLine } from "../../../shared/ui/SummaryLine.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function CollapsibleSectionSummary(props: TextProps) {
  return (
    <SummaryLine
      layout="row"
      hoverFill="grayStrongDim"
      weight="bold"
      gap="1"
      rounded="md"
      px="2"
      py="2"
      fullWidth
      transition="all"
      cursor="default"
      turnsIcon
      {...props}
    />
  );
}
