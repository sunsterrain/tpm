import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.jsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { DiscountRibbon } from "./DiscountRibbon.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { PromotionCountdown } from "./PromotionCountdown.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";

export function PlanCardColumn(props) {
  return <Column position="relative" isolate pb="6" gap="6" {...props} />;
}

export function PlanTopGlow(props) {
  return (
    <div
      className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-full rounded-t-3xl bg-gradient-to-r from-cyan-50 via-blue-200/70 to-yellow-100/60 dark:from-purple-400/25 dark:via-blue-500/25 dark:to-yellow-300/15"
      {...props}
    />
  );
}

export function PlanTopLine(props) {
  return (
    <div
      className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-56 rounded-t-3xl bg-[linear-gradient(to_bottom,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]"
      {...props}
    />
  );
}

export function PlanBottomLine(props) {
  return (
    <div
      className="absolute -inset-x-4 sm:-inset-x-6 bottom-0 -z-10 block h-40 bg-[linear-gradient(to_top,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_top,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]"
      {...props}
    />
  );
}

export function PlanWordmark(props) {
  return <Stack hidden className="sm:flex" align="center" gap="2" {...props} />;
}

export function ReviewsRow(props) {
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

export function PricingPlanItemFrame({ popular, ...props }) {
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

export function PlanDiscountRibbon(props) {
  return (
    <DiscountRibbon className="absolute -top-2 -start-1 sm:start-auto sm:-end-1 z-10" {...props} />
  );
}

export function PlanSummaryColumn(props) {
  return <Column align="center" justify="center" gap="3" fullWidth {...props} />;
}

export function PlanSubtitle(props) {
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

export function PlanPriceRow(props) {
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

export function OriginalPriceText(props) {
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

export function PlanCountdown(props) {
  return (
    <PromotionCountdown
      className="text-center leading-tight tracking-tight text-xs sm:text-sm"
      {...props}
    />
  );
}

export function PlanArrowIcon(props) {
  return (
    <ArrowRightIcon
      className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform duration-200"
      {...props}
    />
  );
}

export function PlanPriceNote(props) {
  return (
    <div
      className="col-start-2 row-start-1 sm:col-auto sm:row-auto sm:space-y-2 sm:mt-2"
      {...props}
    />
  );
}

export function PlanFeaturesHeading(props) {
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

export function PlanFeatureIcon(props) {
  return (
    <CheckCircleFilledIcon
      className="text-blue-600 dark:text-blue-400 w-3 h-3 shrink-0"
      {...props}
    />
  );
}

export function PlanLogoRow(props) {
  return <WrappingRow align="center" gap="1" ps="4" pt="1" {...props} />;
}

export function PlanLogoFrame(props) {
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

export function PlanFootnotes(props) {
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

export function PlanExpandArrow({ expanded, ...props }) {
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
