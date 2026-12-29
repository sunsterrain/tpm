import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type EnvelopeArrowRightIconProps = Omit<
  SvgIconProps,
  "fill" | "secondaryfill" | "width" | "height"
> & {
  fill?: string;
  secondaryfill?: string;
  width?: string;
  height?: string;
};

export function EnvelopeArrowRightIcon({
  fill = "currentColor",
  secondaryfill,
  width = "1em",
  height = "1em",
  ...rest
}: EnvelopeArrowRightIconProps) {
  secondaryfill = secondaryfill || fill;
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...rest}>
      <g fill={fill}>
        <StrokePath
          d="M1.75 5.75L8.517 9.483C8.818 9.649 9.182 9.649 9.483 9.483L16.25 5.75"
          stroke={fill}
        />
        <StrokePath d="M14.75 11.25L17.25 13.75L14.75 16.25" stroke={secondaryfill} />
        <StrokePath
          d="M16.25 8.665V5.25C16.25 4.146 15.355 3.25 14.25 3.25H3.75C2.645 3.25 1.75 4.146 1.75 5.25V12.75C1.75 13.854 2.645 14.75 3.75 14.75H9.42719"
          stroke={fill}
        />
        <StrokePath d="M17.25 13.75H12.25" stroke={secondaryfill} />
      </g>
    </SvgIcon>
  );
}
