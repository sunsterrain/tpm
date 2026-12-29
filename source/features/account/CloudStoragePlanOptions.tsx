import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { RoundIconSlot } from "../../shared/ui/text/RoundIconSlot.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import {
  CloudStoragePlanItem,
  RecommendedText,
  PlanFeatureCheck,
  CloudStoragePlanCheckbox,
  CurrentPlanCheck,
} from "./CloudStoragePlansElements.tsx";
import { Trans } from "@lingui/react";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { Dispatch, SetStateAction } from "react";

function StorageOptionDot({
  selected,
  ...props
}: Omit<TextProps, "selected"> & { selected: boolean }) {
  return (
    <RoundIconSlot
      box="5"
      position="absolute"
      top="4"
      start="4"
      ring="1"
      className={joinClassNames(
        "ring-inset",
        selected
          ? "bg-blue-600 ring-blue-700 dark:bg-blue-400 dark:ring-blue-500"
          : "bg-white ring-slate-400",
      )}
      {...props}
    />
  );
}

interface CloudStoragePlanOptionsProps {
  isShowingAll: boolean;
  storage: string;
  setStorage: Dispatch<SetStateAction<string>>;
}

export function CloudStoragePlanOptions({
  isShowingAll,
  storage,
  setStorage,
}: CloudStoragePlanOptionsProps) {
  return (
    <ResponsiveGrid
      columns={{
        base: 1,
        sm: 2,
      }}
      gap={4}
    >
      {[
        {
          label: "YEARLY",
          description: CoreI18n._({
            id: "iLa0Nl" /* Pay yearly */,
          }),
          price: CoreI18n._({
            id: "qUKrre" /* ~$4.17/month */,
          }),
          features: [
            {
              name: CoreI18n._({
                id: "Cr26Zp" /* 1 GB fast sync storage */,
              }),
            },
            {
              name: CoreI18n._({
                id: "Ez9A2E" /* Save $70, pay only $50/year */,
              }),
              isHighlighted: true,
            },
          ],
          isRecommended: true,
        },
        {
          label: "MONTHLY",
          description: CoreI18n._({
            id: "h_HI8S" /* Pay monthly */,
          }),
          price: CoreI18n._({
            id: "kuoc68" /* $10/month */,
          }),
          features: [
            {
              name: CoreI18n._({
                id: "Cr26Zp" /* 1 GB fast sync storage */,
              }),
            },
            {
              name: CoreI18n._({
                id: "pyukhY" /* Pay monthly, cancel anytime */,
              }),
            },
          ],
        },
        {
          more: true,
          label: "5GB_YEARLY",
          description: CoreI18n._({
            id: "7OMvGl" /* 5GB yearly */,
          }),
          price: CoreI18n._({
            id: "xIwSdo" /* ~$8.33/month */,
          }),
          features: [
            {
              name: CoreI18n._({
                id: "u2SC_8" /* 5 GB fast sync storage */,
              }),
            },
            {
              name: CoreI18n._({
                id: "2i9lFb" /* Save $140, pay only $100/year */,
              }),
              isHighlighted: true,
            },
          ],
        },
        {
          more: true,
          label: "5GB_MONTHLY",
          description: CoreI18n._({
            id: "XQkyui" /* 5GB monthly */,
          }),
          price: CoreI18n._({
            id: "RrmClc" /* $20/month */,
          }),
          features: [
            {
              name: CoreI18n._({
                id: "u2SC_8" /* 5 GB fast sync storage */,
              }),
            },
            {
              name: CoreI18n._({
                id: "pyukhY" /* Pay monthly, cancel anytime */,
              }),
            },
          ],
        },
      ]
        .filter((item) => !!isShowingAll || !item.more)
        .map((item) => (
          <CloudStoragePlanItem
            data-element-id="cloud-storage-plan-item"
            data-element-key={item.label}
            ringLine={item.label === storage ? "blue" : undefined}
            line={item.label === storage ? "blueStrong" : "slateGlass"}
            fill={item?.isRecommended ? "blueGlassStrong" : "glassStrong"}
            aria-selected={item.label === storage}
            key={item.label}
          >
            {item?.isRecommended ? (
              <RecommendedText>
                <Trans id="WEYdDv" /* Recommended */ />
              </RecommendedText>
            ) : null}
            <StorageOptionDot selected={item.label === storage}>
              {item.label === storage ? <PlanFeatureCheck /> : null}
            </StorageOptionDot>
            <CloudStoragePlanCheckbox
              data-element-id="cloud-storage-plan-checkbox"
              type="radio"
              name="cloudStorage"
              checked={item.label === storage}
              value={item.label}
              onChange={(event) => {
                setStorage(event.target.value);
              }}
            />
            <InlineRow ms="7" extraClassName="justify-between" gap="2">
              <Text weight="semibold">{item.description}</Text>
              <Text ms="auto" tone="body">
                {item.price}
              </Text>
            </InlineRow>
            <Text flex column gap="2">
              {item.features.map((feature: any) => (
                <InlineRow gap="2" key={feature.name}>
                  <CurrentPlanCheck />
                  <Text tone={feature.isHighlighted ? "positive" : "strong"}>{feature.name}</Text>
                </InlineRow>
              ))}
            </Text>
          </CloudStoragePlanItem>
        ))}
    </ResponsiveGrid>
  );
}
