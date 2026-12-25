import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";

import {
  DiscountRibbonFrame,
  OffCard,
  PercentBox,
  RibbonFold,
  RibbonTopCorner,
} from "./DiscountRibbonElements.jsx";
export function DiscountRibbon({ percent, className }) {
  return (
    <div
      className={joinClassNames(
        className,
        "-scale-x-100 sm:scale-x-100",
        "pointer-events-none w-[46px] select-none lg:w-[58px]",
      )}
    >
      <RibbonTopCorner />
      <RibbonFold />
      <DiscountRibbonFrame
        style={{
          clipPath:
            "polygon(0 0, 100% 0, 100% 100%, 87.5% 88%, 75% 100%, 62.5% 88%, 50% 100%, 37.5% 88%, 25% 100%, 12.5% 88%, 0 100%)",
        }}
      >
        <PercentBox>{percent}%</PercentBox>
        <OffCard>
          <Trans id="ZLR4Iz" /* OFF */ />
        </OffCard>
      </DiscountRibbonFrame>
    </div>
  );
}
