import { SummaryLine } from "../../../shared/ui/SummaryLine.jsx";

export function SettingsSectionSummaryLine(props) {
  return (
    <SummaryLine
      layout="row"
      gap="2"
      justify="between"
      cursor="pointer"
      className="-mb-4 flex-row"
      {...props}
    />
  );
}
