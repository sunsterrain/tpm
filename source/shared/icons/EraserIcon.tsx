import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type EraserIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function EraserIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: EraserIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <line x1="8.75" y1="15.25" x2={16} y2="15.25" />
        <path d="M5.876,15.25l-3.402-3.402c-.586-.586-.586-1.536,0-2.121L9.692,2.51c.586-.586,1.536-.586,2.121,0l3.712,3.712c.586,.586,.586,1.536,0,2.121l-6.906,6.907h-2.744Z" />
        <line x1="6.083" y1="6.118" x2="11.917" y2="11.952" />
      </g>
    </SvgIcon>
  );
}
