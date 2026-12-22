import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import "../ChatPage.jsx";
import { SaleCouponButton } from "../marketing/SaleCouponButton.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { ActivePromotionHook } from "../marketing/ActivePromotionHook.jsx";
import { Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export const LandingSaleBannerButtonView = ({ onClick }) => {
  let campaign = ActivePromotionHook(),
    { percentOff, endDate } = campaign || {},
    [flag, setFlag] = React.useState(false),
    divRef = React.useRef(null);
  React.useEffect(() => {
    let intersectionObserver = new IntersectionObserver(
      ([value]) => {
        setFlag(!value.isIntersecting);
      },
      {
        threshold: [1],
      },
    );
    divRef.current && intersectionObserver.observe(divRef.current);
    return () => intersectionObserver.disconnect();
  }, []);
  return (
    <ReactJsxRuntime.Fragment>
      <div
        ref={divRef}
        className="absolute top-0 h-[1px] w-full pointer-events-none opacity-0"
      />
      <Stack
        data-element-id="landing-sale-banner-button"
        onClick={onClick}
        layout="row"
        align="center"
        justify="center"
        gap="2"
        textSize="sm"
        textAlign="center"
        weight="bold"
        px="4"
        py="2.5"
        cursor="pointer"
        className={joinClassNames(
          "sticky top-0 text-white z-[100]",
          campaign ? "bg-gradient-to-r from-pink-500 to-red-600" : "bg-red-700",
          flag ? "" : "rounded-t-2xl",
        )}
      >
        {campaign ? (
          <Text nowrap>
            <span aria-hidden="true">{"🎉 "}</span>
            <SaleCouponButton campaign={campaign} />
            {" ·"}{" "}
            <Trans
              id="h6P_DK"
              values={{
                percentOff,
              }}
            />
            <Text hidden weight="semibold" className="text-white/90 sm:inline">
              {" "}
              <span aria-hidden="true">·</span>{" "}
              <Trans
                id="Q-niJN"
                values={{
                  endDate,
                }}
              />
            </Text>
          </Text>
        ) : (
          <span>
            <Trans
              id="l7IogV"
              components={{
                0: <span />,
                1: (
                  <span className="mx-1 text-white px-1 py-0.5 bg-red-600/90 rounded-lg" />
                ),
                2: <Text inlineBlock />,
              }}
            />
          </span>
        )}
        <ArrowRightIcon className="w-4 h-4" />
      </Stack>
    </ReactJsxRuntime.Fragment>
  );
};
