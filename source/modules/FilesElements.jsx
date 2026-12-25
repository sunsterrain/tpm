import { Box } from "./components/ui/Box.jsx";
import { Column } from "./components/ui/Column.jsx";
import { Heading } from "./components/ui/Heading.jsx";
import { Stack } from "./components/ui/Stack.jsx";

export function KnowledgeBaseHeading(props) {
  return (
    <Heading scale="xl3" weight="bold" layout="rowStart" gap="2" {...props} />
  );
}

export function CloudLoginPrompt(props) {
  return <Stack my="4" mb="2" textSize="sm" weight="medium" {...props} />;
}

export function EnableSearchKnowledgeBaseDemoCard(props) {
  return (
    <Box
      line="slate"
      rounded="2xl"
      mx="auto"
      overflow="hidden"
      bordered
      className="w-[250px] @[400px]:w-[320px] aspect-[756/226]"
      {...props}
    />
  );
}

export function GoToAgentsPageColumn(props) {
  return (
    <Column
      borderTop
      line="slate"
      pt="5"
      extraClassName="sm:pt-7"
      textAlign="center"
      align="center"
      justify="center"
      gap="2"
      gapSm="4"
      {...props}
    />
  );
}
