import type { ComponentProps } from "react";
import { StrokePath } from "../ui/StrokePath.tsx";

type ArrowRightFromFrameIconProps = Omit<
  ComponentProps<"svg">,
  "fill" | "secondaryfill" | "width" | "height"
> & {
  fill?: string;
  secondaryfill?: string;
  width?: string;
  height?: string;
};

export const ArrowRightFromFrameIcon = function ({
  fill = "currentColor",
  secondaryfill,
  width = "18px",
  height = "18px",
  ...rest
}: ArrowRightFromFrameIconProps) {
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
          d="M9.5,9l-2.172-3.752c-.358-.618-1.017-.998-1.731-.998H2.75"
          stroke={secondaryfill}
        />
        <StrokePath
          d="M9.5,9l-2.172,3.752c-.358,.618-1.017,.998-1.731,.998H2.75"
          stroke={secondaryfill}
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="16.25"
          x2="9.5"
          y1="9"
          y2="9"
        />
        <polyline
          fill="none"
          points="13.5 6.25 16.25 9 13.5 11.75"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};
