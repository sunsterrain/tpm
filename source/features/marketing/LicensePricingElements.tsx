import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { BrandLogo } from "./ui/BrandLogo.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { PromotionCountdown } from "./PromotionCountdown.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ThemedButtonProps } from "../../shared/ui/ThemedButton.tsx";
import type { ComponentProps } from "react";

export function UpgradeToPremiumSection(props: StackProps) {
  return (
    <Stack
      textAlign="center"
      space="2"
      borderBottom
      className="border-slate-900/10"
      pb="12"
      pt="8"
      extraClassName="border-dashed dark:border-white/10"
      {...props}
    />
  );
}

export function PricingChangeLicenseKeyButton(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkSoft"
      weight="semibold"
      transition="all"
      className="inline-block"
      {...props}
    />
  );
}

export function HappyCustomersSection(props: StackProps) {
  return (
    <Stack mt="12" position="relative" className="-mx-4 sm:-mx-6" overflow="hidden" {...props} />
  );
}

export function PricingLightBackground(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute inset-0 bg-[url('/assets/landing-page/hero-bg.webp')] bg-cover bg-center -scale-y-100 dark:hidden"
      {...props}
    />
  );
}

export function PricingDarkBackground(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute inset-0 bg-[url('/assets/marketing/dark-hero-bg.webp')] bg-cover bg-center -scale-y-100 dark:block hidden"
      {...props}
    />
  );
}

export function ShowLessSection(props: StackProps) {
  return <Stack mx="auto" fullWidth minZero className="flow-root" {...props} />;
}

export function ShowLessRow(props: ComponentProps<typeof Row>) {
  return <Row mt="4" position="relative" layer="10" justify="center" align="none" {...props} />;
}

export function MoreWaysToBuyHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      className="sm:text-center"
      layout="start"
      scale="xl3"
      extraClassName="sm:text-4xl"
      weight="semibold"
      {...props}
    />
  );
}

export function BulkLicenseGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return (
    <ResponsiveGrid
      columns="[1fr_auto]"
      gapX={3}
      gapY={3}
      className="p-4 border border-slate-900/10 dark:border-white/10 rounded-2xl items-center sm:flex sm:flex-row sm:items-center sm:justify-between"
      {...props}
    />
  );
}

export function BulkLicenseHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      level={3}
      scale="lg"
      className="sm:text-xl"
      weight="semibold"
      nowrap
      extraClassName="sm:whitespace-normal"
      {...props}
    />
  );
}

export function SharedLicenseNote(props: StackProps) {
  return (
    <Box
      tone="bodyLight"
      textSize="sm"
      className="col-span-2 row-start-2 sm:col-auto sm:row-auto"
      {...props}
    />
  );
}

export function WrappingRowBox(props: ComponentProps<"div">) {
  return (
    <div
      className="contents sm:flex sm:w-full sm:flex-col sm:gap-2 sm:max-w-[200px] sm:items-end"
      {...props}
    />
  );
}

export function LicenseDiscountRow(props: StackProps) {
  return (
    <WrappingRow
      className="col-start-2 row-start-1 sm:col-auto sm:row-auto"
      align="center"
      justify="end"
      gapX="1.5"
      gapY="1"
      {...props}
    />
  );
}

export function LicenseDiscountText(props: TextProps) {
  return (
    <Text
      tone="white"
      scale="fine"
      weight="semibold"
      noShrink
      nowrap
      rounded="full"
      px="1.5"
      py="0.5"
      border
      className="bg-gradient-to-r from-pink-500 to-pink-600 sm:text-xs border-pink-400"
      {...props}
    />
  );
}

export function OriginalPriceText(props: TextProps) {
  return <Text position="relative" scale="base" weight="medium" tone="bodyLight" {...props} />;
}

export function PricingBulkLicenseBuyButton(props: ThemedButtonProps) {
  return (
    <ThemedButton className="col-span-2 row-start-3 sm:col-auto sm:row-auto sm:w-fit" {...props} />
  );
}

export function PricingCountdown(
  props: WithDefaults<ComponentProps<typeof PromotionCountdown>, "className">,
) {
  return (
    <PromotionCountdown
      className="sm:mx-0 mx-auto col-span-2 row-start-4 sm:col-auto sm:row-auto text-xs"
      {...props}
    />
  );
}

export function ForTeamsColumn(props: StackProps) {
  return (
    <Column
      padding="4"
      bordered
      line="glass"
      rounded="2xl"
      responsiveRow
      align="start"
      extraClassName="sm:items-center"
      justify="between"
      gap="4"
      {...props}
    />
  );
}

export function ForTeamsHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} scale="lg" className="sm:text-xl" weight="semibold" {...props} />;
}

export function ExploreTeamsSection(props: StackProps) {
  return (
    <Stack
      layout="column"
      align="start"
      gap="2"
      fullWidth
      alignSm="end"
      className="sm:max-w-[155px]"
      {...props}
    />
  );
}

export function ContinuouslyUpdatedColumn(props: StackProps) {
  return (
    <Column
      mt="24"
      tone="white"
      padding="4"
      paddingSm="10"
      gap="4"
      textAlign="center"
      rounded="3xl"
      extraClassName="bg-[url('/assets/landing-page/cta-bg.webp')] bg-cover bg-top"
      {...props}
    />
  );
}

export function ContinuouslyUpdatedHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      level={3}
      layout="center"
      scale="xl"
      className="sm:text-2xl"
      weight="semibold"
      {...props}
    />
  );
}

export function PricingFeatureColumns(props: StackProps) {
  return <Box fullWidth gapX="10" className="columns-1 sm:columns-2" {...props} />;
}

export function PricingFeatureGroup(props: StackProps) {
  return (
    <Stack mb="6" className="break-inside-avoid" cursor="default" textAlign="start" {...props} />
  );
}

export function PricingFeatureHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} className="pb-1" scale="xs" weight="semibold" tone="soft" {...props} />;
}

export function PricingBrandLogo(
  props: WithDefaults<ComponentProps<typeof BrandLogo>, "className">,
) {
  return (
    <BrandLogo
      className="block h-4 w-4 shrink-0 overflow-hidden rounded-full bg-white"
      {...props}
    />
  );
}

export function PricingFeatureList(props: TextProps) {
  return (
    <Anchor
      tone="link"
      layout="row"
      weight="medium"
      gap="1"
      transition="all"
      align="center"
      w="fit"
      justify="center"
      underlineOnHover
      className="mx-auto"
      {...props}
    />
  );
}
