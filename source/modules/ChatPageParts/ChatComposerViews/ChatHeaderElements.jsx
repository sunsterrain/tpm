import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function OpenSidebarCard(props) {
  return (
    <Box
      position="relative"
      layer="50"
      noPrint
      className="bg-white/30 dark:bg-[--main-dark-color]"
      {...props}
    />
  );
}

export function OpenSidebarSection(props) {
  return (
    <Stack
      edges="topStart"
      layout="row"
      align="center"
      justify="center"
      position="absolute"
      layer="50"
      ps="2"
      insetTo="bottom"
      {...props}
    />
  );
}

export function ChatOpenSidebar(props) {
  return (
    <Button
      variant="toolbarLight"
      layout="inlineCenter"
      tone="strong"
      rounded="xl"
      fullWidth
      transition="colors"
      box="square"
      cursor="default"
      layer="40"
      outlineColor="blue"
      {...props}
    />
  );
}

export function BreadcrumbSlash(props) {
  return (
    <Text
      px="1"
      scale="base"
      className="text-slate-400 dark:text-slate-600"
      {...props}
    />
  );
}

export function ChatEditTitle(props) {
  return (
    <Field
      variant="insetSelect"
      rounded="xl"
      layout="plain"
      padding="x3"
      fullWidth
      text="base"
      py="3"
      fullHeight
      className="dark:disabled:bg-white/5"
      {...props}
    />
  );
}

export function OffEndsEndDateSSection(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      position="absolute"
      layer="40"
      insetTo="bottom"
      edge="top2"
      className="end-2"
      {...props}
    />
  );
}

export function ChatBuyLicenseButton(props) {
  return (
    <Button
      layout="inlineCenter"
      rounded="2xl"
      gap="1.5"
      transition="all"
      position="relative"
      border
      overflowHidden
      outlineOffset
      ring
      tone="white"
      shadow="lg"
      group
      ps="1.5"
      pe="2.5"
      h="11"
      outlineColor="red"
      outlineWidth="2"
      {...props}
    />
  );
}

export function OfferShimmer(props) {
  return (
    <span
      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      {...props}
    />
  );
}

export function OfferPingRing(props) {
  return (
    <Text
      rounded="xl"
      position="absolute"
      edges="all"
      ping
      className="bg-white/35"
      {...props}
    />
  );
}

export function OfferCouponText(props) {
  return (
    <Text
      nowrap
      scale="xs"
      className="sm:text-sm"
      weight="bold"
      extraClassName="leading-3 sm:leading-4"
      {...props}
    />
  );
}

export function OffEndsEndDateSText(props) {
  return (
    <Text
      mt="0.5"
      hidden
      nowrap
      scale="fine"
      weight="semibold"
      extraClassName="uppercase text-white/85 sm:block"
      {...props}
    />
  );
}

export function BuyALicenseText(props) {
  return (
    <Text
      hidden
      from="small"
      scale="sm"
      weight="bold"
      extraClassName="leading-4"
      {...props}
    />
  );
}

export function BuyNowText(props) {
  return (
    <Text
      scale="xs"
      weight="bold"
      from="onlyPhone"
      className="leading-3"
      {...props}
    />
  );
}

export function OffThisWeekText(props) {
  return (
    <Text
      tone="whiteStrong"
      scale="fine"
      weight="semibold"
      mt="0.5"
      hidden
      from="small"
      uppercase
      {...props}
    />
  );
}
