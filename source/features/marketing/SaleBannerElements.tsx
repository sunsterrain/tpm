import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function MarketingSaleBannerPanel(props: StackProps) {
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

export function OffPremiumRow(props: ComponentProps<typeof Row>) {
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

export function MarketingSaleBannerOfferLink(props: TextProps) {
  return (
    <Anchor
      weight="bold"
      underlineOnHover
      className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      {...props}
    />
  );
}

export function MarketingSaleBannerCtaLink(props: TextProps) {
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

export function MarketingSaleBannerDismissButton(props: ButtonProps) {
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
