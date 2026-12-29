import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function CustomModelRequestNote(props: TextProps) {
  return <Paragraph mt="3" scale="sm" className="text-blue-700 dark:text-blue-300" {...props} />;
}

export function CustomModelActions(props: StackProps) {
  return (
    <Stack
      layout="column"
      line="gray"
      fill="page"
      gap="3"
      position="sticky"
      mt="4"
      pb="1"
      pt="4"
      px="1"
      borderTop
      wrapItems
      layer="10"
      insetTo="bottom"
      className="-mx-1"
      {...props}
    />
  );
}
