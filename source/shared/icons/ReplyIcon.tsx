import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ReplyIconProps = Omit<SvgIconProps, "fill" | "secondaryfill" | "width" | "height"> & {
  fill?: string;
  secondaryfill?: string;
  width?: string;
  height?: string;
};

export function ReplyIcon({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: ReplyIconProps) {
  secondaryfill = secondaryfill || fill;
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...rest}>
      <g fill={fill}>
        <StrokePath d="M2.75,8.25H13.25c1.105,0,2,.895,2,2v4" stroke={secondaryfill} />
        <polyline
          fill="none"
          points="7 12.5 2.75 8.25 7 4"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
}
