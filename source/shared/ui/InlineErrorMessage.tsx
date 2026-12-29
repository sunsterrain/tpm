import { AlertCircleIcon } from "../icons/AlertCircleIcon.tsx";
import { Paragraph } from "./Paragraph.tsx";
import { AlertCircleIconSection } from "./AlertCircleIconSection.tsx";

export function InlineErrorMessage({ message }: { message: string }) {
  return (
    <AlertCircleIconSection>
      <AlertCircleIcon size="4" noShrink mt="0.5" />
      <Paragraph wrapText="keepAndWrap">{message}</Paragraph>
    </AlertCircleIconSection>
  );
}
