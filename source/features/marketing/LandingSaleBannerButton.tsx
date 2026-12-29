import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { SaleCouponButton } from "./SaleCouponButton.tsx";
import { useActivePromotion } from "./useActivePromotion.ts";
import { Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { Text } from "../../shared/ui/Text.tsx";
import {
  LandingSaleBanner,
  SaleBannerGlow,
  SaleDiscountTag,
  SaleEndDate,
} from "./LandingSaleBannerButtonElements.tsx";
import type { MouseEvent } from "react";

export const LandingSaleBannerButton = ({
  onClick,
}: {
  onClick: (event: MouseEvent<any>) => void;
}) => {
  const campaign = useActivePromotion();
  const { percentOff, endDate } = campaign || {};
  const [isOutOfView, setIsOutOfView] = useState(false);
  const divRef = useRef<HTMLElement | null>(null);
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
        position="sticky"
        tone="white"
        layer="100"
        insetTo="top"
        roundedTop={isOutOfView ? undefined : "2xl"}
        campaign={campaign}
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
        <ArrowRightIcon size="4" />
      </LandingSaleBanner>
    </>
  );
};
