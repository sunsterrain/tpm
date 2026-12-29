import { SummaryLine } from "../../../shared/ui/SummaryLine.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function SettingsSectionSummaryLine(props: TextProps) {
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
