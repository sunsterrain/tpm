import { Box } from "../../shared/ui/Box.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import {
  DiscountRibbonFrame,
  OffCard,
  PercentBox,
  RibbonFold,
  RibbonTopCorner,
} from "./DiscountRibbonElements.tsx";
import type { ReactNode } from "react";

export function DiscountRibbon({
  percent,
  className,
}: {
  percent?: ReactNode;
  className: string | undefined;
}) {
  return (
    <Box
      clickThrough
      w="46px"
      unselectable
      wLg="58px"
      scaleToSm="x-100"
      className={joinClassNames("-scale-x-100", className)}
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
    </Box>
  );
}
