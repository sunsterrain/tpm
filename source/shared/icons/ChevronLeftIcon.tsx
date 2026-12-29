import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ChevronLeftIconProps = Omit<SvgIconProps, "className" | "mirrorInRtl" | "width" | "height"> & {
  className?: string;
  mirrorInRtl?: boolean;
  width?: string;
  height?: string;
};

export function ChevronLeftIcon({
  className = "",
  mirrorInRtl = true,
  width = "18px",
  height = "18px",
  ...rest
}: ChevronLeftIconProps) {
  return (
    <SvgIcon
      className={mirrorInRtl ? `rtl:-scale-x-100 ${className}` : className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <polyline
          points="11.5 2.75 5.25 9 11.5 15.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </SvgIcon>
  );
}
