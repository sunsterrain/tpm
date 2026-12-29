import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ShapesPlusIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function ShapesPlusIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ShapesPlusIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <rect x="2.75" y="2.75" width="4.5" height="4.5" rx={1} ry={1} />
        <circle cx={5} cy={13} r="2.5" />
        <line x1={13} y1="10.5" x2={13} y2="15.5" />
        <line x1="10.5" y1={13} x2="15.5" y2={13} />
        <path d="M12.567,2.576l-2.266,3.924c-.192,.333,.048,.75,.433,.75h4.531c.385,0,.625-.417,.433-.75l-2.266-3.924c-.192-.333-.674-.333-.866,0Z" />
      </g>
    </SvgIcon>
  );
}
