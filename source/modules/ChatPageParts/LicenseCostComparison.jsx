import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import {
  CircleLineIcon,
  licenseComparisonRows,
  FeatureDescription,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Box } from "../components/ui/Box.jsx";
import { List } from "../components/ui/List.jsx";
export function LicenseCostComparison() {
  const { i18n, _ } = useLingui();
  const textNode = (
    <Text layout="inlineFlex" noShrink justify="center" alignItems="center">
      <CheckCircleFilledIcon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
    </Text>
  );
  const textNode2 = (
    <Text layout="inlineFlex" noShrink justify="center" alignItems="center">
      <CircleLineIcon className="w-4 h-4 text-orange-400 dark:text-orange-300" />
    </Text>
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
            <Box
              tone="bodyLight"
              textSize="sm"
              weight="semibold"
              px="5"
              py="4"
              className="col-span-3"
            />
            <Row
              gap="2"
              mx="auto"
              px="5"
              py="4"
              className={joinClassNames("col-span-5")}
            >
              <img
                src="/logo.png"
                alt={""}
                aria-hidden="true"
                className="h-6 w-6 shrink-0 rounded-md"
              />
              <Text scale="base" weight="semibold">
                TypingMind
              </Text>
            </Row>
            <Stack
              mx="auto"
              className="col-span-4"
              px="5"
              py="4"
              textSize="base"
              weight="semibold"
            >
              <Trans id="8bo68k" /* ChatGPT Plus/Claude Pro */ />
            </Stack>
          </ResponsiveGrid>
          <Stack overflow="hidden" rounded="2xl" bordered line="glass">
            {licenseComparisonRows.map((licenseComparisonRow, index) => (
              <ResponsiveGrid columns={12} key={licenseComparisonRow.label.id}>
                <Stack
                  textSize="sm"
                  weight="semibold"
                  px="5"
                  py="4"
                  className={joinClassNames(
                    "col-span-3",
                    index > 0 ? text : "",
                  )}
                >
                  {i18n._(licenseComparisonRow.label)}
                </Stack>
                <Row
                  align="start"
                  gap="2.5"
                  textSize="sm"
                  px="5"
                  py="4"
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
                </Row>
                <Row
                  align="start"
                  gap="2.5"
                  textSize="sm"
                  px="5"
                  py="4"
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
                </Row>
              </ResponsiveGrid>
            ))}
          </Stack>
          <Box
            aria-hidden="true"
            position="absolute"
            rounded="2xl"
            line="blue"
            edges="row"
            clickThrough
            sideLine="thick"
            className="start-[25%] w-[41.6667%]"
          />
        </Stack>
        <List
          line="glass"
          rounded="2xl"
          overflow="hidden"
          bordered
          from="onlyPhone"
        >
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
              <Box
                space="2"
                padding="3"
                rounded="2xl"
                line="blueStrong"
                sideLine="thick"
                className="dark:border-blue-400"
              >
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
              </Box>
              <Stack space="2" rounded="xl" px="3">
                <Row gap="1.5" textSize="base" weight="semibold" tone="label">
                  {textNode2}
                  <span>ChatGPT Plus / Claude Pro</span>
                </Row>
                <Paragraph tone="ink" scale="sm" ps="6">
                  <FeatureDescription
                    features={licenseComparisonRow.subs}
                    i18n={i18n}
                  />
                </Paragraph>
              </Stack>
            </Stack>
          ))}
        </List>
      </div>
    </Stack>
  );
}
