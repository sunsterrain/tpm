import { Box } from "../../../shared/ui/Box.jsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";

export function FinalizeInstructionDetailsFrame(props) {
  return <details className="group no-marker mb-4 text-sm ms-2" {...props} />;
}

export function FinalizeChevron(props) {
  return (
    <ChevronDownIcon
      className="h-4 w-4 -rotate-90 transition-transform group-open:rotate-0"
      {...props}
    />
  );
}

export function FinalizePromptText(props) {
  return (
    <Box
      tone="bodyLight"
      mt="2"
      ps="4"
      wrapText="keepLoose"
      sideLine="startThick"
      {...props}
    />
  );
}
