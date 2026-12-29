import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type SidebarLayoutIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function SidebarLayoutIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: SidebarLayoutIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1="6.25" y1="7.75" x2="6.25" y2="15.25" />
        <line x1="1.75" y1="7.75" x2="16.25" y2="7.75" />
        <rect
          x="1.75"
          y="2.75"
          width="14.5"
          height="12.5"
          rx={2}
          ry={2}
          transform="translate(18 18) rotate(180)"
        />
        <circle cx="4.25" cy="5.25" r=".75" fill="currentColor" data-stroke="none" stroke="none" />
        <circle cx="6.75" cy="5.25" r=".75" fill="currentColor" data-stroke="none" stroke="none" />
      </g>
    </SvgIcon>
  );
}
