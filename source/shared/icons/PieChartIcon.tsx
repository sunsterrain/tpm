import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type PieChartIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function PieChartIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: PieChartIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path d="M15.602,12c-1.141,2.507-3.668,4.25-6.602,4.25-4.004,0-7.25-3.246-7.25-7.25,0-2.934,1.743-5.461,4.25-6.602" />
        <path d="M16.25,9c0-4.004-3.246-7.25-7.25-7.25v7.25h7.25Z" />
      </g>
    </SvgIcon>
  );
}
