import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type TableIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function TableIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: TableIconProps) {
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
        <line x1="2.75" y1="7" x2="15.25" y2="7" />
        <line x1="2.75" y1="11.125" x2="15.25" y2="11.125" />
        <line x1="7.25" y1="7" x2="7.25" y2="15.25" />
      </g>
    </SvgIcon>
  );
}
