import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ArrowUpRightIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function ArrowUpRightIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ArrowUpRightIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1="14.25" y1="3.75" x2="3.75" y2="14.25" />
        <polyline points="8.24 3.75 14.25 3.75 14.25 9.76" />
      </g>
    </SvgIcon>
  );
}
