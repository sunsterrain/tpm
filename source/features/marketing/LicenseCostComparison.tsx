import { Box } from "../../shared/ui/Box.tsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { CircleLineIcon } from "../../shared/icons/CircleLineIcon.tsx";
import { licenseComparisonRows } from "./licenseComparisonRows.ts";
import { FeatureDescription } from "./PricingTooltip.tsx";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { ComparisonFeatureRow } from "./ui/ComparisonFeatureRow.tsx";
import { FeatureMarkSlot } from "./ui/FeatureMarkSlot.tsx";
import { List } from "../../shared/ui/List.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

function ComparisonColumnHeading(props: StackProps) {
  return (
    <Box
      tone="bodyLight"
      textSize="sm"
      weight="semibold"
      px="5"
      py="4"
      className="col-span-3"
      {...props}
    />
  );
}

function TypingMindRow(props: ComponentProps<typeof Row>) {
  return <Row gap="2" mx="auto" px="5" py="4" {...props} />;
}

function OtherPlansHeading(props: StackProps) {
  return (
    <Stack
      mx="auto"
      className="col-span-4"
      px="5"
      py="4"
      textSize="base"
      weight="semibold"
      {...props}
    />
  );
}

function ComparisonTableCard(props: StackProps) {
  return <Stack overflow="hidden" rounded="2xl" bordered line="glass" {...props} />;
}

function ComparisonFeatureLabel(props: StackProps) {
  return <Stack textSize="sm" weight="semibold" px="5" py="4" {...props} />;
}

function ComparisonHighlight(props: StackProps) {
  return (
    <Box
      position="absolute"
      rounded="2xl"
      line="blue"
      edges="row"
      clickThrough
      sideLine="thick"
      className="start-[25%] w-[41.6667%]"
      {...props}
    />
  );
}

function TypingMindList(props: StackProps) {
  return <List line="glass" rounded="2xl" overflow="hidden" bordered from="onlyPhone" {...props} />;
}

function TypingMindCard(props: StackProps) {
  return (
    <Box
      space="2"
      padding="3"
      rounded="2xl"
      line="blueStrong"
      sideLine="thick"
      className="dark:border-blue-400"
      {...props}
    />
  );
}

function OtherPlansRow(props: ComponentProps<typeof Row>) {
  return <Row gap="1.5" textSize="base" weight="semibold" tone="label" {...props} />;
}

export function LicenseCostComparison() {
  const { i18n, _ } = useLingui();
  const includedMark = (
    <FeatureMarkSlot>
      <CheckCircleFilledIcon size="4" tone="blue-600 | blue-500" />
    </FeatureMarkSlot>
  );
  const excludedMark = (
    <FeatureMarkSlot>
      <CircleLineIcon size="4" className="text-orange-400 dark:text-orange-300" />
    </FeatureMarkSlot>
  );
  const cellBorderClass = "border-t border-slate-900/10 dark:border-white/10";
  return (
    <Stack as="section" mt="20" textAlign="start" space="8">
      <Stack textAlign="center" space="2">
        <Heading scale="xl2" textSizeSm="3xl" weight="semibold">
          <Trans id="6nIz3E" /* One license vs. monthly subscriptions */ />
        </Heading>
        <Paragraph tone="bodyLight" scale="sm" textSizeSm="base">
          <Trans
            id="vzMeTv"
            /* How TypingMind compares to <0>ChatGPT Plus and Claude Pro</0> */ components={{
              0: <Text inlineBlock />,
            }}
          />
        </Paragraph>
      </Stack>
      <Box fill="white" className="dark:bg-[#09090b]">
        <Stack position="relative" hidden displaySm="block">
          <ResponsiveGrid columns={12}>
            <ComparisonColumnHeading />
            <TypingMindRow spanCols="5">
              <Box
                as="img"
                src="/logo.png"
                alt={""}
                aria-hidden="true"
                box="6"
                noShrink
                rounded="md"
              />
              <Text scale="base" weight="semibold">
                TypingMind
              </Text>
            </TypingMindRow>
            <OtherPlansHeading>
              <Trans id="8bo68k" /* ChatGPT Plus/Claude Pro */ />
            </OtherPlansHeading>
          </ResponsiveGrid>
          <ComparisonTableCard>
            {licenseComparisonRows.map((licenseComparisonRow, index) => (
              <ResponsiveGrid columns={12} key={licenseComparisonRow.label.id}>
                <ComparisonFeatureLabel
                  spanCols="3"
                  line={index > 0 ? "glass" : undefined}
                  borderTop={index > 0}
                >
                  {i18n._(licenseComparisonRow.label)}
                </ComparisonFeatureLabel>
                <ComparisonFeatureRow
                  spanCols="5"
                  line={index > 0 ? "glass" : undefined}
                  borderTop={index > 0}
                >
                  <Text mtSm="0.5">{includedMark}</Text>
                  <span>
                    <FeatureDescription features={licenseComparisonRow.typingmind} i18n={i18n} />
                  </span>
                </ComparisonFeatureRow>
                <ComparisonFeatureRow
                  spanCols="4"
                  line={index > 0 ? "glass" : undefined}
                  borderTop={index > 0}
                >
                  <Text mtSm="0.5">{excludedMark}</Text>
                  <span>
                    <FeatureDescription features={licenseComparisonRow.subs} i18n={i18n} />
                  </span>
                </ComparisonFeatureRow>
              </ResponsiveGrid>
            ))}
          </ComparisonTableCard>
          <ComparisonHighlight aria-hidden="true" />
        </Stack>
        <TypingMindList>
          {licenseComparisonRows.map((licenseComparisonRow) => (
            <Stack as="li" padding="4" space="3" key={licenseComparisonRow.label.id}>
              <Paragraph scale="sm" weight="semibold" tone="bodyLight">
                {i18n._(licenseComparisonRow.label)}
              </Paragraph>
              <TypingMindCard>
                <Row gap="1.5" textSize="base" weight="semibold">
                  {includedMark}
                  <InlineRow gap="1">
                    <Box
                      as="img"
                      src="/logo.png"
                      alt={""}
                      aria-hidden="true"
                      box="4"
                      noShrink
                      rounded="base"
                    />
                    TypingMind
                  </InlineRow>
                </Row>
                <Paragraph tone="ink" scale="sm" ps="6">
                  <FeatureDescription features={licenseComparisonRow.typingmind} i18n={i18n} />
                </Paragraph>
              </TypingMindCard>
              <Stack space="2" rounded="xl" px="3">
                <OtherPlansRow>
                  {excludedMark}
                  <span>ChatGPT Plus / Claude Pro</span>
                </OtherPlansRow>
                <Paragraph tone="ink" scale="sm" ps="6">
                  <FeatureDescription features={licenseComparisonRow.subs} i18n={i18n} />
                </Paragraph>
              </Stack>
            </Stack>
          ))}
        </TypingMindList>
      </Box>
    </Stack>
  );
}
