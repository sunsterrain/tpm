import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function TitledParagraph({ title, children }) {
  return (
    <Stack mt="4">
      <Stack weight="semibold">{title}</Stack>
      <Paragraph mt="1">{children}</Paragraph>
    </Stack>
  );
}
