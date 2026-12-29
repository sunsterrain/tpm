import { Box } from "../../shared/ui/Box.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function TeamPromotionContent(props: StackProps) {
  return (
    <Stack space="10" position="relative" spaceSm="16" overflow="hidden" antialiased {...props} />
  );
}

export function TeamIntroductionColumn(props: StackProps) {
  return <Column px="4" pxSm="6" align="center" gap="5" mx="auto" {...props} />;
}

export function TeamIntroPill(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      rounded="xl"
      textSize="sm"
      weight="semibold"
      px="3"
      py="1.5"
      fitWidth
      tone="white"
      leading="none"
      nowrap
      className="bg-gradient-to-br from-blue-500 to-cyan-500"
      {...props}
    />
  );
}

export function UnifiedWorkspaceTitle(props: ComponentProps<"h2">) {
  return <h2 className="max-w-4xl text-center text-4xl sm:text-6xl font-semibold" {...props} />;
}

export function TeamDescription({
  inApp,
  ...props
}: Omit<TextProps, "inApp"> & { inApp: boolean }) {
  return (
    <Paragraph
      tone="slateBody"
      scale="base"
      layout="center"
      maxWidth="2xl"
      className={inApp ? "dark:text-slate-200" : ""}
      {...props}
    />
  );
}

export function TeamAdTabList(props: ComponentProps<typeof Row>) {
  return (
    <Row
      mb="8"
      mbSm="12"
      overflow="xAuto"
      gap="2"
      gapSm="4"
      gapLg="6"
      px="4"
      fullWidth
      maxWidth="full"
      className="xl:justify-center"
      align="none"
      {...props}
    />
  );
}

export function TeamAdTabColumn(props: StackProps) {
  return (
    <Column
      position="relative"
      align="center"
      px="2"
      py="3"
      transition="some"
      className="gap-[1.125rem]"
      cursor="pointer"
      extraClassName="min-w-[6rem]"
      noShrink
      {...props}
    />
  );
}

export function TeamFeatureIconFrame(props: StackProps) {
  return (
    <Stack
      box="12"
      layout="row"
      align="center"
      justify="center"
      bordered
      transition="opacity"
      className="border-white bg-white/40 rounded-[14px] backdrop-blur-xl"
      {...props}
    />
  );
}

export function TeamFeatureLabel({
  inApp,
  ...props
}: Omit<TextProps, "inApp"> & { inApp: boolean }) {
  return (
    <Text
      scale="xs"
      weight="semibold"
      nowrap
      transition="colors"
      className={inApp ? "dark:text-slate-100" : ""}
      {...props}
    />
  );
}

export function TeamFeatureCenter(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      position="absolute"
      overflow="hidden"
      layer="10"
      shadow="sm"
      className="top-[0.4rem] w-[3.5rem] h-[3.5rem] rounded-[18px] p-[1px] bg-gradient-to-b from-white to-blue-600"
      {...props}
    />
  );
}

export function TeamFeatureAccentTile(props: StackProps) {
  return (
    <CenteredRow fill="accent" fullWidth fullHeight extraClassName="rounded-[18px]" {...props} />
  );
}

export function AiCompanyComSection(props: StackProps) {
  return <Stack fullWidth px="4" pxSm="6" position="relative" {...props} />;
}

export function TeamBrowserFrame(props: StackProps) {
  return (
    <Box
      padding="1.5"
      rounded="xl"
      paddingMd="2.5"
      bordered
      shadow="xl"
      className="md:rounded-3xl bg-white/30 backdrop-blur border-white"
      {...props}
    />
  );
}

export function TeamBrowserBar(props: StackProps) {
  return (
    <Box
      from="medium"
      align="center"
      gap="2.5"
      px="3.5"
      py="1.5"
      borderBottom
      line="grayFaint"
      className="bg-gray-50/80 backdrop-blur-xl rounded-t-2xl"
      {...props}
    />
  );
}

export function AiCompanyComRow(props: StackProps) {
  return (
    <CenteredRow
      gap="1.5"
      rounded="md"
      textSize="xs"
      px="3"
      py="0.5"
      bordered
      tone="captionGray"
      className="bg-white/70 backdrop-blur min-w-[220px] border-gray-200/60"
      {...props}
    />
  );
}

export function TeamScreenshots(props: StackProps) {
  return (
    <Box
      fullWidth
      position="relative"
      rounded="lg"
      overflow="hidden"
      className="rounded-b-lg md:rounded-b-2xl md:rounded-t-none md:rounded-2xl"
      {...props}
    />
  );
}
