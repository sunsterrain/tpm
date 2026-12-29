import { Box } from "../../shared/ui/Box.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ReactNode, ComponentProps } from "react";

function RibbonTopCorner(props: TextProps) {
  return (
    <Text
      box="1.5"
      position="absolute"
      layer="10"
      insetTo="top"
      className="-start-1.5 bg-[#d8352e]"
      {...props}
    />
  );
}

function RibbonFold(props: ComponentProps<"span">) {
  return (
    <span
      className="absolute -start-2 top-0 z-10 h-1.5 w-2 rounded-t-[8px] bg-[#8c1212]"
      {...props}
    />
  );
}

function DiscountRibbonFrame(props: StackProps) {
  return (
    <Box
      textAlign="center"
      pb="4"
      pt="2.5"
      px="1"
      tone="white"
      className="rounded-se-[8px] bg-[linear-gradient(105deg,#e8433c_0%,#f2564d_32%,#d8352e_68%,#b81d17_100%)] lg:pb-5"
      {...props}
    />
  );
}

function PercentBox(props: ComponentProps<"div">) {
  return (
    <div
      className="-scale-x-100 sm:scale-x-100 text-xs font-extrabold uppercase leading-none lg:text-[16.5px]"
      {...props}
    />
  );
}

function OffCard(props: StackProps) {
  return (
    <Box
      textSize="fine"
      weight="medium"
      leading="none"
      className="-scale-x-100 sm:scale-x-100 lg:text-[13px]"
      {...props}
    />
  );
}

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
