import type { ComponentProps } from "react";

type ExpandVerticalIconProps = Omit<
  ComponentProps<"svg">,
  "fill" | "secondaryfill" | "width" | "height"
> & {
  fill?: string;
  secondaryfill?: string;
  width?: string;
  height?: string;
};

export const ExpandVerticalIcon = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: ExpandVerticalIconProps) {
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
          points="5.75 5 9 1.75 12.25 5"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="12.25 13 9 16.25 5.75 13"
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
          y1="1.75"
          y2="7.25"
        />
        <line
          fill="none"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="9"
          x2="9"
          y1="16.25"
          y2="10.75"
        />
      </g>
    </svg>
  );
};
