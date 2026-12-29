import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type MicrophoneIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function MicrophoneIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: MicrophoneIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <rect x="5.75" y="1.75" width="6.5" height="9.5" rx="3.25" ry="3.25" />
        <path d="M15.25,8c0,3.452-2.798,6.25-6.25,6.25h0c-3.452,0-6.25-2.798-6.25-6.25" />
        <line x1={9} y1="14.25" x2={9} y2="16.25" />
      </g>
    </SvgIcon>
  );
}
