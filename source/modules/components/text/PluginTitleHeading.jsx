import { Heading } from "../ui/Heading.jsx";

export function PluginTitleHeading(props) {
  return (
    <Heading
      minZero
      scale="xl2"
      weight="semibold"
      layout="rowStart"
      gap="2"
      {...props}
    />
  );
}
