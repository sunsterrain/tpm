import type { ReactNode } from "react"; import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { DialogPanel } from "@headlessui/react";
import { FeatureCard } from "./FeatureCard.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ScrollAreaScrollbar, ScrollAreaThumb } from "@radix-ui/react-scroll-area";
import { Stack } from "../../shared/ui/Stack.tsx";
import { SummaryLine } from "../../shared/ui/SummaryLine.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function LandingSectionTitle(props: ComponentProps<"h2">) {
  return <h2 className="mx-auto text-center text-5xl sm:text-6xl font-semibold" {...props} />;
}

export function LandingFeatureGrid(props: StackProps) {
  return <Stack layout="grid" gap="8" fullWidth columnsAt1000="2" columns="1" {...props} />;
}

export function LandingFeatureTabSummary({
  selected,
  ...props
}: Omit<TextProps, "selected"> & { selected: boolean }) {
  return (
    <SummaryLine
      scale="xl"
      layout="start"
      py="2"
      fullWidth
      transition="colors"
      cursor="pointer"
      marker="none"
      className={
        selected
          ? "font-semibold text-slate-900"
          : "font-medium text-slate-600 border-b border-slate-200"
      }
      {...props}
    />
  );
}

export function FeatureTabDescription({
  selected,
  ...props
}: Omit<StackProps, "selected"> & { selected: boolean }) {
  return (
    <Box
      textAlign="start"
      pb="2"
      tone="captionSlate"
      transition="all"
      duration="300"
      className={selected ? "border-b-2 border-slate-900" : ""}
      {...props}
    />
  );
}

export function FeatureTabStage(props: StackProps) {
  return (
    <Stack
      layout="block"
      fullWidth
      position="relative"
      mx="auto"
      my="4"
      fullHeight
      maxWidth="xl"
      className="@[1000px]:hidden aspect-[1420/1080]"
      {...props}
    />
  );
}

export function FeatureTabProgressTrack(props: StackProps) {
  return (
    <Box
      edges="bottomStart"
      fullWidth
      position="absolute"
      overflow="hidden"
      className="h-[2px]"
      {...props}
    />
  );
}

export function FeatureTabProgressFill(props: ComponentProps<"div">) {
  return (
    <div
      className="w-full h-full bg-slate-900 -translate-x-full group-hover:translate-x-0 rtl:translate-x-full transition-transform duration-300 ease-out"
      {...props}
    />
  );
}

export function FeatureTabPictures(props: StackProps) {
  return <Box fullWidth position="relative" fullHeight hidden {...props} />;
}

export function NeedMoreDetailsGotchaSection(props: StackProps) {
  return (
    <Stack
      position="relative"
      className="bg-neutral-900"
      px="4"
      pxSm="6"
      pxLg="8"
      py="14"
      pySm="20"
      space="10"
      spaceSm="16"
      extraClassName="text-white"
      overflow="hidden"
      {...props}
    />
  );
}

export function NeedMoreDetailsGotchaHeading(props: ComponentProps<typeof Heading>) {
  return <Heading layout="center" className="text-4xl sm:text-5xl" weight="semibold" {...props} />;
}

export function FeatureGroupList(props: ComponentProps<"ul">) {
  return (
    <ul
      className="mx-auto w-[1600px] @[970px]:max-w-[950px] columns-6 @[970px]:columns-3 cursor-default"
      {...props}
    />
  );
}

export function LandingLogoSection(props: StackProps) {
  return <Stack px="4" layer="60" mt="12" mtSm="24" {...props} />;
}

export function LandingLogoRow(props: StackProps) {
  return <Stack justify="start" align="center" gapX="2" gapXMd="2" layout="inline" {...props} />;
}

export function LandingLogoImage(props: ComponentProps<"img">) {
  return (
    <img
      className="flex-col rounded-lg md:rounded-lg w-8 h-8 md:w-8 md:h-8 justify-start items-start inline-flex object-cover"
      {...props}
    />
  );
}

export function LandingLogoTyping(props: TextProps) {
  return <Text tone="slateStrong" weight="bold" className="font-inter leading-10" {...props} />;
}

export function LandingLogoMind(props: TextProps) {
  return <Text tone="accent" weight="bold" className="font-inter leading-10" {...props} />;
}

export function LandingTeamSolutionLink(props: TextProps) {
  return (
    <Anchor
      tone="grayFaint"
      scale="sm"
      weight="semibold"
      block
      line="transparent"
      transition="some"
      group
      sideLine="bottom"
      className="md:text-lg hover:text-gray-600 hover:border-b-blue-500 border-gray-400 hover:border-solid -mb-[2px]"
      {...props}
    />
  );
}

export function LandingFeatureColumn(props: StackProps) {
  return <Column px="4" pxSm="6" pxLg="8" pt="4" mx="auto" gapY="6" gapYSm="10" {...props} />;
}

export function TryForFreeGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return (
    <ResponsiveGrid
      columns={1}
      gap={2}
      mx="auto"
      className="max-w-sm"
      align="center"
      justify="center"
      {...props}
    />
  );
}

export function LandingTryFreeButton(props: ButtonProps) {
  return (
    <Button
      theme="transparent"
      rounded="xl"
      weight="semibold"
      layout="inlineCenter"
      gap="1.5"
      transition="colors"
      scale="sm"
      padding="wide"
      align="center"
      antialiased
      outlineOffset
      mutedText="light"
      h="10"
      outlineColor="slate"
      scaleSm="base"
      leading="normal"
      hoverTone="blackPlain"
      disabledFill="grayLight"
      className="text-black/80 hover:bg-slate-200"
      {...props}
    />
  );
}

export function TrustedBySection(props: StackProps) {
  return (
    <Stack
      className="bg-neutral-900"
      px="4"
      pxSm="6"
      pxLg="8"
      py="10"
      pySm="16"
      space="10"
      spaceSm="16"
      extraClassName="text-white"
      {...props}
    />
  );
}

export function TrustedByColumn(props: StackProps) {
  return <Column space="3" mx="auto" maxWidth="2xl" gap="1" {...props} />;
}

export function TrustedByHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      level={3}
      scale="xl2"
      className="sm:text-3xl"
      weight="semibold"
      layout="center"
      {...props}
    />
  );
}

export function TrustedByLogo(props: StackProps) {
  return <Box squareAspect w="24" grayscale className="sm:w-28" {...props} />;
}

export function PowerfulFeaturesSection(props: StackProps) {
  return (
    <Stack
      py="32"
      fill="slateFaint"
      px="4"
      pxSm="6"
      pxLg="8"
      mx="auto"
      space="10"
      spaceSm="16"
      {...props}
    />
  );
}

type ModelsFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

export function ModelsFeatureCard(props: ModelsFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-1 @[1000px]:col-end-2 @[1000px]:row-start-1 @[1000px]:row-end-4"
      {...props}
    />
  );
}

type PromptsFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

export function PromptsFeatureCard(props: PromptsFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-1 @[1000px]:col-end-2 @[1000px]:row-start-4 @[1000px]:row-end-7"
      {...props}
    />
  );
}

type AgentsFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

export function AgentsFeatureCard(props: AgentsFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-2 @[1000px]:col-end-2 @[1000px]:row-start-1 @[1000px]:row-end-3"
      {...props}
    />
  );
}

type PluginsFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

export function PluginsFeatureCard(props: PluginsFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-2 @[1000px]:col-end-2 @[1000px]:row-start-3 @[1000px]:row-end-5"
      {...props}
    />
  );
}

export function FeatureSquareFigure(props: StackProps) {
  return <Stack fullWidth mx="auto" squareAspect noShrink {...props} />;
}

type WideFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

export function WideFeatureCard(props: WideFeatureCardProps) {
  return (
    <FeatureCard
      className="group @[600px]:col-span-2 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-3 @[1000px]:col-end-3 @[1000px]:row-start-1 @[1000px]:row-end-4"
      {...props}
    />
  );
}

export function FeatureTopImage(props: ComponentProps<"img">) {
  return (
    <img className="w-full overflow-hidden h-48 inset-x-0 absolute z-10 bottom-0" {...props} />
  );
}

type VoiceFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

export function VoiceFeatureCard(props: VoiceFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-3 @[1000px]:col-end-3 @[1000px]:row-start-4 @[1000px]:row-end-7"
      {...props}
    />
  );
}

type PrivacyFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

export function PrivacyFeatureCard(props: PrivacyFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-2 @[1000px]:col-end-2 @[1000px]:row-start-5 @[1000px]:row-end-7"
      {...props}
    />
  );
}

export function LandingPageHeading(props: ComponentProps<"h2">) {
  return (
    <h2
      className="px-4 sm:px-6 lg:px-8 mx-auto text-center text-5xl sm:text-6xl font-semibold"
      {...props}
    />
  );
}

export function LandingFooterCallRow(props: StackProps) {
  return (
    <CenteredRow
      px="4"
      pxSm="6"
      pxLg="8"
      fullWidth
      maxWidth="none"
      className="xl:max-w-5xl"
      mx="auto"
      {...props}
    />
  );
}

export function LandingCheckGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid gap={4} className="mx-auto w-fit sm:mx-0 sm:w-full" {...props} />;
}

export function LandingCheckRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      textAlign="start"
      className="md:text-center"
      extraClassName="md:items-center md:justify-center"
      gap="2"
      textSize="sm"
      weight="medium"
      align="none"
      {...props}
    />
  );
}

export function LandingPrivacyHeading(props: ComponentProps<typeof Heading>) {
  return <Heading layout="start" className="text-5xl sm:text-6xl" weight="semibold" {...props} />;
}

export function LandingSideFigure(props: StackProps) {
  return <Box squareAspect hidden ms="8" className="@[860px]:block w-[300px]" {...props} />;
}

export function LandingDialogBackdrop(props: StackProps) {
  return <Box position="fixed" fill="black" edges="all" transition="opacity" {...props} />;
}

export function LandingDialogFrame(props: ComponentProps<typeof Row>) {
  return (
    <Row
      tone="slateStrong"
      align="end"
      justify="center"
      textAlign="center"
      extraClassName="sm:items-center"
      paddingSm="0"
      {...props}
    />
  );
}

export function LandingDialog(props: ComponentProps<typeof DialogPanel>) {
  return (
    <DialogPanel
      className="@container relative transform rounded-t-2xl sm:rounded-t-[45px] h-full bg-white transition-all max-w-6xl 0 mt-16 sm:mt-8 sm:mx-6 lg:mx-16 xl:mx-auto"
      {...props}
    />
  );
}

export function LandingCloseButton(props: ComponentProps<"button">) {
  return (
    <button
      className="fixed end-0 lg:end-8 xl:end-20 top-6 p-1 sm:p-0.5 sm:top-8 text-slate-50 z-10 text-sm bg-gray-900 rounded-s-lg sm:rounded-lg"
      {...props}
    />
  );
}

export function LandingScrollbar(props: {
  orientation?: "vertical" | "horizontal";
  children?: ReactNode;
}) {
  return (
    <ScrollAreaScrollbar
      className="flex touch-none p-0.5 rounded-full bg-gray-100 transition-colors duration-150 ease-out hover:bg-gray-200 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2.5 dark:bg-transparent"
      {...(props)}
    />
  );
}

export function LandingScrollThumb(props: {}) {
  return (
    <ScrollAreaThumb
      className="flex-1 bg-gray-400 rounded-full relative dark:bg-zinc-700"
      {...props}
    />
  );
}

type LandingFeatureRowProps = Omit<ComponentProps<typeof Row>, "groupHeading" | "first"> & {
  groupHeading: boolean;
  first: boolean;
};

export function LandingFeatureRow({ groupHeading, first, ...props }: LandingFeatureRowProps) {
  return (
    <Row
      as="li"
      align="start"
      mb="1"
      transition="all"
      className={joinClassNames("text-slate-100", groupHeading ? (first ? "" : "mt-5") : "")}
      {...props}
    />
  );
}
