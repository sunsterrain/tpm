import { Column } from "../../components/ui/Column.jsx";
import { Heading } from "../../components/ui/Heading.jsx";

export function TypingMindCloudColumn(props) {
  return (
    <Column
      align="center"
      justify="between"
      gap="2"
      position="relative"
      padding="8"
      gapSm="8"
      fullHeight
      tone="white"
      className="bg-gradient-to-br from-blue-700 to-blue-600"
      {...props}
    />
  );
}

export function TypingMindCloudHeading(props) {
  return (
    <Heading
      scale="xl"
      weight="semibold"
      tracking="wide"
      layout="rowStart"
      gap="2"
      {...props}
    />
  );
}
