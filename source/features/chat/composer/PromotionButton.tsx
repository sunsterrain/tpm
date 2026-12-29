import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { ComponentProps } from "react";

import { OfferIconBadge } from "../../../shared/ui/text/OfferIconBadge.tsx";
import { GiftIcon } from "../../../shared/icons/GiftIcon.tsx";
import { HeaderOfferText } from "../ui/HeaderOfferText.tsx";
import { SaleCouponButton } from "../../marketing/SaleCouponButton.tsx";
import type { useActivePromotion } from "../../marketing/useActivePromotion.ts";
import { Trans } from "@lingui/react";
import { PhoneOfferCaption } from "../ui/PhoneOfferCaption.tsx";

interface PromotionButtonProps {
  activePromotion: ReturnType<typeof useActivePromotion>;
  setOpenBuy: (value: boolean) => void;
  setHasSeenPromotion: (value: boolean) => void;
  hasSeenPromotion: boolean;
}

export function PromotionButton({
  activePromotion,
  setOpenBuy,
  setHasSeenPromotion,
  hasSeenPromotion,
}: PromotionButtonProps) {
  return (
    <HeaderSaleFrame>
      <ChatBuyLicenseButton
        data-element-id="chat-buy-license-button"
        type="button"
        id="nav-buy-button"
        className="isolate sm:h-12 sm:ps-2 sm:pe-3 hover:-translate-y-0.5 active:translate-y-0"
        hasPromotion={!!activePromotion}
        onClick={() => {
          setOpenBuy(true);
          setHasSeenPromotion(true);
        }}
      >
        <OfferShimmer aria-hidden="true" />
        <OfferIconBadge className="rounded-xl relative">
          <GiftIcon className="w-5 h-5" aria-hidden="true" />
          {hasSeenPromotion ? null : (
            <span
              className="rounded-xl absolute inset-0 animate-ping bg-white/35"
              aria-hidden="true"
            />
          )}
        </OfferIconBadge>
        {activePromotion ? (
          <HeaderOfferText>
            <span className="whitespace-nowrap text-xs sm:text-sm font-bold leading-3 sm:leading-4">
              <SaleCouponButton campaign={activePromotion} />
            </span>
            <span className="mt-0.5 hidden whitespace-nowrap text-[11px] font-semibold uppercase text-white/85 sm:block">
              <Trans
                id="{percentOff}% off · Ends {endDateShort}"
                values={{
                  percentOff: activePromotion.percentOff,
                  endDateShort: activePromotion.endDateShort,
                }}
              />
            </span>
            <PhoneOfferCaption className="whitespace-nowrap">
              <Trans
                id="Ends {endDateShort}"
                values={{
                  endDateShort: activePromotion.endDateShort,
                }}
              />
            </PhoneOfferCaption>
          </HeaderOfferText>
        ) : (
          <HeaderOfferText>
            <span className="hidden sm:block text-sm font-bold leading-4">
              <Trans id="Buy a license" />
            </span>
            <span className="text-xs font-bold sm:hidden leading-3">
              <Trans id="Buy now" />
            </span>
            <OffThisWeekText>
              <Trans id="50% OFF this week" />
            </OffThisWeekText>
            <PhoneOfferCaption>
              <Trans id="50% OFF" />
            </PhoneOfferCaption>
          </HeaderOfferText>
        )}
      </ChatBuyLicenseButton>
    </HeaderSaleFrame>
  );
}

function HeaderSaleFrame(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center absolute z-40 bottom-0 top-2 end-2"
      {...props}
    />
  );
}

function ChatBuyLicenseButton({ hasPromotion, ...props }: ButtonProps & { hasPromotion: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "inline-flex items-center justify-center rounded-2xl gap-1.5 transition-all relative border overflow-hidden focus-visible:outline-offset-2 focus-visible:outline text-white shadow-lg group ps-1.5 pe-2.5 h-11 focus-visible:outline-red-500 focus-visible:outline-2 bg-gradient-to-r shadow-red-500/25 hover:shadow-red-500/35 active:shadow-red-500/20",
        hasPromotion
          ? "border-pink-300/70 from-pink-500 to-red-600"
          : "border-red-300/70 from-red-600 via-rose-600 to-orange-500",
        props.className,
      )}
    />
  );
}

function OfferShimmer(props: ComponentProps<"span">) {
  return (
    <span
      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      {...props}
    />
  );
}

function OffThisWeekText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-white/85 text-[11px] font-semibold mt-0.5 hidden sm:block uppercase"
      {...props}
    />
  );
}
