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
        isolate
        hSm="12"
        psSm="2"
        peSm="3"
        hoverShiftY="-0.5"
        activeShiftY="0"
        activePromotion={activePromotion}
        onClick={() => {
          setOpenBuy(true);
          setHasSeenPromotion(true);
        }}
      >
        <OfferShimmer aria-hidden="true" />
        <OfferIconBadge rounded="xl" position="relative">
          <GiftIcon size="5" aria-hidden="true" />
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
