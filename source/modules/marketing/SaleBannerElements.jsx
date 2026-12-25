import { Anchor } from "../components/ui/Anchor.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function MarketingSaleBannerPanel(props) {
  return (
    <Stack
      layout="row"
      align="center"
      position="sticky"
      tone="white"
      layer="60"
      insetTo="top"
      h="9"
      className="bg-gradient-to-r from-pink-500 to-red-600"
      {...props}
    />
  );
}

export function OffPremiumRow(props) {
  return (
    <Row
      grow
      minZero
      textSize="xs"
      gapX="2"
      gapXSm="2.5"
      overflow="hidden"
      ps="3"
      nowrap
      className="[justify-content:safe_center] sm:ps-10 sm:text-sm"
      {...props}
    />
  );
}

export function MarketingSaleBannerOfferLink(props) {
  return (
    <Anchor
      weight="bold"
      underlineOnHover
      className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      {...props}
    />
  );
}

export function MarketingSaleBannerCtaLink(props) {
  return (
    <Anchor
      tone="red"
      scale="xs"
      weight="semibold"
      gap="1"
      rounded="md"
      px="2"
      py="0.5"
      hidden
      fill="white"
      alignItems="center"
      className="hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
      {...props}
    />
  );
}

export function MarketingSaleBannerDismissButton(props) {
  return (
    <Button
      layout="rowCenter"
      box="7"
      rounded="md"
      noShrink
      ring
      me="1"
      outlineColor="white"
      outlineWidth="2"
      hoverTone="white"
      className="text-white/90 hover:bg-white/15 sm:me-2"
      {...props}
    />
  );
}
