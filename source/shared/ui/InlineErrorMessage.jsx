import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { Paragraph } from "./Paragraph.jsx";
import { AlertCircleIconSection } from "./AlertCircleIconSection.jsx";

export function InlineErrorMessage({ message }) {
  return (
    <AlertCircleIconSection>
      <AlertCircleIcon size="4" noShrink mt="0.5" />
      <Paragraph wrapText="keepAndWrap">{message}</Paragraph>
    </AlertCircleIconSection>
  );
}
