import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ListLayoutIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function ListLayoutIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ListLayoutIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <rect
          height="4.5"
          width="4.5"
          fill="none"
          rx="1"
          ry="1"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x="2.75"
          y="2.75"
        />
        <rect
          height="4.5"
          width="4.5"
          fill="none"
          rx="1"
          ry="1"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x="2.75"
          y="10.75"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="10.25"
          x2="15.25"
          y1="5.25"
          y2="5.25"
        />
        <line
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          x1="10.25"
          x2="15.25"
          y1="12.75"
          y2="12.75"
        />
      </g>
    </SvgIcon>
  );
}
