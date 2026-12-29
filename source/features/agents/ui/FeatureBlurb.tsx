import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { ReactNode } from "react";

export function FeatureBlurb({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <Stack minZero>
      <Paragraph mt="3" weight="semibold" className="@[380px]:mt-0 @[600px]:mt-3">
        {title}
      </Paragraph>
      <Paragraph mt="1" scale="sm" tone="body">
        {children}
      </Paragraph>
    </Stack>
  );
}
