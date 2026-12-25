import { Box } from "../components/ui/Box.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";

export function GetTheMobileAppCard(props) {
  return (
    <Box
      toast="slideUp"
      position="fixed"
      padding="4"
      rounded="xl"
      bordered
      line="light"
      fill="white"
      layer="100"
      shadow="lg"
      maxWidth="md"
      duration="300"
      {...props}
    />
  );
}

export function TypingmindComMobileRow(props) {
  return (
    <SplitRow
      fill="grayMist"
      rounded="lg"
      px="4"
      py="2"
      gap="2"
      extraClassName="text-gray-800"
      {...props}
    />
  );
}
