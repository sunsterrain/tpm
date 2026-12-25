import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import "../ChatPage.jsx";
import { SaleCouponButton } from "../marketing/SaleCouponButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useActivePromotion } from "../marketing/ActivePromotionHook.jsx";
import { Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Box } from "../components/ui/Box.jsx";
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
      <Box
        ref={divRef}
        fullWidth
        position="absolute"
        clickThrough
        opacity="none"
        insetTo="top"
        className="h-[1px]"
      />
      <CenteredActions
        data-element-id="landing-sale-banner-button"
        onClick={onClick}
        gap="2"
        textSize="sm"
        weight="bold"
        px="4"
        py="2.5"
        cursor="pointer"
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
            <Text
              hidden
              weight="semibold"
              from="smallInline"
              className="text-white/90"
            >
              {" "}
              <span aria-hidden="true">·</span>{" "}
              <Trans
                id="Q-niJN"
                /* Ends {endDate} */ values={{
                  endDate,
                }}
              />
            </Text>
          </Text>
        ) : (
          <span>
            <Trans
              id="l7IogV"
              /* <0>Limited lifetime deal </0><1> 50% OFF </1> <2>— This Week Only</2> */ components={{
                0: <span />,
                1: (
                  <Text
                    tone="white"
                    rounded="lg"
                    px="1"
                    py="0.5"
                    className="mx-1 bg-red-600/90"
                  />
                ),
                2: <Text inlineBlock />,
              }}
            />
          </span>
        )}
        <ArrowRightIcon className="w-4 h-4" />
      </CenteredActions>
    </>
  );
};
