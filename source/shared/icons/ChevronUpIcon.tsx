import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ChevronUpIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: number | string;
  height?: number | string;
};

export function ChevronUpIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ChevronUpIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <polyline points="2.75 11.5 9 5.25 15.25 11.5" />
      </g>
    </SvgIcon>
  );
}
