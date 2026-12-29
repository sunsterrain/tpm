import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { i18n as CoreI18n } from "@lingui/core";

import { Trans } from "@lingui/react";

function StorageOptionDot({ selected, ...props }: ComponentProps<"span"> & { selected: boolean }) {
  return (
    <span
      className={`flex items-center h-5 w-5 rounded-full justify-center absolute top-4 start-4 ring-1 ${
        joinClassNames(
          "ring-inset",
          selected
            ? "bg-blue-600 ring-blue-700 dark:bg-blue-400 dark:ring-blue-500"
            : "bg-white ring-slate-400",
        ) ?? ""
      }`}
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
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[
        {
          label: "YEARLY",
          description: CoreI18n._("Pay yearly"),
          price: CoreI18n._("~$4.17/month"),
          features: [
            {
              name: CoreI18n._("1 GB fast sync storage"),
            },
            {
              name: CoreI18n._("Save $70, pay only $50/year"),
              isHighlighted: true,
            },
          ],
          isRecommended: true,
        },
        {
          label: "MONTHLY",
          description: CoreI18n._("Pay monthly"),
          price: CoreI18n._("$10/month"),
          features: [
            {
              name: CoreI18n._("1 GB fast sync storage"),
            },
            {
              name: CoreI18n._("Pay monthly, cancel anytime"),
            },
          ],
        },
        {
          more: true,
          label: "5GB_YEARLY",
          description: CoreI18n._("5GB yearly"),
          price: CoreI18n._("~$8.33/month"),
          features: [
            {
              name: CoreI18n._("5 GB fast sync storage"),
            },
            {
              name: CoreI18n._("Save $140, pay only $100/year"),
              isHighlighted: true,
            },
          ],
        },
        {
          more: true,
          label: "5GB_MONTHLY",
          description: CoreI18n._("5GB monthly"),
          price: CoreI18n._("$20/month"),
          features: [
            {
              name: CoreI18n._("5 GB fast sync storage"),
            },
            {
              name: CoreI18n._("Pay monthly, cancel anytime"),
            },
          ],
        },
      ]
        .filter((item) => !!isShowingAll || !item.more)
        .map((item) => (
          <label
            className={`flex flex-col gap-4 relative p-4 rounded-xl border ${item.label === storage ? "ring-1 ring-blue-600" : ""} ${item.label === storage ? "border-blue-600" : "border-slate-200 dark:border-white/10"} ${item?.isRecommended ? "bg-blue-50 dark:bg-blue-500/20" : "bg-white dark:bg-white/10"}`}
            data-element-id="cloud-storage-plan-item"
            data-element-key={item.label}
            aria-selected={item.label === storage}
            key={item.label}
          >
            {item?.isRecommended ? (
              <RecommendedText>
                <Trans id="Recommended" />
              </RecommendedText>
            ) : null}
            <StorageOptionDot selected={item.label === storage}>
              {item.label === storage ? (
                <CheckIcon className="w-4 h-4 text-white inline align-middle" />
              ) : null}
            </StorageOptionDot>
            <input
              className="absolute top-0 start-0 w-full h-full opacity-0"
              data-element-id="cloud-storage-plan-checkbox"
              type="radio"
              name="cloudStorage"
              checked={item.label === storage}
              value={item.label}
              onChange={(event) => {
                setStorage(event.target.value);
              }}
            />
            <span className="flex items-center ms-7 justify-between gap-2">
              <span className="font-semibold">{item.description}</span>
              <span className="ms-auto text-slate-600 dark:text-slate-400">{item.price}</span>
            </span>
            <span className="flex flex-col gap-2">
              {item.features.map((feature: any) => (
                <span className="flex items-center gap-2" key={feature.name}>
                  <CheckIcon className="dark:text-green-400 w-4 h-4 text-green-600 inline align-middle" />
                  <span
                    className={
                      feature.isHighlighted
                        ? "text-green-600 dark:text-green-400"
                        : "text-slate-900 dark:text-white"
                    }
                  >
                    {feature.name}
                  </span>
                </span>
              ))}
            </span>
          </label>
        ))}
    </div>
  );
}

function RecommendedText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-white bg-blue-600 px-2 py-0.5 rounded-md absolute -translate-x-1/2 left-1/2 -top-2.5 text-xs font-medium"
      {...props}
    />
  );
}
