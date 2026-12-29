import type { ComponentProps } from "react";

type ArrowDownFromBarIconProps = Omit<
  ComponentProps<"svg">,
  "fill" | "secondaryfill" | "width" | "height"
> & {
  fill?: string;
  secondaryfill?: string;
  width?: string;
  height?: string;
};

export const ArrowDownFromBarIcon = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: ArrowDownFromBarIconProps) {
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
          points="12.25 12.5 9 15.75 5.75 12.5"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="15.75"
          y2="8.25"
        />
        <rect
          height="3"
          width="12.5"
          fill="none"
          rx="1"
          ry="1"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          transform="translate(18 7.5) rotate(-180)"
          x="2.75"
          y="2.25"
        />
      </g>
    </svg>
  );
};
