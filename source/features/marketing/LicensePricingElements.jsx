import { Anchor } from "../../shared/ui/Anchor.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { BrandLogo } from "../../shared/ui/BrandLogo.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { PromotionCountdown } from "./PromotionCountdown.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";

export function UpgradeToPremiumSection(props) {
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

export function PricingChangeLicenseKeyButton(props) {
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

export function LovedBy20641HappyCustomersSection(props) {
  return (
    <Stack
      mt="12"
      position="relative"
      className="-mx-4 sm:-mx-6"
      overflow="hidden"
      {...props}
    />
  );
}

export function PricingLightBackground(props) {
  return (
    <div
      className="absolute inset-0 bg-[url('/assets/landing-page/hero-bg.webp')] bg-cover bg-center -scale-y-100 dark:hidden"
      {...props}
    />
  );
}

export function PricingDarkBackground(props) {
  return (
    <div
      className="absolute inset-0 bg-[url('/assets/marketing/dark-hero-bg.webp')] bg-cover bg-center -scale-y-100 dark:block hidden"
      {...props}
    />
  );
}

export function ShowLessSection(props) {
  return <Stack mx="auto" fullWidth minZero className="flow-root" {...props} />;
}

export function ShowLessRow(props) {
  return (
    <Row
      mt="4"
      position="relative"
      layer="10"
      justify="center"
      align="none"
      {...props}
    />
  );
}

export function MoreWaysToBuyHeading(props) {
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

export function BulkLicenseGrid(props) {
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

export function BulkLicenseHeading(props) {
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

export function SharedLicenseNote(props) {
  return (
    <Box
      tone="bodyLight"
      textSize="sm"
      className="col-span-2 row-start-2 sm:col-auto sm:row-auto"
      {...props}
    />
  );
}

export function WrappingRowBox(props) {
  return (
    <div
      className="contents sm:flex sm:w-full sm:flex-col sm:gap-2 sm:max-w-[200px] sm:items-end"
      {...props}
    />
  );
}

export function LicenseDiscountRow(props) {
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

export function LicenseDiscountText(props) {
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

export function OriginalPriceText(props) {
  return (
    <Text
      position="relative"
      scale="base"
      weight="medium"
      tone="bodyLight"
      {...props}
    />
  );
}

export function PricingBulkLicenseBuyButton(props) {
  return (
    <ThemedButton
      className="col-span-2 row-start-3 sm:col-auto sm:row-auto sm:w-fit"
      {...props}
    />
  );
}

export function PricingCountdown(props) {
  return (
    <PromotionCountdown
      className="sm:mx-0 mx-auto col-span-2 row-start-4 sm:col-auto sm:row-auto text-xs"
      {...props}
    />
  );
}

export function ForTeamsColumn(props) {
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

export function ForTeamsHeading(props) {
  return (
    <Heading
      level={3}
      scale="lg"
      className="sm:text-xl"
      weight="semibold"
      {...props}
    />
  );
}

export function ExploreTeamsSection(props) {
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

export function ContinuouslyUpdatedColumn(props) {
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

export function ContinuouslyUpdatedHeading(props) {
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

export function PricingFeatureColumns(props) {
  return (
    <Box fullWidth gapX="10" className="columns-1 sm:columns-2" {...props} />
  );
}

export function PricingFeatureGroup(props) {
  return (
    <Stack
      mb="6"
      className="break-inside-avoid"
      cursor="default"
      textAlign="start"
      {...props}
    />
  );
}

export function PricingFeatureHeading(props) {
  return (
    <Heading
      level={3}
      className="pb-1"
      scale="xs"
      weight="semibold"
      tone="soft"
      {...props}
    />
  );
}

export function PricingBrandLogo(props) {
  return (
    <BrandLogo
      className="block h-4 w-4 shrink-0 overflow-hidden rounded-full bg-white"
      {...props}
    />
  );
}

export function PricingFeatureList(props) {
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
