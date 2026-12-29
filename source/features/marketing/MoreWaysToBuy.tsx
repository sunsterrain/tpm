import type { ComponentProps } from "react";

import { PromotionCountdown } from "./PromotionCountdown.tsx";

import { Trans } from "@lingui/react";

import { ApiKeyIcon } from "../providers/ApiKeyIcon.tsx";
import { StrongText } from "./ui/StrongText.tsx";
import { discountPercentage } from "./discountPercentage.ts";
import { licensePrice } from "./licensePrice.ts";

import { PriceStrikeLine } from "./ui/PriceStrikeLine.tsx";
import SharedEnvironment from "../../services/api/SharedEnvironment.ts";
import { UserGroupIcon } from "../../shared/icons/UserGroupIcon.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

interface MoreWaysToBuyProps {
  handleRememberPageLocale: (plan: {
    name: string;
    id: string;
    paddlePriceID: string | undefined;
  }) => void;
  localizeHref: (text: string) => any;
}

export function MoreWaysToBuy({ handleRememberPageLocale, localizeHref }: MoreWaysToBuyProps) {
  return (
    <section className="mt-24 space-y-8">
      <h2 className="sm:text-center text-start text-3xl sm:text-4xl font-semibold">
        <Trans id="More ways to buy" />
      </h2>
      <div className="flex flex-col gap-4">
        <div className="grid sm:gap-4 grid-cols-[1fr_auto] gap-x-3 gap-y-3 p-4 border border-slate-900/10 dark:border-white/10 rounded-2xl items-center sm:flex sm:flex-row sm:items-center sm:justify-between">
          <div className="sm:space-y-2 contents sm:block">
            <div className="flex flex-col gap-2">
              <ApiKeyIcon className="w-5 h-5 text-green-600 dark:text-green-400" />
              <h3 className="text-lg sm:text-xl font-semibold whitespace-nowrap sm:whitespace-normal">
                <Trans id="Bulk license" />
              </h3>
            </div>
            <div className="text-slate-600 dark:text-slate-300 text-sm col-span-2 row-start-2 sm:col-auto sm:row-auto">
              <Trans
                id="A shared License Key for up to <0>10 users</0> on 50 different devices. Comes with <1>Premium</1> plan's benefits at only <2>half the price.</2>"
                components={{
                  0: <StrongText />,
                  1: <StrongText />,
                  2: <StrongText />,
                }}
              />
            </div>
          </div>
          <div className="contents sm:flex sm:w-full sm:flex-col sm:gap-2 sm:max-w-[200px] sm:items-end">
            <div className="flex flex-wrap col-start-2 row-start-1 sm:col-auto sm:row-auto items-center justify-end gap-x-1.5 gap-y-1">
              <LicenseDiscountText>
                -{discountPercentage(licensePrice)}
                {"% "}
                <Trans id="off" />
              </LicenseDiscountText>
              <span className="text-3xl font-bold">${licensePrice.price}</span>
              <span className="relative text-base font-medium text-slate-600 dark:text-slate-300">
                ${licensePrice.originalPrice}
                <PriceStrikeLine />
              </span>
            </div>
            <ThemedButton
              className="col-span-2 row-start-3 sm:col-auto sm:row-auto sm:w-fit w-full"
              data-element-id="pricing-bulk-license-buy-button"
              theme="blue"
              onClick={() => {
                handleRememberPageLocale({
                  name: "Bulk License",
                  id: "bulk_license",
                  paddlePriceID: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_BULK_PRICE_ID,
                });
              }}
            >
              <Trans id="Buy Bulk license" />
            </ThemedButton>
            <PromotionCountdown className="sm:mx-0 mx-auto col-span-2 row-start-4 sm:col-auto sm:row-auto text-xs" />
          </div>
        </div>
        <ForTeamsColumn>
          <div className="space-y-2">
            <UserGroupIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-lg sm:text-xl font-semibold">
              {"TypingMind "}
              <Trans id="for Teams" />
            </h3>
            <div className="text-slate-600 dark:text-slate-300 text-sm">
              <Trans
                id="A custom branded <0>private AI workspace</0> for your company, with all TypingMind features and <1>easy team management.</1>"
                components={{
                  0: <StrongText />,
                  1: <StrongText />,
                }}
              />
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 w-full sm:items-end sm:max-w-[155px]">
            <ThemedButton
              data-element-id="pricing-custom-link"
              as="a"
              theme="slate"
              className="w-full"
              href={localizeHref("https://custom.typingmind.com")}
              target="_blank"
            >
              <Trans id="Explore Teams" />
            </ThemedButton>
          </div>
        </ForTeamsColumn>
      </div>
    </section>
  );
}

function LicenseDiscountText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-white text-[11px] font-semibold shrink-0 whitespace-nowrap rounded-full px-1.5 py-0.5 border bg-gradient-to-r from-pink-500 to-pink-600 sm:text-xs border-pink-400"
      {...props}
    />
  );
}

function ForTeamsColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col p-4 border border-slate-900/10 dark:border-white/10 rounded-2xl sm:flex-row items-start sm:items-center justify-between gap-4"
      {...props}
    />
  );
}
