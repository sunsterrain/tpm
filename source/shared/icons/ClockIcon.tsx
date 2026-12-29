import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ClockIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function ClockIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ClockIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <circle cx={9} cy={9} r="7.25" />
        <polyline points="9 4.75 9 9 12.25 11.25" />
      </g>
    </SvgIcon>
  );
}
