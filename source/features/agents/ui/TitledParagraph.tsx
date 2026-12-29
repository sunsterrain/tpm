import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { ReactNode } from "react";

export function TitledParagraph({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <Stack mt="4">
      <Stack weight="semibold">{title}</Stack>
      <Paragraph mt="1">{children}</Paragraph>
    </Stack>
  );
}
