import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";

import { AlertCircleIconSection } from "./InlineErrorMessageElements.jsx";
export function InlineErrorMessage({ message }) {
  return (
    <AlertCircleIconSection>
      <AlertCircleIcon className="w-4 h-4 mt-0.5 shrink-0" />
      <Paragraph wrapText="keepAndWrap">{message}</Paragraph>
    </AlertCircleIconSection>
  );
}
