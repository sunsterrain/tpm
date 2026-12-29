import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type OpenInSquareIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function OpenInSquareIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: OpenInSquareIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <rect x="2.75" y="2.75" width="12.5" height="12.5" rx={2} ry={2} />
        <polyline points="8.25 6.25 11.75 6.25 11.75 9.75" />
        <line x1="11.75" y1="6.25" x2="6.25" y2="11.75" />
      </g>
    </SvgIcon>
  );
}
