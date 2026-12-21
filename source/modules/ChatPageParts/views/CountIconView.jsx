import * as React from "react";
import { FillSecondaryfillView as ProviderSettings_FillSecondaryfillView } from "../../ProviderSettings.jsx";
import { Text } from "../../components/ui/Text.jsx";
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
    <svg
      height={height}
      width={width}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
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
      <path
        d="M7.25,16.25l2-7H4.466c-.348,0-.589-.346-.469-.672L6.38,2.078c.072-.197.26-.328.469-.328h4.17c.352,0,.593.353.466.681L10,6.25h3.75c.412,0,.647.47.4.8l-6.9,9.2Z"
        fill="none"
        mask={`url(#${value})`}
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      <path
        d={text2}
        fill="none"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1"
      />
    </svg>
  );
};
export function CountIconView({ count, icon: icon2 }) {
  return "bolt" === icon2 ? (
    <ProviderSettings_FillSecondaryfillView width="18px" height="18px" />
  ) : "bolt-plus" === icon2 ? (
    <FillSecondaryfillView5 width="18px" height="18px" />
  ) : (
    <Text as="span" layout="row" className="flex-col w-[18px]">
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
    </Text>
  );
}
