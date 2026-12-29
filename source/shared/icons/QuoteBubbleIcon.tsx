import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type QuoteBubbleIconProps = Omit<SvgIconProps, "fill" | "secondaryfill" | "width" | "height"> & {
  fill?: string;
  secondaryfill?: string;
  width?: string;
  height?: string;
};

export function QuoteBubbleIcon({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: QuoteBubbleIconProps) {
  secondaryfill = secondaryfill || fill;
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...rest}>
      <g fill={fill}>
        <StrokePath
          d="M14.25,2.25H3.75c-1.105,0-2,.896-2,2v7c0,1.104,.895,2,2,2h2v3l3.75-3h4.75c1.105,0,2-.896,2-2V4.25c0-1.104-.895-2-2-2Z"
          stroke={fill}
        />
        <StrokePath
          d="M5.75,8.25h2v1.5h-2v-1.5c0-1.793,.598-2.582,1.674-3"
          stroke={secondaryfill}
        />
        <StrokePath
          d="M10.25,8.25h2v1.5h-2v-1.5c0-1.793,.598-2.582,1.674-3"
          stroke={secondaryfill}
        />
      </g>
    </SvgIcon>
  );
}
