import { Heading } from "../components/ui/Heading.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";

export function McpsStoreItem(props) {
  return (
    <SplitRow
      fullWidth
      padding="4"
      gap="2"
      rounded="xl"
      bordered
      line="slate"
      highlight="glass"
      group
      cursor="pointer"
      {...props}
    />
  );
}

export function McpStoreItemTitle(props) {
  return (
    <Heading level={3} weight="semibold" scale="sm" lineClamp="2" {...props} />
  );
}
