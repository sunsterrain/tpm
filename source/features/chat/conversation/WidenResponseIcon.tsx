import { SvgIcon } from "../../../shared/ui/SvgIcon.tsx";
import type { SvgIconProps } from "../../../shared/ui/SvgIcon.tsx";

export const WidenResponseIcon = function (props: SvgIconProps) {
  const fill = props.fill || "currentColor";
  const secondaryfill = (props as any).secondaryfill || fill;
  const width = props.width || "1em";
  const height = props.height || "1em";
  return (
    <SvgIcon height={height} width={width} viewBox="0 0 18 18" {...props}>
      <g fill={fill}>
        <rect
          height="4.5"
          width="14.5"
          fill="none"
          rx="1"
          ry="1"
          stroke={secondaryfill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          transform="translate(0 18) rotate(-90)"
          x="1.75"
          y="6.75"
        />
        <polyline
          fill="none"
          points="14.25 6.75 16.5 9 14.25 11.25"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="3.75 6.75 1.5 9 3.75 11.25"
          stroke={fill}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
};
