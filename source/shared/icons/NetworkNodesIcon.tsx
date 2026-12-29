import type { ComponentProps } from "react";
import { StrokePath } from "../ui/StrokePath.tsx";

type NetworkNodesIconProps = Omit<
  ComponentProps<"svg">,
  "fill" | "secondaryfill" | "width" | "height"
> & {
  fill?: string;
  secondaryfill?: string;
  width?: string;
  height?: string;
};

export const NetworkNodesIcon = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: NetworkNodesIconProps) {
  secondaryfill = secondaryfill || fill;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height={height}
      width={width}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill={fill}>
        <StrokePath
          d="M10.998 3.82599C12.8602 4.45429 14.3295 5.93581 14.9409 7.80551"
          stroke={secondaryfill}
        />
        <StrokePath
          d="M2.87101 10.981C2.48391 9.05459 3.0321 7.041 4.3456 5.5766"
          stroke={secondaryfill}
        />
        <StrokePath
          d="M13.131 14.443C11.655 15.743 9.63592 16.2743 7.70972 15.8675"
          stroke={secondaryfill}
        />
        <StrokePath
          d="M9 5.75C10.105 5.75 11 4.855 11 3.75C11 2.645 10.105 1.75 9 1.75C7.895 1.75 7 2.645 7 3.75C7 4.855 7.895 5.75 9 5.75Z"
          stroke={fill}
        />
        <StrokePath
          d="M3.80402 14.75C4.90902 14.75 5.80402 13.855 5.80402 12.75C5.80402 11.645 4.90902 10.75 3.80402 10.75C2.69902 10.75 1.80402 11.645 1.80402 12.75C1.80402 13.855 2.69902 14.75 3.80402 14.75Z"
          stroke={fill}
        />
        <StrokePath
          d="M14.196 14.75C15.301 14.75 16.196 13.855 16.196 12.75C16.196 11.645 15.301 10.75 14.196 10.75C13.091 10.75 12.196 11.645 12.196 12.75C12.196 13.855 13.091 14.75 14.196 14.75Z"
          stroke={fill}
        />
      </g>
    </svg>
  );
};
