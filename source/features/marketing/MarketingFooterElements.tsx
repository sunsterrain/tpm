import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function FooterCallToAction(props: StackProps) {
  return <Stack maxWidth="5xl" px="4" pxSm="6" mx="auto" {...props} />;
}

export function ResponsiveGridSection(props: StackProps) {
  return (
    <Stack
      overflow="hidden"
      position="relative"
      className="bg-neutral-900"
      padding="6"
      paddingSm="16"
      rounded="3xl"
      {...props}
    />
  );
}

export function MarketingFooterHeading(props: ComponentProps<"h2">) {
  return (
    <h2
      className="md:text-start text-4xl sm:text-5xl tracking-tight font-medium text-white"
      {...props}
    />
  );
}

export function PageFooterNewsletterEmailInput(props: ComponentProps<"input">) {
  return (
    <input
      className="w-full sm:flex-1 sm:min-w-0 placeholder:text-sm block rounded-lg bg-neutral-800 text-white px-3.5 py-2 shadow-sm border border-slate-600 placeholder:text-slate-300 focus:outline-blue-600 focus:outline-offset-0 focus:border-transparent focus:ring-0 sm:leading-6"
      {...props}
    />
  );
}

export function PageFooterNewsletterSubmitButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="semibold"
      fullWidth
      scale="sm"
      wrap="nowrap"
      border
      outlineOffset
      ring
      tone="slateStrong"
      line="transparent"
      fill="slateFaint"
      outlineColor="white"
      outlineWidth="2"
      py="2.5"
      className="sm:w-fit px-3.5 hover:bg-slate-200 active:bg-slate-300"
      {...props}
    />
  );
}

export function FooterDecoration(props: StackProps) {
  return <Box position="absolute" insetTo="top" className="-end-10 md:-top-10" {...props} />;
}

export function MarketingFooterFrame(props: ComponentProps<"footer">) {
  return <footer className="bg-neutral-900 text-white pt-10 pb-10 sm:pt-20" {...props} />;
}

export function MarketingFooterContent(props: StackProps) {
  return <Stack maxWidth="7xl" mx="auto" px="4" pxSm="6" space="12" {...props} />;
}

export function FooterWordmark(props: ComponentProps<typeof Row>) {
  return (
    <Row
      cursor="default"
      gap="2"
      px="2"
      py="1.5"
      textSize="xl"
      weight="semibold"
      rounded="xl"
      {...props}
    />
  );
}

export function FooterLogoFrame(props: StackProps) {
  return <Stack box="10" noShrink rounded="xl" overflow="hidden" {...props} />;
}

export function PageFooterSocialLink(props: TextProps) {
  return (
    <Anchor
      tone="grayFaint"
      block
      transition="all"
      hoverTone="accentPlain"
      className="p-2"
      {...props}
    />
  );
}

export function FooterBadgeSprite(
  props: WithDefaults<ComponentProps<typeof SpriteImage>, "className">,
) {
  return <SpriteImage className="block h-14 w-14 aspect-square shrink-0" {...props} />;
}

export function FooterLinkGrid(props: StackProps) {
  return (
    <Box
      gap="4"
      columnsLg="4"
      columnsSm="2"
      className="col-span-3 xl:col-span-4 columns-2 sm:grid"
      {...props}
    />
  );
}

export function CopyrightAllRigColumn(props: StackProps) {
  return (
    <Column
      borderTop
      className="border-gray-700"
      pt="8"
      gap="2"
      extraClassName="md:flex-row"
      justify="between"
      align="center"
      {...props}
    />
  );
}

export function FooterStatusDot(props: TextProps) {
  return (
    <Text position="relative" layout="inlineFlex" rounded="full" box="2" fill="green" {...props} />
  );
}
