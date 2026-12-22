// A feature title over a short description, spaced for its container's width.
import { Paragraph } from "../ui/Paragraph.jsx";
import { Stack } from "../ui/Stack.jsx";
export function FeatureBlurb({ title, children }) {
  return (
    <Stack minZero>
      <Paragraph
        mt="3"
        weight="semibold"
        className="@[380px]:mt-0 @[600px]:mt-3"
      >
        {title}
      </Paragraph>
      <Paragraph mt="1" scale="sm" tone="body">
        {children}
      </Paragraph>
    </Stack>
  );
}
