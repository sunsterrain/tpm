import { Box } from "../components/ui/Box.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Text } from "../components/ui/Text.jsx";

export function PricingSaleHeadlinePanelFrame(props) {
  return (
    <Box
      rounded="2xl"
      textAlign="center"
      mt="4"
      mx="auto"
      px="3"
      py="2.5"
      pxSm="4"
      fitWidth
      tone="white"
      shadow="md"
      maxWidth="full"
      className="bg-gradient-to-r from-pink-500 to-red-600 shadow-red-500/20"
      {...props}
    />
  );
}

export function OffPremiumCard(props) {
  return (
    <Box
      textSize="xs"
      weight="bold"
      leading="6"
      nowrap
      className="min-[360px]:text-sm sm:text-lg"
      {...props}
    />
  );
}

export function UseCodeRow(props) {
  return (
    <CenteredRow
      mt="1"
      gapX="1.5"
      nowrap
      textSize="xs"
      extraClassName="text-white/90 sm:text-sm"
      {...props}
    />
  );
}

export function UseCodeText(props) {
  return (
    <Text layout="inlineFlex" alignItems="center" gap="1.5" nowrap {...props} />
  );
}
