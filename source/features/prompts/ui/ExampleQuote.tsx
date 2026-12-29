import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ExampleQuote(props: TextProps) {
  return (
    <Text mt="2" ps="3" sideLine="startThick" flex extraClassName="flex-col" italic {...props} />
  );
}
