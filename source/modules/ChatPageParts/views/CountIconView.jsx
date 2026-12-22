import * as React from "react";
import { SvgIcon } from "../../components/ui/SvgIcon.jsx";
import { StrokePath } from "../../components/ui/StrokePath.jsx";
import { FillSecondaryfillView as ProviderSettings_FillSecondaryfillView } from "../../ProviderSettings.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { ChevronUpIcon } from "../../icons/ChevronUpIcon.jsx";
let text2 =
  "M3.15 3.25H5.35V4.65H6.75V6.85H5.35V8.25H3.15V6.85H1.75V4.65H3.15Z";
export let FillSecondaryfillView5 = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}) {
  let value = React.useId();
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...rest}>
      <defs>
        <mask
          id={value}
          x="0"
          y="0"
          width="18"
          height="18"
          maskUnits="userSpaceOnUse"
          maskContentUnits="userSpaceOnUse"
        >
          <rect width="18" height="18" fill="white" />
          <path
            d={text2}
            fill="black"
            stroke="black"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </mask>
      </defs>
      <StrokePath
        d="M7.25,16.25l2-7H4.466c-.348,0-.589-.346-.469-.672L6.38,2.078c.072-.197.26-.328.469-.328h4.17c.352,0,.593.353.466.681L10,6.25h3.75c.412,0,.647.47.4.8l-6.9,9.2Z"
        mask={`url(#${value})`}
        stroke={fill}
      />
      <path
        d={text2}
        fill="none"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1"
      />
    </SvgIcon>
  );
};
export function CountIconView({ count, icon: icon2 }) {
  return icon2 === "bolt" ? (
    <ProviderSettings_FillSecondaryfillView width="18px" height="18px" />
  ) : icon2 === "bolt-plus" ? (
    <FillSecondaryfillView5 width="18px" height="18px" />
  ) : (
    <InlineRow className="flex-col w-[18px]">
      {Array.from({
        length: count,
      }).map((item, index) => (
        <ChevronUpIcon
          className="-my-[8px] first:mt-0 last:mb-0"
          width="12px"
          height="12px"
          key={index}
        />
      ))}
    </InlineRow>
  );
}
