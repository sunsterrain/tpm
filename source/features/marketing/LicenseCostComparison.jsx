import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.jsx";
import { CircleLineIcon } from "../../shared/icons/CircleLineIcon.jsx";
import { licenseComparisonRows } from "./licenseComparisonRows.js";
import { FeatureDescription } from "./PricingTooltip.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { ComparisonFeatureRow } from "../../shared/ui/layout/ComparisonFeatureRow.jsx";
import { FeatureMarkSlot } from "../../shared/ui/text/FeatureMarkSlot.jsx";
import {
  ChatGptPlusClaudeProRow,
  ChatGptPlusClaudeProSection,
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
  const textNode = (
    <FeatureMarkSlot>
      <CheckCircleFilledIcon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
    </FeatureMarkSlot>
  );
  const textNode2 = (
    <FeatureMarkSlot>
      <CircleLineIcon className="w-4 h-4 text-orange-400 dark:text-orange-300" />
    </FeatureMarkSlot>
  );
  const text = "border-t border-slate-900/10 dark:border-white/10";
  return (
    <Stack as="section" mt="20" textAlign="start" space="8">
      <Stack textAlign="center" space="2">
        <Heading scale="xl2" className="sm:text-3xl" weight="semibold">
          <Trans id="6nIz3E" /* One license vs. monthly subscriptions */ />
        </Heading>
        <Paragraph tone="bodyLight" scale="sm" className="sm:text-base">
          <Trans
            id="vzMeTv"
            /* How TypingMind compares to <0>ChatGPT Plus and Claude Pro</0> */ components={{
              0: <Text inlineBlock />,
            }}
          />
        </Paragraph>
      </Stack>
      <div className="bg-white dark:bg-[#09090b]">
        <Stack position="relative" hidden className="sm:block">
          <ResponsiveGrid columns={12}>
            <ComparisonColumnHeading />
            <TypingMindRow className={joinClassNames("col-span-5")}>
              <img
                src="/logo.png"
                alt={""}
                aria-hidden="true"
                className="h-6 w-6 shrink-0 rounded-md"
              />
              <Text scale="base" weight="semibold">
                TypingMind
              </Text>
            </TypingMindRow>
            <ChatGptPlusClaudeProSection>
              <Trans id="8bo68k" /* ChatGPT Plus/Claude Pro */ />
            </ChatGptPlusClaudeProSection>
          </ResponsiveGrid>
          <ComparisonTableCard>
            {licenseComparisonRows.map((licenseComparisonRow, index) => (
              <ResponsiveGrid columns={12} key={licenseComparisonRow.label.id}>
                <ComparisonFeatureLabel
                  className={joinClassNames(
                    "col-span-3",
                    index > 0 ? text : "",
                  )}
                >
                  {i18n._(licenseComparisonRow.label)}
                </ComparisonFeatureLabel>
                <ComparisonFeatureRow
                  className={joinClassNames(
                    "col-span-5",
                    index > 0 ? text : "",
                  )}
                >
                  <span className="sm:mt-0.5">{textNode}</span>
                  <span>
                    <FeatureDescription
                      features={licenseComparisonRow.typingmind}
                      i18n={i18n}
                    />
                  </span>
                </ComparisonFeatureRow>
                <ComparisonFeatureRow
                  className={joinClassNames(
                    "col-span-4",
                    index > 0 ? text : "",
                  )}
                >
                  <span className="sm:mt-0.5">{textNode2}</span>
                  <span>
                    <FeatureDescription
                      features={licenseComparisonRow.subs}
                      i18n={i18n}
                    />
                  </span>
                </ComparisonFeatureRow>
              </ResponsiveGrid>
            ))}
          </ComparisonTableCard>
          <ComparisonHighlight aria-hidden="true" />
        </Stack>
        <TypingMindList>
          {licenseComparisonRows.map((licenseComparisonRow) => (
            <Stack
              as="li"
              padding="4"
              space="3"
              key={licenseComparisonRow.label.id}
            >
              <Paragraph scale="sm" weight="semibold" tone="bodyLight">
                {i18n._(licenseComparisonRow.label)}
              </Paragraph>
              <TypingMindCard>
                <Row gap="1.5" textSize="base" weight="semibold">
                  {textNode}
                  <InlineRow gap="1">
                    <img
                      src="/logo.png"
                      alt={""}
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 rounded"
                    />
                    TypingMind
                  </InlineRow>
                </Row>
                <Paragraph tone="ink" scale="sm" ps="6">
                  <FeatureDescription
                    features={licenseComparisonRow.typingmind}
                    i18n={i18n}
                  />
                </Paragraph>
              </TypingMindCard>
              <Stack space="2" rounded="xl" px="3">
                <ChatGptPlusClaudeProRow>
                  {textNode2}
                  <span>ChatGPT Plus / Claude Pro</span>
                </ChatGptPlusClaudeProRow>
                <Paragraph tone="ink" scale="sm" ps="6">
                  <FeatureDescription
                    features={licenseComparisonRow.subs}
                    i18n={i18n}
                  />
                </Paragraph>
              </Stack>
            </Stack>
          ))}
        </TypingMindList>
      </div>
    </Stack>
  );
}
