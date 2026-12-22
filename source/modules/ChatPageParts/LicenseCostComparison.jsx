import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import {
  WidthHeightView2,
  licenseComparisonRows,
  FeatureDescription,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
export function LicenseCostComparison() {
  let { i18n, _: _ } = useLingui(),
    value = (
      <Text
        layout="inlineFlex"
        noShrink
        className="items-center justify-center"
      >
        <CheckCircleFilledIcon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
      </Text>
    ),
    value2 = (
      <Text
        layout="inlineFlex"
        noShrink
        className="items-center justify-center"
      >
        <WidthHeightView2 className="w-4 h-4 text-orange-400 dark:text-orange-300" />
      </Text>
    ),
    text = "border-t border-slate-900/10 dark:border-white/10";
  return (
    <Stack as="section" mt="20" textAlign="start" space="8">
      <Stack textAlign="center" space="2">
        <Text as="h2" scale="xl2" className="sm:text-3xl" weight="semibold">
          <Trans id="6nIz3E" />
        </Text>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          <Trans
            id="vzMeTv"
            components={{
              0: <Text inlineBlock />,
            }}
          />
        </p>
      </Stack>
      <div className="bg-white dark:bg-[#09090b]">
        <Stack position="relative" hidden className="sm:block">
          <ResponsiveGrid columns={12}>
            <div className="col-span-3 px-5 py-4 text-sm font-semibold text-slate-600 dark:text-slate-300" />
            <Stack
              layout="row"
              align="center"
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
            </Stack>
            <Stack
              mx="auto"
              className="col-span-4"
              px="5"
              py="4"
              textSize="base"
              weight="semibold"
            >
              <Trans id="8bo68k" />
            </Stack>
          </ResponsiveGrid>
          <Stack
            overflow="hidden"
            rounded="2xl"
            bordered
            className="border-slate-900/10 dark:border-white/10"
          >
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
                <Stack
                  layout="row"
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
                  <span className="sm:mt-0.5">{value}</span>
                  <span>
                    <FeatureDescription
                      features={licenseComparisonRow.typingmind}
                      i18n={i18n}
                    />
                  </span>
                </Stack>
                <Stack
                  layout="row"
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
                  <span className="sm:mt-0.5">{value2}</span>
                  <span>
                    <FeatureDescription
                      features={licenseComparisonRow.subs}
                      i18n={i18n}
                    />
                  </span>
                </Stack>
              </ResponsiveGrid>
            ))}
          </Stack>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-[25%] w-[41.6667%] rounded-2xl border-2 border-blue-500"
          />
        </Stack>
        <ul className="sm:hidden overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10">
          {licenseComparisonRows.map((licenseComparisonRow) => (
            <Stack
              as="li"
              padding="4"
              space="3"
              key={licenseComparisonRow.label.id}
            >
              <Text
                as="p"
                scale="sm"
                weight="semibold"
                className="text-slate-600 dark:text-slate-300"
              >
                {i18n._(licenseComparisonRow.label)}
              </Text>
              <div className="space-y-2 rounded-2xl border-2 border-blue-600 dark:border-blue-400 p-3">
                <Stack
                  layout="row"
                  align="center"
                  gap="1.5"
                  textSize="base"
                  weight="semibold"
                >
                  {value}
                  <Text layout="row" gap="1">
                    <img
                      src="/logo.png"
                      alt={""}
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 rounded"
                    />
                    TypingMind
                  </Text>
                </Stack>
                <p className="ps-6 text-sm text-slate-800 dark:text-slate-200">
                  <FeatureDescription
                    features={licenseComparisonRow.typingmind}
                    i18n={i18n}
                  />
                </p>
              </div>
              <Stack space="2" rounded="xl" px="3">
                <Stack
                  layout="row"
                  align="center"
                  gap="1.5"
                  textSize="base"
                  weight="semibold"
                  className="text-slate-700 dark:text-slate-300"
                >
                  {value2}
                  <span>ChatGPT Plus / Claude Pro</span>
                </Stack>
                <p className="ps-6 text-sm text-slate-800 dark:text-slate-200">
                  <FeatureDescription
                    features={licenseComparisonRow.subs}
                    i18n={i18n}
                  />
                </p>
              </Stack>
            </Stack>
          ))}
        </ul>
      </div>
    </Stack>
  );
}
