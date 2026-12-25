import { SummaryLine } from "../../../shared/ui/SummaryLine.jsx";

export function CollapsibleSectionSummary(props) {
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
