import { Box } from "../../shared/ui/Box.jsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.jsx";
import { CircleLineIcon } from "../../shared/icons/CircleLineIcon.jsx";
import { licenseComparisonRows } from "./licenseComparisonRows.ts";
import { FeatureDescription } from "./PricingTooltip.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { ComparisonFeatureRow } from "./ui/ComparisonFeatureRow.jsx";
import { FeatureMarkSlot } from "./ui/FeatureMarkSlot.jsx";
import {
  OtherPlansRow,
  OtherPlansHeading,
  ComparisonColumnHeading,
  ComparisonFeatureLabel,
  ComparisonHighlight,
  ComparisonTableCard,
  TypingMindCard,
  TypingMindList,
  TypingMindRow,
} from "./LicenseCostComparisonElements.jsx";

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
