// A bold line over a paragraph.
import { Paragraph } from "../ui/Paragraph.jsx";
import { Stack } from "../ui/Stack.jsx";
export function TitledParagraph({ title, children }) {
  return (
    <Stack mt="4">
      <Stack weight="semibold">{title}</Stack>
      <Paragraph mt="1">{children}</Paragraph>
    </Stack>
  );
}
