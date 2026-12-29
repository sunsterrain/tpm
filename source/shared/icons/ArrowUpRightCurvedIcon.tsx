import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ArrowUpRightCurvedIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function ArrowUpRightCurvedIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ArrowUpRightCurvedIconProps) {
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
        <path d="M14.25,9.76c-1.562-3.388,0-6.01,0-6.01,0,0-2.622,1.562-6.01,0" />
      </g>
    </SvgIcon>
  );
}
