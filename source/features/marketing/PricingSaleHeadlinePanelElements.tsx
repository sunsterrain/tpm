import { Box } from "../../shared/ui/Box.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function PricingSaleHeadlinePanelFrame(props: StackProps) {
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

export function OffPremiumCard(props: StackProps) {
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

export function UseCodeRow(props: StackProps) {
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

export function UseCodeText(props: TextProps) {
  return <Text layout="inlineFlex" alignItems="center" gap="1.5" nowrap {...props} />;
}
