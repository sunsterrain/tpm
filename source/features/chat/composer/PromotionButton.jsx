import {
  HeaderSaleFrame,
  ChatBuyLicenseButton,
  OfferShimmer,
  OfferPingRing,
  OfferCouponText,
  HeaderSaleText,
  BuyALicenseText,
  BuyNowText,
  OffThisWeekText,
} from "./ChatHeaderElements.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { OfferIconBadge } from "../../../shared/ui/text/OfferIconBadge.jsx";
import { GiftIcon } from "../../../shared/icons/GiftIcon.jsx";
import { HeaderOfferText } from "../ui/HeaderOfferText.jsx";
import { SaleCouponButton } from "../../marketing/SaleCouponButton.jsx";
import { Trans } from "@lingui/react";
import { PhoneOfferCaption } from "../ui/PhoneOfferCaption.jsx";

export function PromotionButton({
  activePromotion,
  setOpenBuy,
  setHasSeenPromotion,
  hasSeenPromotion,
  percentOff,
  endDateShort,
}) {
  return (
    <HeaderSaleFrame>
      <ChatBuyLicenseButton
        data-element-id="chat-buy-license-button"
        type="button"
        id="nav-buy-button"
        className={joinClassNames(
          "bg-gradient-to-r isolate sm:h-12 sm:ps-2 sm:pe-3 shadow-red-500/25 hover:-translate-y-0.5 hover:shadow-red-500/35 active:translate-y-0 active:shadow-red-500/20",
          activePromotion
            ? "border-pink-300/70 from-pink-500 to-red-600"
            : "border-red-300/70 from-red-600 via-rose-600 to-orange-500",
        )}
        onClick={() => {
          setOpenBuy(true);
          setHasSeenPromotion(true);
        }}
      >
        <OfferShimmer aria-hidden="true" />
        <OfferIconBadge rounded="xl" position="relative">
          <GiftIcon className="h-5 w-5" aria-hidden="true" />
          {hasSeenPromotion ? null : <OfferPingRing aria-hidden="true" />}
        </OfferIconBadge>
        {activePromotion ? (
          <HeaderOfferText>
            <OfferCouponText>
              <SaleCouponButton campaign={activePromotion} />
            </OfferCouponText>
            <HeaderSaleText>
              <Trans
                id="rhBYAY"
                /* {percentOff}% off · Ends {endDateShort} */ values={{
                  percentOff,
                  endDateShort,
                }}
              />
            </HeaderSaleText>
            <PhoneOfferCaption nowrap>
              <Trans
                id="Z2PtAw"
                /* Ends {endDateShort} */ values={{
                  endDateShort,
                }}
              />
            </PhoneOfferCaption>
          </HeaderOfferText>
        ) : (
          <HeaderOfferText>
            <BuyALicenseText>
              <Trans id="kVsn23" /* Buy a license */ />
            </BuyALicenseText>
            <BuyNowText>
              <Trans id="bKEbYm" /* Buy now */ />
            </BuyNowText>
            <OffThisWeekText>
              <Trans id="PLtu8V" /* 50% OFF this week */ />
            </OffThisWeekText>
            <PhoneOfferCaption>
              <Trans id="m-_qiC" /* 50% OFF */ />
            </PhoneOfferCaption>
          </HeaderOfferText>
        )}
      </ChatBuyLicenseButton>
    </HeaderSaleFrame>
  );
}
