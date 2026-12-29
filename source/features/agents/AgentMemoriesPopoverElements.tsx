import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function MemoriesText(props: TextProps) {
  return (
    <Paragraph
      layout="row"
      gap="1"
      px="2"
      className="pt-1"
      scale="xs"
      weight="medium"
      extraClassName="tracking-tight"
      tone="soft"
      {...props}
    />
  );
}

export function AgentMemoriesList(props: StackProps) {
  return <Stack scrollbar mt="2" className="max-h-[7.5rem]" overflow="yAuto" {...props} />;
}
