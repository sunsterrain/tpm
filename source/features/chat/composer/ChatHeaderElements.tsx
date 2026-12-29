import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { Field } from "../../../shared/ui/Field.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function OpenSidebarCard(props: StackProps) {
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

export function OpenSidebarSection(props: StackProps) {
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

export function ChatOpenSidebar(props: ButtonProps) {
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

export function BreadcrumbSlash(props: TextProps) {
  return <Text px="1" scale="base" className="text-slate-400 dark:text-slate-600" {...props} />;
}

export function ChatEditTitle(props: FieldProps) {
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

export function HeaderSaleFrame(props: StackProps) {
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

export function ChatBuyLicenseButton({
  activePromotion,
  ...props
}: Omit<ButtonProps, "activePromotion"> & { activePromotion: boolean }) {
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
      className={joinClassNames(
        "bg-gradient-to-r shadow-red-500/25 hover:shadow-red-500/35 active:shadow-red-500/20",
        activePromotion
          ? "border-pink-300/70 from-pink-500 to-red-600"
          : "border-red-300/70 from-red-600 via-rose-600 to-orange-500",
      )}
      {...props}
    />
  );
}

export function OfferShimmer(props: ComponentProps<"span">) {
  return (
    <span
      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      {...props}
    />
  );
}

export function OfferPingRing(props: TextProps) {
  return (
    <Text rounded="xl" position="absolute" edges="all" ping className="bg-white/35" {...props} />
  );
}

export function OfferCouponText(props: TextProps) {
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

export function HeaderSaleText(props: TextProps) {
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

export function BuyALicenseText(props: TextProps) {
  return (
    <Text hidden from="small" scale="sm" weight="bold" extraClassName="leading-4" {...props} />
  );
}

export function BuyNowText(props: TextProps) {
  return <Text scale="xs" weight="bold" from="onlyPhone" className="leading-3" {...props} />;
}

export function OffThisWeekText(props: TextProps) {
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
