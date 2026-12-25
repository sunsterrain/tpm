import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";

export function AgentsWidgetDirectUrlLinkFrame(props) {
  return (
    <Anchor tone="accentLight" ms="7" cursor="pointer" underline {...props} />
  );
}

export function ApiKeyPlaceholderNote(props) {
  return (
    <Box textSize="sm" mb="2" ms="7" className="text-gray-600" {...props} />
  );
}

export function WidgetCodeBox(props) {
  return (
    <Box
      padding="2"
      overflow="auto"
      ms="7"
      nowrap
      className="bg-gray-200"
      {...props}
    />
  );
}

export function WidgetUrlRow(props) {
  return (
    <CenteredRow
      mt="2"
      rounded="xl"
      px="2"
      py="1"
      bordered
      line="medium"
      shadow="sm"
      fitWidth
      extraClassName="ms-7"
      {...props}
    />
  );
}

export function AgentsWidgetApiCopyButton(props) {
  return (
    <Button
      weight="semibold"
      layout="row"
      gap="1"
      scale="sm"
      align="center"
      w="24"
      {...props}
    />
  );
}
