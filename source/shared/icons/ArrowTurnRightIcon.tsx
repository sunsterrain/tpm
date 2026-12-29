import type { ComponentProps } from "react";

type ArrowTurnRightIconProps = Omit<
  ComponentProps<"svg">,
  "fill" | "secondaryfill" | "width" | "height"
> & {
  fill?: string;
  secondaryfill?: any;
  width?: string;
  height?: string;
};

export const ArrowTurnRightIcon = function ({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: ArrowTurnRightIconProps) {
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
        <path
          d="m2.75,15.25v-6.5c0-3.3137,2.6863-6,6-6h6.5"
          fill="none"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
};
