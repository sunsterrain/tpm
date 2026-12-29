import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ProhibitedIconProps = Omit<SvgIconProps, "className" | "width" | "height" | "thick"> & {
  className?: string;
  width?: number | string;
  height?: number | string;
  thick?: any;
};

export function ProhibitedIcon({
  className = "",
  width = "18px",
  height = "18px",
  thick,
  ...rest
}: ProhibitedIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="3.873"
          x2="14.118"
          y1="14.127"
          y2="3.882"
        />
        <circle
          cx="9"
          cy="9"
          fill="none"
          r="7.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
}
