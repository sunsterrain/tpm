import { SummaryLine } from "../components/ui/SummaryLine.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";

export function AppCrashRecoveryOptionsPanelDetails(props) {
  return (
    <details
      className="space-y-8 text-center p-4 rounded-md border border-gray-200 my-4"
      {...props}
    />
  );
}

export function AppCrashRecoveryOptionsToggle(props) {
  return (
    <SummaryLine
      scale="lg"
      weight="semibold"
      my="4"
      cursor="pointer"
      underlineOnHover
      {...props}
    />
  );
}

export function AppCrashDataDumpText(props) {
  return (
    <TextAreaField
      rounded="md"
      fullWidth
      bordered
      p="2"
      className="h-64 border-gray-200"
      {...props}
    />
  );
}
