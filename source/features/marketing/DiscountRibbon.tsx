import type { ComponentProps, ReactNode } from "react";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";

function DiscountRibbonFrame(props: ComponentProps<"div">) {
  return (
    <div
      className="text-center pb-4 pt-2.5 px-1 text-white rounded-se-[8px] bg-[linear-gradient(105deg,#e8433c_0%,#f2564d_32%,#d8352e_68%,#b81d17_100%)] lg:pb-5"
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
    <div
      className={`pointer-events-none w-[46px] select-none lg:w-[58px] sm:scale-x-100 ${joinClassNames("-scale-x-100", className) ?? ""}`}
    >
      <span className="h-1.5 w-1.5 absolute z-10 top-0 -start-1.5 bg-[#d8352e]" />
      <span className="absolute -start-2 top-0 z-10 h-1.5 w-2 rounded-t-[8px] bg-[#8c1212]" />
      <DiscountRibbonFrame
        style={{
          clipPath:
            "polygon(0 0, 100% 0, 100% 100%, 87.5% 88%, 75% 100%, 62.5% 88%, 50% 100%, 37.5% 88%, 25% 100%, 12.5% 88%, 0 100%)",
        }}
      >
        <div className="-scale-x-100 sm:scale-x-100 text-xs font-extrabold uppercase leading-none lg:text-[16.5px]">
          {percent}%
        </div>
        <div className="text-[11px] font-medium leading-none -scale-x-100 sm:scale-x-100 lg:text-[13px]">
          <Trans id="OFF" />
        </div>
      </DiscountRibbonFrame>
    </div>
  );
}
