import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ClockHistoryIconProps = Omit<SvgIconProps, "fill" | "secondaryfill" | "width" | "height"> & {
  fill?: string;
  secondaryfill?: string;
  width?: string;
  height?: string;
};

export function ClockHistoryIcon({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: ClockHistoryIconProps) {
  secondaryfill = secondaryfill || fill;
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...rest}>
      <g fill={fill}>
        <StrokePath d="M9 4.75V9L12.25 11.25" stroke={secondaryfill} />
        <StrokePath
          d="M1.75281 8.79761C1.86001 4.88711 5.0637 1.75 9 1.75C13.004 1.75 16.25 4.996 16.25 9C16.25 13.004 13.004 16.25 9 16.25C5.979 16.25 3.39021 14.4023 2.30081 11.7762"
          stroke={fill}
        />
        <StrokePath d="M1.88 14.695L2.28799 11.75L5.23199 12.157" stroke={fill} />
      </g>
    </SvgIcon>
  );
}
