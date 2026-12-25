import { Anchor } from "../../../../shared/ui/Anchor.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { SummaryLine } from "../../../../shared/ui/SummaryLine.jsx";

export function ResponseCitationsToggle(props) {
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

export function ResponseCitationsList(props) {
  return (
    <Stack mt="1" ps="4" sideLine="startThick" pt="2" space="1" {...props} />
  );
}

export function ResponseCitationsLink(props) {
  return (
    <Anchor
      tone="body"
      scale="sm"
      underlineOnHover
      className="hover:!text-blue-500"
      {...props}
    />
  );
}
