import { Paragraph } from "../Paragraph.jsx";
import { Stack } from "../Stack.jsx";

export function TitledParagraph({ title, children }) {
  return (
    <Stack mt="4">
      <Stack weight="semibold">{title}</Stack>
      <Paragraph mt="1">{children}</Paragraph>
    </Stack>
  );
}
