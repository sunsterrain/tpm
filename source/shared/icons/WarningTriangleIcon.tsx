import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type WarningTriangleIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string | number;
  height?: string | number;
};

export function WarningTriangleIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: WarningTriangleIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <StrokePath d="M7.638,3.495L2.213,12.891c-.605,1.048,.151,2.359,1.362,2.359H14.425c1.211,0,1.967-1.31,1.362-2.359L10.362,3.495c-.605-1.048-2.119-1.048-2.724,0Z" />
        <line
          x1="9"
          y1="6.5"
          x2="9"
          y2="10"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M9,13.569c-.552,0-1-.449-1-1s.448-1,1-1,1,.449,1,1-.448,1-1,1Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
      </g>
    </SvgIcon>
  );
}
