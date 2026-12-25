import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function MemoriesText(props) {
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

export function AgentMemoriesList(props) {
  return (
    <Stack
      scrollbar
      mt="2"
      className="max-h-[7.5rem]"
      overflow="yAuto"
      {...props}
    />
  );
}
