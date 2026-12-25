import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import "../ChatPage.jsx";
import { SaleCouponButton } from "../marketing/SaleCouponButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useActivePromotion } from "../marketing/ActivePromotionHook.jsx";
import { Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";

import { Text } from "../components/ui/Text.jsx";

import {
  LandingSaleBanner,
  SaleBannerGlow,
  SaleDiscountTag,
  SaleEndDate,
} from "./LandingSaleBannerButtonElements.jsx";
export const LandingSaleBannerButton = ({ onClick }) => {
  const campaign = useActivePromotion();
  const { percentOff, endDate } = campaign || {};
  const [isOutOfView, setIsOutOfView] = useState(false);
  const divRef = useRef(null);
  useEffect(() => {
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        setIsOutOfView(!entry.isIntersecting);
      },
      {
        threshold: [1],
      },
    );
    if (divRef.current) {
      intersectionObserver.observe(divRef.current);
    }
    return () => intersectionObserver.disconnect();
  }, []);
  return (
    <>
      <SaleBannerGlow ref={divRef} />
      <LandingSaleBanner
        data-element-id="landing-sale-banner-button"
        onClick={onClick}
        className={joinClassNames(
          "sticky top-0 text-white z-[100]",
          campaign ? "bg-gradient-to-r from-pink-500 to-red-600" : "bg-red-700",
          isOutOfView ? "" : "rounded-t-2xl",
        )}
      >
        {campaign ? (
          <Text nowrap>
            <span aria-hidden="true">{"🎉 "}</span>
            <SaleCouponButton campaign={campaign} />
            {" ·"}{" "}
            <Trans
              id="h6P_DK"
              /* {percentOff}% off Premium */ values={{
                percentOff,
              }}
            />
            <SaleEndDate>
              {" "}
              <span aria-hidden="true">·</span>{" "}
              <Trans
                id="Q-niJN"
                /* Ends {endDate} */ values={{
                  endDate,
                }}
              />
            </SaleEndDate>
          </Text>
        ) : (
          <span>
            <Trans
              id="l7IogV"
              /* <0>Limited lifetime deal </0><1> 50% OFF </1> <2>— This Week Only</2> */ components={{
                0: <span />,
                1: <SaleDiscountTag />,
                2: <Text inlineBlock />,
              }}
            />
          </span>
        )}
        <ArrowRightIcon className="w-4 h-4" />
      </LandingSaleBanner>
    </>
  );
};
