import { Anchor } from "../../../../shared/ui/Anchor.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { SummaryLine } from "../../../../shared/ui/SummaryLine.tsx";
import type { StackProps } from "../../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../../shared/ui/Text.tsx";

export function ResponseCitationsToggle(props: TextProps) {
  return (
    <SummaryLine
      hoverFill="glassPressed"
      layout="inlineCenter"
      line="slateDeep"
      gap="2"
      rounded="md"
      px="2"
      py="1"
      border
      transition="colors"
      cursor="pointer"
      {...props}
    />
  );
}

export function ResponseCitationsList(props: StackProps) {
  return <Stack mt="1" ps="4" sideLine="startThick" pt="2" space="1" {...props} />;
}

export function ResponseCitationsLink(props: TextProps) {
  return (
    <Anchor tone="body" scale="sm" underlineOnHover className="hover:!text-blue-500" {...props} />
  );
}
