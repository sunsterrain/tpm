import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ClockDottedIconProps = Omit<SvgIconProps, "fill" | "secondaryfill" | "width" | "height"> & {
  fill?: string;
  secondaryfill?: string;
  width?: string;
  height?: string;
};

export function ClockDottedIcon({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: ClockDottedIconProps) {
  secondaryfill = secondaryfill || fill;
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...rest}>
      <g fill={fill}>
        <polyline
          fill="none"
          points="9 4.75 9 9 12.25 11.25"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <StrokePath d="M9,1.75c4.004,0,7.25,3.246,7.25,7.25s-3.246,7.25-7.25,7.25" stroke={fill} />
        <circle cx="3.873" cy="14.127" fill={fill} r=".75" stroke="none" />
        <circle cx="1.75" cy="9" fill={fill} r=".75" stroke="none" />
        <circle cx="3.873" cy="3.873" fill={fill} r=".75" stroke="none" />
        <circle cx="6.226" cy="15.698" fill={fill} r=".75" stroke="none" />
        <circle cx="2.302" cy="11.774" fill={fill} r=".75" stroke="none" />
        <circle cx="2.302" cy="6.226" fill={fill} r=".75" stroke="none" />
        <circle cx="6.226" cy="2.302" fill={fill} r=".75" stroke="none" />
      </g>
    </SvgIcon>
  );
}
