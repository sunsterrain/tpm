import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
export function DiscountRibbon({ percent, className }) {
  return (
    <div
      className={joinClassNames(
        className,
        "-scale-x-100 sm:scale-x-100",
        "pointer-events-none w-[46px] select-none lg:w-[58px]",
      )}
    >
      <span className="absolute -start-1.5 top-0 z-10 h-1.5 w-1.5 bg-[#d8352e]" />
      <span className="absolute -start-2 top-0 z-10 h-1.5 w-2 rounded-t-[8px] bg-[#8c1212]" />
      <div
        className="rounded-se-[8px] bg-[linear-gradient(105deg,#e8433c_0%,#f2564d_32%,#d8352e_68%,#b81d17_100%)] px-1 pb-4 pt-2.5 text-center text-white lg:pb-5"
        style={{
          clipPath:
            "polygon(0 0, 100% 0, 100% 100%, 87.5% 88%, 75% 100%, 62.5% 88%, 50% 100%, 37.5% 88%, 25% 100%, 12.5% 88%, 0 100%)",
        }}
      >
        <div className="-scale-x-100 sm:scale-x-100 text-xs font-extrabold uppercase leading-none lg:text-[16.5px]">
          {percent}%
        </div>
        <div className="-scale-x-100 sm:scale-x-100 text-[11px] font-medium leading-none lg:text-[13px]">
          <Trans id="ZLR4Iz" /* OFF */ />
        </div>
      </div>
    </div>
  );
}
