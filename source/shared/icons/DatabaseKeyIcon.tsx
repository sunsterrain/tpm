import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type DatabaseKeyIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function DatabaseKeyIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: DatabaseKeyIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <ellipse cx={9} cy="4.25" rx="6.25" ry="2.25" />
        <line x1="15.25" y1="12.634" x2="15.25" y2="4.25" />
        <path d="M2.75,4.25V13.75c0,1.151,2.402,2.101,5.501,2.234" />
        <path d="M2.75,9c0,1.243,2.798,2.25,6.25,2.25s6.25-1.007,6.25-2.25" />
        <circle cx="12.25" cy="15.25" r="1.5" />
        <line x1="13.75" y1="15.25" x2="17.25" y2="15.25" />
        <line x1="16.25" y1="15.25" x2="16.25" y2="16.5" />
      </g>
    </SvgIcon>
  );
}
