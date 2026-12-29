import { Box } from "../../shared/ui/Box.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ThemedButtonProps } from "../../shared/ui/ThemedButton.tsx";
import type { ComponentProps } from "react";

export function LandingHeroFrame(props: StackProps) {
  return (
    <Stack
      position="relative"
      pxLg="8"
      pb="24"
      pt="28"
      px="4"
      pxSm="6"
      isolate
      className="sm:pt-36 sm:pb-32"
      {...props}
    />
  );
}

export function HeroBackground(props: StackProps) {
  return (
    <Box
      position="absolute"
      overflow="hidden"
      clickThrough
      insetTo="top"
      className="inset-x-0 -z-10 h-[760px]"
      {...props}
    />
  );
}

export function HeroGradientLayer(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute inset-0 bg-gradient-to-b from-blue-100/80 via-cyan-50/50 to-white"
      {...props}
    />
  );
}

export function HeroDotPattern(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_55%_45%_at_50%_30%,#000_10%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_55%_45%_at_50%_30%,#000_10%,transparent_100%)]"
      {...props}
    />
  );
}

export function HeroGlow(props: StackProps) {
  return (
    <Box
      fullWidth
      position="absolute"
      rounded="full"
      maxWidth="4xl"
      className="left-1/2 top-48 h-72 -translate-x-1/2 bg-blue-400/20 blur-3xl"
      {...props}
    />
  );
}

export function HeroAnnouncementPill(props: ComponentProps<typeof Row>) {
  return (
    <Row
      mx="auto"
      fitWidth
      gap="2"
      rounded="full"
      className="bg-white/80"
      px="3"
      py="1"
      textSize="sm"
      weight="medium"
      extraClassName="text-slate-700 shadow-sm ring-1 ring-slate-200 backdrop-blur"
      {...props}
    />
  );
}

export function HeroGradientDot(props: TextProps) {
  return (
    <Text
      box="2"
      noShrink
      rounded="full"
      className="bg-gradient-to-r from-[#3c4cfb] via-[#a272f4] to-[#79c1f9]"
      {...props}
    />
  );
}

export function LandingHeroTitle(props: ComponentProps<"h1">) {
  return (
    <h1
      className="text-[length:clamp(2.25rem,11vw,3rem)] leading-[1.1] sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900"
      {...props}
    />
  );
}

export function HeroDescription(props: TextProps) {
  return (
    <Paragraph
      tone="captionSlate"
      scale="lg"
      maxWidth="2xl"
      className="mx-auto sm:text-xl text-balance"
      {...props}
    />
  );
}

export function LandingHeroOffer(props: StackProps) {
  return <Column mt="8" mtSm="10" align="center" gap="3" {...props} />;
}

export function LandingHeroBuyLicenseButton(props: ThemedButtonProps) {
  return (
    <ThemedButton
      className="sm:w-auto !h-14 !px-8 !text-lg !rounded-2xl shadow-lg shadow-blue-600/25"
      {...props}
    />
  );
}

export function HeroBenefitGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return (
    <ResponsiveGrid
      gap="px"
      className="mx-auto mt-14 sm:mt-16 max-w-6xl overflow-hidden rounded-2xl bg-slate-200 ring-1 ring-slate-200 shadow-sm"
      {...props}
    />
  );
}

export function HeroBenefitItem(props: ComponentProps<typeof Row>) {
  return (
    <Row
      align="start"
      gap="3"
      fill="white"
      padding="4"
      paddingSm="5"
      textAlign="start"
      {...props}
    />
  );
}

export function HeroBenefitCheck(props: TextProps) {
  return (
    <Text
      layout="row"
      box="6"
      tone="accent"
      noShrink
      rounded="full"
      mt="0.5"
      justify="center"
      className="bg-blue-50 ring-1 ring-blue-100"
      {...props}
    />
  );
}

export function HeroBenefitText(props: TextProps) {
  return <Text tone="slateBody" weight="medium" leading="6" className="text-[15px]" {...props} />;
}
