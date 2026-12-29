import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type OverlappingSquaresIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function OverlappingSquaresIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: OverlappingSquaresIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <rect x="1.75" y="1.75" width={11} height={11} rx={2} ry={2} />
        <path d="M15,5.395c.733,.297,1.25,1.015,1.25,1.855v7c0,1.105-.895,2-2,2H7.25c-.839,0-1.558-.517-1.855-1.25" />
      </g>
    </SvgIcon>
  );
}
