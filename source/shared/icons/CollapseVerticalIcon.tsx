import type { ComponentProps } from "react";

type CollapseVerticalIconProps = Omit<
  ComponentProps<"svg">,
  "fill" | "secondaryfill" | "width" | "height"
> & {
  fill?: string;
  secondaryfill?: string;
  width?: string;
  height?: string;
};

export const CollapseVerticalIcon = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: CollapseVerticalIconProps) {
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
        <polyline
          fill="none"
          points="12.25 4 9 7.25 5.75 4"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="5.75 14 9 10.75 12.25 14"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="7.25"
          y2="1.75"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="10.75"
          y2="16.25"
        />
      </g>
    </svg>
  );
};
