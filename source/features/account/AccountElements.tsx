import { Box } from "../../shared/ui/Box.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function StorageBreakdownBar(props: StackProps) {
  return (
    <Box
      ringLine="slateInset"
      fullWidth
      rounded="lg"
      overflow="hidden"
      fill="white"
      className="h-2.5 dark:ring-white/10 dark:bg-white/20"
      {...props}
    />
  );
}

export function ReferralGiftTile(props: StackProps) {
  return (
    <Stack
      tone="link"
      fill="blue"
      box="12"
      layout="row"
      align="center"
      justify="center"
      rounded="2xl"
      shrinkNone
      {...props}
    />
  );
}

export function ReferralOfferHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} scale="xl" weight="bold" tracking="tight" tone="strong" {...props} />;
}

export function ReferralStatCard(props: StackProps) {
  return <Box line="slateGlass" fill="mist" rounded="2xl" px="5" py="4" bordered {...props} />;
}

export function ReferralStatLabel(props: StackProps) {
  return <Box tone="soft" caps textSize="xs" weight="semibold" {...props} />;
}

export function ReferralStatValue(props: StackProps) {
  return <Box tone="strong" textSize="2xl" weight="bold" mt="1" {...props} />;
}
