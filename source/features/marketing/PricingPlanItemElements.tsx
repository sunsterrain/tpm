import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.tsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { DiscountRibbon } from "./DiscountRibbon.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { PromotionCountdown } from "./PromotionCountdown.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function PlanCardColumn(props: StackProps) {
  return <Column position="relative" isolate pb="6" gap="6" {...props} />;
}

export function PlanTopGlow(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-full rounded-t-3xl bg-gradient-to-r from-cyan-50 via-blue-200/70 to-yellow-100/60 dark:from-purple-400/25 dark:via-blue-500/25 dark:to-yellow-300/15"
      {...props}
    />
  );
}

export function PlanTopLine(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-56 rounded-t-3xl bg-[linear-gradient(to_bottom,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]"
      {...props}
    />
  );
}

export function PlanBottomLine(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute -inset-x-4 sm:-inset-x-6 bottom-0 -z-10 block h-40 bg-[linear-gradient(to_top,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_top,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]"
      {...props}
    />
  );
}

export function PlanWordmark(props: StackProps) {
  return <Stack hidden className="sm:flex" align="center" gap="2" {...props} />;
}

export function ReviewsRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      gap="2"
      rounded="full"
      textSize="xs"
      px="3"
      py="1.5"
      fitWidth
      maxWidth="full"
      nowrap
      className="bg-green-500/10 dark:bg-green-500/20"
      {...props}
    />
  );
}

export function PricingPlanItemFrame({
  popular,
  ...props
}: Omit<StackProps, "popular"> & { popular: boolean }) {
  return (
    <Stack
      layout="grid"
      fullWidth
      position="relative"
      rounded="2xl"
      gapX="2"
      gapY="3"
      mx="auto"
      fill="white"
      transition="all"
      maxWidth="sm"
      className={joinClassNames(
        "dark:bg-[#09090b] sm:grid-rows-subgrid",
        popular
          ? "border-2 border-sky-500 shadow-md p-[15px]"
          : "border border-slate-900/10 dark:border-white/15 p-4",
      )}
      {...props}
    />
  );
}

export function PlanDiscountRibbon(
  props: WithDefaults<ComponentProps<typeof DiscountRibbon>, "className">,
) {
  return (
    <DiscountRibbon className="absolute -top-2 -start-1 sm:start-auto sm:-end-1 z-10" {...props} />
  );
}

export function PlanSummaryColumn(props: StackProps) {
  return <Column align="center" justify="center" gap="3" fullWidth {...props} />;
}

export function PlanSubtitle(props: TextProps) {
  return (
    <Paragraph
      tone="label"
      scale="lg"
      weight="semibold"
      layout="start"
      className="sm:text-center sm:text-base"
      {...props}
    />
  );
}

export function PlanPriceRow(props: StackProps) {
  return (
    <WrappingRow
      align="center"
      justify="center"
      gapX="1.5"
      gapY="1"
      className="sm:flex-nowrap"
      gapXSm="2"
      {...props}
    />
  );
}

export function OriginalPriceText(props: TextProps) {
  return (
    <Text
      position="relative"
      noShrink
      nowrap
      scale="xl"
      weight="medium"
      tone="bodyLight"
      {...props}
    />
  );
}

export function PlanCountdown(
  props: WithDefaults<ComponentProps<typeof PromotionCountdown>, "className">,
) {
  return (
    <PromotionCountdown
      className="text-center leading-tight tracking-tight text-xs sm:text-sm"
      {...props}
    />
  );
}

export function PlanArrowIcon(props: ComponentProps<typeof ArrowRightIcon>) {
  return (
    <ArrowRightIcon
      className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform duration-200"
      {...props}
    />
  );
}

export function PlanPriceNote(props: ComponentProps<"div">) {
  return (
    <div
      className="col-start-2 row-start-1 sm:col-auto sm:row-auto sm:space-y-2 sm:mt-2"
      {...props}
    />
  );
}

export function PlanFeaturesHeading(props: TextProps) {
  return (
    <Paragraph
      from="small"
      hidden
      scale="xs"
      weight="medium"
      tone="soft"
      extraClassName="select-none"
      {...props}
    />
  );
}

export function PlanFeatureIcon(props: ComponentProps<typeof CheckCircleFilledIcon>) {
  return (
    <CheckCircleFilledIcon
      className="text-blue-600 dark:text-blue-400 w-3 h-3 shrink-0"
      {...props}
    />
  );
}

export function PlanLogoRow(props: StackProps) {
  return <WrappingRow align="center" gap="1" ps="4" pt="1" {...props} />;
}

export function PlanLogoFrame(props: TextProps) {
  return (
    <Text
      noShrink
      rounded="full"
      fill="white"
      overflowHidden
      justify="center"
      alignItems="center"
      {...props}
    />
  );
}

export function PlanFootnotes(props: StackProps) {
  return (
    <Stack
      layout="wrap"
      tone="soft"
      align="center"
      justify="center"
      textSize="xs"
      textAlign="center"
      gapX="1"
      mx="auto"
      maxWidth="xl"
      {...props}
    />
  );
}

type PlanExpandArrowProps = Omit<ComponentProps<typeof ArrowDownIcon>, "expanded"> & {
  expanded: boolean;
};

export function PlanExpandArrow({ expanded, ...props }: PlanExpandArrowProps) {
  return (
    <ArrowDownIcon
      size="4"
      transition="transform"
      duration="300"
      className={expanded ? "rotate-180" : "group-hover:translate-y-0.5 duration-200"}
      {...props}
    />
  );
}
